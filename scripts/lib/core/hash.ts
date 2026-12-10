// Version content hash (server protocol.md §1): sha256 over `<path>\n<length>\n<content>\n` per file, sorted by path bytes.
import { createHash } from "node:crypto";

export interface VersionFile {
  readonly path: string;
  readonly content: Uint8Array;
}

const NEWLINE = new Uint8Array([0x0a]);

export function versionHash(files: readonly VersionFile[]): string {
  const encoder = new TextEncoder();
  const sorted = files
    .map((file) => ({ file, pathBytes: encoder.encode(file.path) }))
    .toSorted((a, b) => compareBytes(a.pathBytes, b.pathBytes));
  const digest = createHash("sha256");
  let previous: Uint8Array | undefined;
  for (const { file, pathBytes } of sorted) {
    if (previous !== undefined && compareBytes(previous, pathBytes) === 0) {
      throw new Error(`duplicate path in version file set: ${file.path}`);
    }
    previous = pathBytes;
    digest.update(pathBytes);
    digest.update(NEWLINE);
    digest.update(encoder.encode(String(file.content.byteLength)));
    digest.update(NEWLINE);
    digest.update(file.content);
    digest.update(NEWLINE);
  }
  return `sha256:${digest.digest("hex")}`;
}

function compareBytes(a: Uint8Array, b: Uint8Array): number {
  const length = Math.min(a.length, b.length);
  for (let i = 0; i < length; i += 1) {
    const diff = (a[i] ?? 0) - (b[i] ?? 0);
    if (diff !== 0) return diff;
  }
  return a.length - b.length;
}
