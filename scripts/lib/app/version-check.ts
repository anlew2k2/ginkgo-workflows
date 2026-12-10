// Checks one version folder `<slug>/<version>/` and computes its content hash.
import { join } from "node:path";
import { versionFileSet } from "../core/file-set.ts";
import { versionHash, type VersionFile } from "../core/hash.ts";
import { issue, type Issue } from "../core/issues.ts";
import { MAX_FILE_BYTES, VERSION_INDEX_FILE, VERSION_README_FILE } from "../core/patterns.ts";
import { checkStructure } from "../core/structure.ts";
import { decodeUtf8, isBlank, placeholderLines, readmeDescription, secretFindings } from "../core/text-rules.ts";
import { decodeVersionIndex, type VersionIndex } from "../core/version-index.ts";
import { parseYaml } from "../core/yaml.ts";
import { readBytes, walkTree, type Tree } from "../io/fs-tree.ts";

export interface VersionCheck {
  readonly issues: Issue[];
  readonly index: VersionIndex | undefined;
  /** Hash of the file set; undefined when the file set cannot be determined or read. */
  readonly hash: string | undefined;
}

export async function checkVersion(root: string, slug: string, version: string): Promise<VersionCheck> {
  const base = `${slug}/${version}`;
  const dir = join(root, slug, version);
  const tree = await walkTree(dir);
  const issues: Issue[] = [];
  const at = (path: string): string => `${base}/${path}`;
  for (const path of tree.symlinks) issues.push(issue(at(path), "symlinks are not allowed"));
  for (const path of tree.others) issues.push(issue(at(path), "only regular files are allowed"));
  for (const file of tree.files) {
    if (file.size > MAX_FILE_BYTES) issues.push(issue(at(file.path), `is ${file.size} bytes; the limit is ${MAX_FILE_BYTES} (1 MiB)`));
  }

  const texts = await readTexts(dir, tree, at, issues);
  for (const [path, text] of texts) issues.push(...checkText(at(path), path, text));

  const index = decodeIndex(texts.get(VERSION_INDEX_FILE), at(VERSION_INDEX_FILE), issues);
  if (index === undefined) return { issues, index, hash: undefined };

  const fileSet = versionFileSet(index);
  const present = new Set(tree.files.map((file) => file.path));
  const declared = new Set(fileSet);
  for (const path of fileSet) {
    if (present.has(path)) continue;
    const what = path.startsWith("actions/") ? "action file" : "file";
    issues.push(issue(at(path), `referenced ${what} is missing`));
  }
  for (const file of tree.files) {
    if (!declared.has(file.path))
      issues.push(issue(at(file.path), "is not referenced by index.yaml (only README.md, index.yaml and referenced files are allowed)"));
  }
  const readable = fileSet.every((path) => present.has(path) && !tree.symlinks.includes(path));
  const hash = readable ? await hashFiles(dir, fileSet) : undefined;
  return { issues, index, hash };
}

/** Hash of a version's file set as computed from its `index.yaml`. */
export async function hashFiles(dir: string, fileSet: readonly string[]): Promise<string> {
  const files: VersionFile[] = [];
  for (const path of fileSet) files.push({ path, content: await readBytes(join(dir, path)) });
  return versionHash(files);
}

async function readTexts(dir: string, tree: Tree, at: (path: string) => string, issues: Issue[]): Promise<Map<string, string>> {
  const texts = new Map<string, string>();
  for (const file of tree.files) {
    if (file.size > MAX_FILE_BYTES) continue;
    const text = decodeUtf8(await readBytes(join(dir, file.path)));
    if (text === undefined) issues.push(issue(at(file.path), "is not valid UTF-8 text"));
    else texts.set(file.path, text);
  }
  return texts;
}

function checkText(file: string, path: string, text: string): Issue[] {
  const issues: Issue[] = [];
  if (path.endsWith(".md") && isBlank(text)) issues.push(issue(file, "is empty"));
  if (path === VERSION_README_FILE && !isBlank(text) && readmeDescription(text) === "") {
    issues.push(issue(file, "needs a first paragraph (the workflow description) after any heading"));
  }
  for (const line of placeholderLines(text)) issues.push(issue(file, `line ${line}: placeholders (\`{{\`) are not allowed in workflow files`));
  for (const finding of secretFindings(text)) issues.push(issue(file, `line ${finding.line}: looks like a secret (${finding.kind})`));
  return issues;
}

function decodeIndex(text: string | undefined, file: string, issues: Issue[]): VersionIndex | undefined {
  if (text === undefined) {
    issues.push(issue(file, "is missing or unreadable"));
    return undefined;
  }
  const parsed = parseYaml(text, file);
  if (!parsed.ok) {
    issues.push(...parsed.issues);
    return undefined;
  }
  const decoded = decodeVersionIndex(parsed.value, file);
  if (decoded.index === undefined) {
    issues.push(...decoded.issues);
    return undefined;
  }
  issues.push(...checkStructure(decoded.index, file));
  return decoded.index;
}
