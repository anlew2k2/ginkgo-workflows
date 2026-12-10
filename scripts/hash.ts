// `pnpm hash <slug> <version>` — print the content hash of a version folder.
import { join } from "node:path";
import { fail, positionals, repoRoot } from "./lib/app/cli.ts";
import { hashFiles } from "./lib/app/version-check.ts";
import { versionFileSet } from "./lib/core/file-set.ts";
import { formatIssue } from "./lib/core/issues.ts";
import { SLUG, VERSION, VERSION_INDEX_FILE } from "./lib/core/patterns.ts";
import { decodeUtf8 } from "./lib/core/text-rules.ts";
import { decodeVersionIndex } from "./lib/core/version-index.ts";
import { parseYaml } from "./lib/core/yaml.ts";
import { readBytes } from "./lib/io/fs-tree.ts";

const args = process.argv.slice(2);
const [slug, version] = positionals(args, ["--root"]);
if (slug === undefined || version === undefined || !SLUG.test(slug) || !VERSION.test(version)) {
  fail("usage: pnpm hash <slug> <vX.Y.Z> [--root <dir>]");
}
const dir = join(repoRoot(args), slug, version);
const file = `${slug}/${version}/${VERSION_INDEX_FILE}`;
const text = decodeUtf8(await readBytes(join(dir, VERSION_INDEX_FILE)));
if (text === undefined) fail(`${file}: is not valid UTF-8 text`);
const parsed = parseYaml(text, file);
if (!parsed.ok) fail(parsed.issues.map(formatIssue).join("\n"));
const decoded = decodeVersionIndex(parsed.value, file);
if (decoded.index === undefined) fail(decoded.issues.map(formatIssue).join("\n"));
console.log(await hashFiles(dir, versionFileSet(decoded.index)));
