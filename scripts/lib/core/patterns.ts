// Identifier formats shared with ginkgo-server and ginkgo-worker (spec workflows.md, server openapi.yaml).

export const SLUG = /^[a-z][a-z0-9-]{0,31}$/;
export const VERSION = /^v(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)$/;
export const STAGE_ID = /^[a-z][a-z0-9-]{0,31}$/;
export const STEP_ID = /^[a-z][a-z0-9-]{0,47}$/;
export const ACTION_ID = /^[a-z][a-z0-9-]{0,47}$/;
export const HASH = /^sha256:[0-9a-f]{64}$/;

/** Largest file allowed anywhere in the published tree. */
export const MAX_FILE_BYTES = 1024 * 1024;

export const REGISTRY_FILE = "index.yaml";
export const LOCK_FILE = "versions.lock";
export const VERSION_INDEX_FILE = "index.yaml";
export const VERSION_README_FILE = "README.md";

/** Top-level directories that hold tooling, not workflows. They can never be workflow slugs. */
export const RESERVED_TOP_LEVEL_DIRS: ReadonlySet<string> = new Set([
  "_site",
  "coverage",
  "dist",
  "node_modules",
  "scripts",
  "test",
]);

/** Orders `vX.Y.Z` labels numerically; both must match VERSION. */
export function compareVersions(a: string, b: string): number {
  const left = versionParts(a);
  const right = versionParts(b);
  for (let i = 0; i < 3; i += 1) {
    const diff = (left[i] ?? 0) - (right[i] ?? 0);
    if (diff !== 0) return diff;
  }
  return 0;
}

function versionParts(version: string): number[] {
  return version.slice(1).split(".").map(Number);
}
