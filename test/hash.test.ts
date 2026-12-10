import { describe, expect, it } from "vitest";
import { versionHash } from "../scripts/lib/core/hash.ts";

const bytes = (text: string): Uint8Array => new TextEncoder().encode(text);

describe("versionHash", () => {
  it("matches the protocol test vector", () => {
    const hash = versionHash([
      { path: "b/c.md", content: bytes("hello\n") },
      { path: "a.md", content: bytes("A") },
    ]);
    expect(hash).toBe("sha256:74b03859c40fa29d9596a87bb34f6ba21749578ffc4243434e2b413d5999f7eb");
  });

  it("does not depend on input order", () => {
    const files = [
      { path: "z.md", content: bytes("z") },
      { path: "A.md", content: bytes("a") },
      { path: "a/b.md", content: bytes("b") },
    ];
    expect(versionHash(files)).toBe(versionHash(files.toReversed()));
  });

  it("changes when content or path changes", () => {
    const base = versionHash([{ path: "a.md", content: bytes("A") }]);
    expect(versionHash([{ path: "a.md", content: bytes("B") }])).not.toBe(base);
    expect(versionHash([{ path: "b.md", content: bytes("A") }])).not.toBe(base);
  });

  it("rejects duplicate paths", () => {
    expect(() =>
      versionHash([
        { path: "a.md", content: bytes("1") },
        { path: "a.md", content: bytes("2") },
      ]),
    ).toThrow(/duplicate/);
  });
});
