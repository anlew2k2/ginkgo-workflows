// Repository layout: registry, workflow folders and version folders.
import { join } from "node:path";
import { issue, type Issue } from "../core/issues.ts";
import { REGISTRY_FILE, RESERVED_TOP_LEVEL_DIRS, VERSION } from "../core/patterns.ts";
import { decodeRegistry, type RegistryEntry } from "../core/registry.ts";
import { decodeUtf8 } from "../core/text-rules.ts";
import { parseYaml } from "../core/yaml.ts";
import { entryKind, listDir, readBytes } from "../io/fs-tree.ts";

export interface WorkflowVersion {
  readonly slug: string;
  readonly version: string;
}

export interface Layout {
  readonly registry: RegistryEntry[];
  /** Version folders of registered workflows, sorted by slug then folder name. */
  readonly versions: WorkflowVersion[];
  readonly issues: Issue[];
}

export async function loadRegistry(root: string): Promise<{ entries: RegistryEntry[]; issues: Issue[] }> {
  const path = join(root, REGISTRY_FILE);
  const kind = await entryKind(path);
  if (kind !== "file") return { entries: [], issues: [issue(REGISTRY_FILE, kind === "missing" ? "is missing" : "must be a regular file")] };
  const text = decodeUtf8(await readBytes(path));
  if (text === undefined) return { entries: [], issues: [issue(REGISTRY_FILE, "is not valid UTF-8 text")] };
  const parsed = parseYaml(text, REGISTRY_FILE);
  if (!parsed.ok) return { entries: [], issues: parsed.issues };
  return decodeRegistry(parsed.value);
}

export async function loadLayout(root: string): Promise<Layout> {
  const registry = await loadRegistry(root);
  const issues = [...registry.issues];
  const registered = new Set(registry.entries.map((entry) => entry.slug));
  const top = await listDir(root);
  for (const name of top.dirs) {
    if (name.startsWith(".") || RESERVED_TOP_LEVEL_DIRS.has(name) || registered.has(name)) continue;
    issues.push(issue(name, "folder is not a workflow listed in index.yaml"));
  }
  const versions: WorkflowVersion[] = [];
  for (const entry of registry.entries) {
    const kind = await entryKind(join(root, entry.slug));
    if (kind !== "directory") {
      issues.push(issue(REGISTRY_FILE, `workflow \`${entry.slug}\` has no folder \`${entry.slug}/\``));
      continue;
    }
    const slugDir = await listDir(join(root, entry.slug));
    for (const name of slugDir.files) issues.push(issue(`${entry.slug}/${name}`, "only version folders are allowed in a workflow folder"));
    for (const name of slugDir.dirs) {
      if (VERSION.test(name)) versions.push({ slug: entry.slug, version: name });
      else issues.push(issue(`${entry.slug}/${name}`, "folder name must be a version like v1.0.0"));
    }
    if (!slugDir.dirs.includes(entry.current)) {
      issues.push(issue(REGISTRY_FILE, `workflow \`${entry.slug}\`: current version \`${entry.current}\` does not exist`));
    }
  }
  return { registry: registry.entries, versions, issues };
}
