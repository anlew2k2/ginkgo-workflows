// `pnpm check:size` — handwritten TypeScript files (scripts/, test/, root configs) stay within 512 lines.
import { readdir, readFile } from "node:fs/promises";
import { join, relative } from "node:path";
import { repoRoot } from "./lib/app/cli.ts";

const MAX_LINES = 512;
const root = repoRoot(process.argv.slice(2));

async function typeScriptFiles(dir: string): Promise<string[]> {
  const found: string[] = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) found.push(...(await typeScriptFiles(full)));
    else if (entry.isFile() && entry.name.endsWith(".ts")) found.push(full);
  }
  return found;
}

const files = [...(await typeScriptFiles(join(root, "scripts"))), ...(await typeScriptFiles(join(root, "test"))), join(root, "vitest.config.ts")];
let failures = 0;
for (const file of files) {
  const text = await readFile(file, "utf8");
  const lines = text.endsWith("\n") ? text.split("\n").length - 1 : text.split("\n").length;
  if (lines > MAX_LINES) {
    console.error(`${relative(root, file)}: ${lines} lines; the limit is ${MAX_LINES}`);
    failures += 1;
  }
}
if (failures > 0) process.exit(1);
console.log(`size check passed: ${files.length} file(s)`);
