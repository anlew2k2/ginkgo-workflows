// `build:site`: copy the publishable tree into an output folder for GitHub Pages.
import { copyFile, mkdir, rm } from "node:fs/promises";
import { dirname, join } from "node:path";
import { listPublishable } from "./publish.ts";

export async function buildSite(root: string, outDir: string): Promise<{ files: string[]; problems: string[] }> {
  const tree = await listPublishable(root);
  if (tree.problems.length > 0) return { files: [], problems: tree.problems };
  await rm(outDir, { recursive: true, force: true });
  for (const file of tree.files) {
    const target = join(outDir, file);
    await mkdir(dirname(target), { recursive: true });
    await copyFile(join(root, file), target);
  }
  return { files: tree.files, problems: [] };
}
