// `lock`: append a line to versions.lock for every version folder not yet locked. Existing lines are never rewritten.
import { appendFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { issue, type Issue } from "../core/issues.ts";
import { formatLockLine, LOCK_HEADER, lockKey, parseLock } from "../core/lock-file.ts";
import { compareVersions, LOCK_FILE } from "../core/patterns.ts";
import { decodeUtf8 } from "../core/text-rules.ts";
import { entryKind, readBytes } from "../io/fs-tree.ts";
import { loadLayout } from "./repo-layout.ts";
import { checkVersion } from "./version-check.ts";

export interface LockResult {
  readonly added: string[];
  readonly issues: Issue[];
}

/** Locks only versions that pass every version rule, so broken content is never frozen. */
export async function lockRepo(root: string): Promise<LockResult> {
  const lockPath = join(root, LOCK_FILE);
  const kind = await entryKind(lockPath);
  if (kind !== "missing" && kind !== "file") return { added: [], issues: [issue(LOCK_FILE, "must be a regular file")] };
  const current = kind === "file" ? decodeUtf8(await readBytes(lockPath)) : "";
  if (current === undefined) return { added: [], issues: [issue(LOCK_FILE, "is not valid UTF-8 text")] };
  const lock = parseLock(current);
  if (lock.issues.length > 0) return { added: [], issues: lock.issues };

  const layout = await loadLayout(root);
  if (layout.issues.length > 0) return { added: [], issues: layout.issues };
  const known = new Set(lock.entries.map((entry) => lockKey(entry.slug, entry.version)));
  const pending = layout.versions
    .filter(({ slug, version }) => !known.has(lockKey(slug, version)))
    .toSorted((a, b) => (a.slug === b.slug ? compareVersions(a.version, b.version) : a.slug < b.slug ? -1 : 1));

  const lines: string[] = [];
  const issues: Issue[] = [];
  for (const { slug, version } of pending) {
    const result = await checkVersion(root, slug, version);
    if (result.issues.length > 0 || result.hash === undefined) {
      issues.push(...result.issues);
      continue;
    }
    lines.push(formatLockLine(slug, version, result.hash));
  }
  if (issues.length > 0) return { added: [], issues };
  if (lines.length === 0) return { added: [], issues: [] };

  const prefix = current === "" ? LOCK_HEADER : current.endsWith("\n") ? "" : "\n";
  const addition = `${prefix}${lines.join("\n")}\n`;
  if (kind === "missing") await writeFile(lockPath, addition, { flag: "wx" });
  else await appendFile(lockPath, addition);
  return { added: lines, issues: [] };
}
