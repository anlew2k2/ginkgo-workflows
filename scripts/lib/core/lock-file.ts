// `versions.lock` (server protocol.md §1): `<slug>/<version> sha256:<hex>` per line; `#` comments and blank lines ignored.
import { duplicates } from "./decode.ts";
import { issue, type Issue } from "./issues.ts";
import { LOCK_FILE, SLUG, VERSION } from "./patterns.ts";

export interface LockEntry {
  readonly slug: string;
  readonly version: string;
  readonly hash: string;
  readonly line: number;
}

const LINE = /^([^/\s]+)\/(\S+) (sha256:[0-9a-f]{64})$/;

export const LOCK_HEADER = "# Content hash of every released workflow version. Append-only: written by `pnpm lock`, never edited.\n";

export function lockKey(slug: string, version: string): string {
  return `${slug}/${version}`;
}

export function formatLockLine(slug: string, version: string, hash: string): string {
  return `${lockKey(slug, version)} ${hash}`;
}

export function parseLock(text: string): { entries: LockEntry[]; issues: Issue[] } {
  const entries: LockEntry[] = [];
  const issues: Issue[] = [];
  text.split("\n").forEach((raw, index) => {
    const line = index + 1;
    if (raw === "" || raw.startsWith("#")) return;
    const match = LINE.exec(raw);
    const [, slug, version, hash] = match ?? [];
    if (slug === undefined || version === undefined || hash === undefined || !SLUG.test(slug) || !VERSION.test(version)) {
      issues.push(issue(LOCK_FILE, `line ${line}: expected \`<slug>/<vX.Y.Z> sha256:<64 hex>\``));
      return;
    }
    entries.push({ slug, version, hash, line });
  });
  for (const key of duplicates(entries.map((entry) => lockKey(entry.slug, entry.version)))) {
    issues.push(issue(LOCK_FILE, `\`${key}\` is listed more than once`));
  }
  return { entries, issues };
}

/** An issue when `current` does not keep `base` as an unchanged prefix (lines may only be appended). */
export function appendOnlyIssue(base: string, current: string, ref: string): Issue | undefined {
  if (current.startsWith(base)) return undefined;
  const baseLines = base.split("\n");
  const currentLines = current.split("\n");
  // A base without a final newline may gain one when a line is appended.
  if (!base.endsWith("\n") && current.startsWith(`${base}\n`)) return undefined;
  let line = 0;
  while (line < baseLines.length && baseLines[line] === currentLines[line]) line += 1;
  return issue(LOCK_FILE, `is append-only: line ${line + 1} was changed or removed compared with ${ref}`);
}
