// File system reads for the checker: directory walks that never follow symlinks.
import { lstat, readdir, readFile } from "node:fs/promises";
import { join } from "node:path";

export interface TreeFile {
  /** Path relative to the walked directory, `/`-separated. */
  readonly path: string;
  readonly size: number;
}

export interface Tree {
  readonly files: TreeFile[];
  /** Symlinks found (not followed). */
  readonly symlinks: string[];
  /** Entries that are neither files, directories nor symlinks. */
  readonly others: string[];
}

export async function walkTree(dir: string): Promise<Tree> {
  const tree: Tree = { files: [], symlinks: [], others: [] };
  await walkInto(dir, "", tree);
  tree.files.sort((a, b) => (a.path < b.path ? -1 : a.path > b.path ? 1 : 0));
  return tree;
}

async function walkInto(dir: string, prefix: string, tree: Tree): Promise<void> {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const path = prefix === "" ? entry.name : `${prefix}/${entry.name}`;
    const full = join(dir, entry.name);
    if (entry.isSymbolicLink()) tree.symlinks.push(path);
    else if (entry.isDirectory()) await walkInto(full, path, tree);
    else if (entry.isFile()) tree.files.push({ path, size: (await lstat(full)).size });
    else tree.others.push(path);
  }
}

export type EntryKind = "file" | "directory" | "symlink" | "other" | "missing";

export async function entryKind(path: string): Promise<EntryKind> {
  try {
    const stats = await lstat(path);
    if (stats.isSymbolicLink()) return "symlink";
    if (stats.isFile()) return "file";
    if (stats.isDirectory()) return "directory";
    return "other";
  } catch (error) {
    if (isNotFound(error)) return "missing";
    throw new Error(`cannot inspect ${path}`, { cause: error });
  }
}

/** Names of the direct subdirectories and other entries of `dir`. */
export async function listDir(dir: string): Promise<{ dirs: string[]; files: string[] }> {
  const entries = await readdir(dir, { withFileTypes: true });
  const dirs = entries
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .toSorted();
  const files = entries
    .filter((entry) => !entry.isDirectory())
    .map((entry) => entry.name)
    .toSorted();
  return { dirs, files };
}

export async function readBytes(path: string): Promise<Uint8Array> {
  try {
    return await readFile(path);
  } catch (error) {
    throw new Error(`cannot read ${path}`, { cause: error });
  }
}

export function isNotFound(error: unknown): boolean {
  return error instanceof Error && "code" in error && error.code === "ENOENT";
}
