// The file set of a version (server protocol.md §1): README.md, index.yaml, every instruction and every catalogue action.
import { VERSION_INDEX_FILE, VERSION_README_FILE } from "./patterns.ts";
import type { VersionIndex } from "./version-index.ts";

/** Top-level `actions` plus every step's `actions`, first-seen order. */
export function actionCatalogue(index: VersionIndex): string[] {
  const catalogue = new Set<string>(index.actions);
  for (const stage of index.stages) {
    for (const step of stage.steps) for (const action of step.actions) catalogue.add(action);
  }
  return [...catalogue];
}

export function actionPath(actionId: string): string {
  return `actions/${actionId}.md`;
}

/** Instruction paths in declaration order (stage, then its steps). */
export function instructionPaths(index: VersionIndex): string[] {
  const paths: string[] = [];
  for (const stage of index.stages) {
    paths.push(stage.instruction);
    for (const step of stage.steps) paths.push(step.instruction);
  }
  return paths;
}

/** Unique, sorted file set of a version. */
export function versionFileSet(index: VersionIndex): string[] {
  const files = new Set<string>([VERSION_README_FILE, VERSION_INDEX_FILE]);
  for (const path of instructionPaths(index)) files.add(path);
  for (const action of actionCatalogue(index)) files.add(actionPath(action));
  return [...files].toSorted();
}
