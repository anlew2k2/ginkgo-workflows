// `pnpm check:content` — validate the registry, versions.lock and every workflow version.
// Usage: node scripts/check.ts [--base <git-ref>] [--root <dir>]; CHECK_BASE also sets the base.
import { repoRoot, flagValue } from "./lib/app/cli.ts";
import { checkRepo } from "./lib/app/repo-check.ts";
import { formatIssue } from "./lib/core/issues.ts";

const args = process.argv.slice(2);
const root = repoRoot(args);
const envBase = process.env.CHECK_BASE?.trim();
const base = flagValue(args, "--base") ?? (envBase === "" ? undefined : envBase);
const report = await checkRepo(root, { base });
for (const note of report.notes) console.log(`note: ${note}`);
if (report.issues.length > 0) {
  for (const found of report.issues) console.error(formatIssue(found));
  console.error(`check failed: ${report.issues.length} problem(s)`);
  process.exit(1);
}
console.log(`check passed: ${report.versionCount} version(s)`);
