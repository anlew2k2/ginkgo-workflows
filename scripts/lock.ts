// `pnpm lock` — append versions.lock lines for versions that are not locked yet.
import { repoRoot } from "./lib/app/cli.ts";
import { lockRepo } from "./lib/app/lock-repo.ts";
import { formatIssue } from "./lib/core/issues.ts";

const result = await lockRepo(repoRoot(process.argv.slice(2)));
if (result.issues.length > 0) {
  for (const found of result.issues) console.error(formatIssue(found));
  console.error("lock failed: nothing was written");
  process.exit(1);
}
if (result.added.length === 0) console.log("versions.lock is up to date");
for (const line of result.added) console.log(`added ${line}`);
