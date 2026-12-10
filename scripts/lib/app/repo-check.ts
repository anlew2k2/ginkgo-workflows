// `check`: every rule of spec workflows.md §Kiểm tra and server protocol.md §1 over a repository root.
import { join } from "node:path";
import { issue, sortIssues, type Issue } from "../core/issues.ts";
import { appendOnlyIssue, lockKey, parseLock, type LockEntry } from "../core/lock-file.ts";
import { LOCK_FILE, MAX_FILE_BYTES, REGISTRY_FILE } from "../core/patterns.ts";
import { decodeUtf8, secretFindings } from "../core/text-rules.ts";
import { entryKind, readBytes } from "../io/fs-tree.ts";
import { committedFile, isGitRoot } from "../io/git.ts";
import { loadLayout } from "./repo-layout.ts";
import { checkVersion } from "./version-check.ts";

export interface CheckOptions {
  /** Git ref whose versions.lock the current one must extend; defaults to HEAD and HEAD~1 when in Git. */
  readonly base?: string | undefined;
}

export interface CheckReport {
  readonly issues: Issue[];
  readonly notes: string[];
  readonly versionCount: number;
}

export async function checkRepo(root: string, options: CheckOptions = {}): Promise<CheckReport> {
  const layout = await loadLayout(root);
  const issues = [...layout.issues];
  const notes: string[] = [];
  for (const file of [REGISTRY_FILE, LOCK_FILE]) issues.push(...(await checkRootFile(root, file)));

  const lockText = await readLockText(root);
  const lock = lockText === undefined ? { entries: [], issues: [] } : parseLock(lockText);
  issues.push(...lock.issues);
  const locked = new Map<string, LockEntry>(lock.entries.map((entry) => [lockKey(entry.slug, entry.version), entry]));

  const present = new Set<string>();
  for (const { slug, version } of layout.versions) {
    const key = lockKey(slug, version);
    present.add(key);
    const result = await checkVersion(root, slug, version);
    issues.push(...result.issues);
    const entry = locked.get(key);
    if (entry === undefined) {
      issues.push(issue(`${key}/`, `is not in ${LOCK_FILE}; run \`pnpm lock\` after the version is final`));
    } else if (result.hash !== undefined && result.hash !== entry.hash) {
      issues.push(
        issue(
          `${key}/`,
          `content changed after release (${LOCK_FILE} line ${entry.line} has ${entry.hash}, now ${result.hash}); copy it to a new version instead`,
        ),
      );
    }
  }
  for (const entry of lock.entries) {
    const key = lockKey(entry.slug, entry.version);
    if (!present.has(key)) issues.push(issue(LOCK_FILE, `line ${entry.line}: released version \`${key}\` is missing; released versions are never removed`));
  }
  const lockMissing = (await entryKind(join(root, LOCK_FILE))) === "missing";
  if (lockMissing && layout.versions.length > 0) issues.push(issue(LOCK_FILE, "is missing; run `pnpm lock`"));

  if (lockText !== undefined) issues.push(...(await checkAppendOnly(root, lockText, options.base, notes)));
  return { issues: sortIssues(issues), notes, versionCount: layout.versions.length };
}

async function checkRootFile(root: string, file: string): Promise<Issue[]> {
  const path = join(root, file);
  const kind = await entryKind(path);
  if (kind === "missing") return [];
  if (kind !== "file") return [issue(file, "must be a regular file (no symlinks)")];
  const bytes = await readBytes(path);
  if (bytes.byteLength > MAX_FILE_BYTES) return [issue(file, `is ${bytes.byteLength} bytes; the limit is ${MAX_FILE_BYTES} (1 MiB)`)];
  const text = decodeUtf8(bytes);
  if (text === undefined) return [issue(file, "is not valid UTF-8 text")];
  return secretFindings(text).map((finding) => issue(file, `line ${finding.line}: looks like a secret (${finding.kind})`));
}

async function readLockText(root: string): Promise<string | undefined> {
  const path = join(root, LOCK_FILE);
  if ((await entryKind(path)) !== "file") return undefined;
  return decodeUtf8(await readBytes(path));
}

async function checkAppendOnly(root: string, current: string, base: string | undefined, notes: string[]): Promise<Issue[]> {
  if (!(await isGitRoot(root))) {
    if (base !== undefined) return [issue(LOCK_FILE, `cannot compare with base \`${base}\`: not the top level of a Git work tree`)];
    notes.push(`not a Git work tree: skipped the append-only check of ${LOCK_FILE}`);
    return [];
  }
  const refs = base === undefined ? ["HEAD", "HEAD~1"] : [base];
  const issues: Issue[] = [];
  for (const ref of refs) {
    const committed = await committedFile(root, ref, LOCK_FILE);
    if (committed.kind === "no-ref") {
      if (base !== undefined) issues.push(issue(LOCK_FILE, `base \`${ref}\` is not a commit in this repository`));
      else notes.push(`no ${ref}: skipped the append-only check against it`);
      continue;
    }
    if (committed.kind === "no-file") {
      notes.push(`${ref} has no ${LOCK_FILE}: nothing to compare`);
      continue;
    }
    const found = appendOnlyIssue(committed.text, current, ref);
    if (found !== undefined) issues.push(found);
  }
  return issues;
}
