// `pnpm build:site` — copy the publishable tree into _site/ (or --out <dir>).
import { resolve } from "node:path";
import { flagValue, repoRoot } from "./lib/app/cli.ts";
import { buildSite } from "./lib/app/site-build.ts";

const args = process.argv.slice(2);
const root = repoRoot(args);
const outDir = resolve(root, flagValue(args, "--out") ?? "_site");
const result = await buildSite(root, outDir);
if (result.problems.length > 0) {
  for (const problem of result.problems) console.error(problem);
  console.error("build:site failed");
  process.exit(1);
}
console.log(`wrote ${result.files.length} file(s) to ${outDir}`);
