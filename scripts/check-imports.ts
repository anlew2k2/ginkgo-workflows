// `pnpm check:imports` — layering of scripts/lib:
//   core: pure rules and formats; imports only core, `yaml` and node:crypto.
//   io:   file system and Git access; imports core and node built-ins.
//   app:  use cases; imports core, io, app and node built-ins.
//   scripts/*.ts entry points import lib; lib never imports an entry point. Tests may import anything.
import { readdir, readFile } from "node:fs/promises";
import { dirname, join, relative, resolve } from "node:path";
import { repoRoot } from "./lib/app/cli.ts";

type Layer = "core" | "io" | "app" | "entry";

const root = repoRoot(process.argv.slice(2));
const scriptsDir = join(root, "scripts");
const ALLOWED_LAYERS: Readonly<Record<Layer, readonly Layer[]>> = {
  core: ["core"],
  io: ["core", "io"],
  app: ["core", "io", "app"],
  entry: ["core", "io", "app"],
};
const CORE_PACKAGES: ReadonlySet<string> = new Set(["yaml", "node:crypto"]);
const IMPORT = /(?:^|\n)\s*(?:import|export)\s[^;]*?from\s+["']([^"']+)["']|import\(\s*["']([^"']+)["']\s*\)/g;

function layerOf(file: string): Layer | undefined {
  const rel = relative(scriptsDir, file).split("\\").join("/");
  if (!rel.includes("/")) return "entry";
  const match = /^lib\/(core|io|app)\//.exec(rel);
  return match?.[1] === "core" || match?.[1] === "io" || match?.[1] === "app" ? match[1] : undefined;
}

async function files(dir: string): Promise<string[]> {
  const found: string[] = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) found.push(...(await files(full)));
    else if (entry.name.endsWith(".ts")) found.push(full);
  }
  return found;
}

const problems: string[] = [];
const all = await files(scriptsDir);
for (const file of all) {
  const layer = layerOf(file);
  const name = relative(root, file);
  if (layer === undefined) {
    problems.push(`${name}: not in a known layer (scripts/*.ts or scripts/lib/{core,io,app})`);
    continue;
  }
  const text = await readFile(file, "utf8");
  for (const match of text.matchAll(IMPORT)) {
    const specifier = match[1] ?? match[2] ?? "";
    if (specifier.startsWith(".")) {
      if (!specifier.endsWith(".ts")) problems.push(`${name}: relative import \`${specifier}\` must use the .ts extension`);
      const target = layerOf(resolve(dirname(file), specifier));
      if (target === undefined || !ALLOWED_LAYERS[layer].includes(target)) {
        problems.push(`${name}: ${layer} must not import \`${specifier}\` (${target ?? "outside scripts"})`);
      }
    } else if (layer === "core" && !CORE_PACKAGES.has(specifier)) {
      problems.push(`${name}: core must stay pure; \`${specifier}\` is not allowed`);
    }
  }
}
if (problems.length > 0) {
  for (const problem of problems) console.error(problem);
  process.exit(1);
}
console.log(`import check passed: ${all.length} file(s)`);
