// The publishable tree: exactly what GitHub Pages serves (server protocol.md §1).
import { join } from "node:path";
import { LOCK_FILE, REGISTRY_FILE, VERSION } from "../core/patterns.ts";
import { entryKind, listDir, walkTree } from "../io/fs-tree.ts";
import { loadRegistry } from "./repo-layout.ts";

export interface PublishableTree {
  /** Repository-relative paths, which are also the URL paths, sorted. */
  readonly files: string[];
  /** Problems that stop the tree from being complete (for example an invalid registry). */
  readonly problems: string[];
}

/** `index.yaml`, `versions.lock` and every regular file under `<slug>/<vX.Y.Z>/` of registered workflows. */
export async function listPublishable(root: string): Promise<PublishableTree> {
  const files: string[] = [];
  const problems: string[] = [];
  for (const file of [REGISTRY_FILE, LOCK_FILE]) {
    if ((await entryKind(join(root, file))) === "file") files.push(file);
    else problems.push(`${file} is missing`);
  }
  const registry = await loadRegistry(root);
  problems.push(...registry.issues.map((found) => `${found.file}: ${found.message}`));
  for (const { slug } of registry.entries) {
    if ((await entryKind(join(root, slug))) !== "directory") continue;
    for (const version of (await listDir(join(root, slug))).dirs) {
      if (!VERSION.test(version)) continue;
      const tree = await walkTree(join(root, slug, version));
      for (const file of tree.files) files.push(`${slug}/${version}/${file.path}`);
    }
  }
  return { files: files.toSorted(), problems };
}

const CONTENT_TYPES: Readonly<Record<string, string>> = {
  ".yaml": "text/yaml; charset=utf-8",
  ".yml": "text/yaml; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".lock": "text/plain; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
};

export function contentType(path: string): string {
  const dot = path.lastIndexOf(".");
  const extension = dot === -1 ? "" : path.slice(dot).toLowerCase();
  return CONTENT_TYPES[extension] ?? "application/octet-stream";
}
