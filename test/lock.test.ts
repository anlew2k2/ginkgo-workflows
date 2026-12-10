import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { commitAll, DEMO, makeFixture } from "./helpers/fixture.ts";
import { lockRepo } from "../scripts/lib/app/lock-repo.ts";

const readLock = async (root: string): Promise<string> => readFile(join(root, "versions.lock"), "utf8");

describe("pnpm lock", () => {
  it("creates versions.lock with a header and one line per version", async () => {
    const fixture = await makeFixture();
    const lock = await readLock(fixture.root);
    expect(lock).toMatch(/^# .*\ndemo\/v1\.0\.0 sha256:[0-9a-f]{64}\n$/);
  });

  it("appends new versions and never rewrites existing lines", async () => {
    const fixture = await makeFixture();
    const before = await readLock(fixture.root);
    await fixture.write("versions.lock", before.trimEnd());
    for (const path of [
      "README.md",
      "index.yaml",
      "stages/build.md",
      "steps/build-plan.md",
      "steps/lint.md",
      "steps/build-synthesis.md",
      "actions/run-lint.md",
      "actions/check-style.md",
    ]) {
      await fixture.write(`demo/v1.1.0/${path}`, await readFile(join(fixture.root, DEMO, path), "utf8"));
    }
    expect(await fixture.lock()).toEqual([expect.stringMatching(/^demo\/v1\.1\.0 sha256:/)]);
    const after = await readLock(fixture.root);
    expect(after.startsWith(before)).toBe(true);
    expect(await fixture.lock()).toEqual([]);
    expect(await fixture.check()).toEqual([]);
  });

  it("refuses to lock a version that breaks a rule", async () => {
    const fixture = await makeFixture({ locked: false });
    await fixture.write(`${DEMO}/steps/extra.md`, "extra\n");
    const result = await lockRepo(fixture.root);
    expect(result.added).toEqual([]);
    expect(result.issues.length).toBeGreaterThan(0);
  });
});

describe("lock rules in check", () => {
  it("requires every version to be locked", async () => {
    const fixture = await makeFixture({ locked: false });
    const issues = await fixture.check();
    expect(issues).toContain("demo/v1.0.0/: is not in versions.lock; run `pnpm lock` after the version is final");
    expect(issues).toContain("versions.lock: is missing; run `pnpm lock`");
  });

  it("detects changed content of a released version", async () => {
    const fixture = await makeFixture();
    await fixture.write(`${DEMO}/steps/lint.md`, "Run the linter twice.\n");
    const issues = await fixture.check();
    expect(issues.some((line) => line.startsWith("demo/v1.0.0/: content changed after release"))).toBe(true);
  });

  it("detects a removed released version", async () => {
    const fixture = await makeFixture();
    await fixture.write(`${DEMO.replace("v1.0.0", "v1.1.0")}/README.md`, "x\n");
    await fixture.remove(DEMO);
    await fixture.write("index.yaml", "workflows:\n  - {slug: demo, current: v1.1.0}\n");
    const issues = await fixture.check();
    expect(issues).toContain("versions.lock: line 2: released version `demo/v1.0.0` is missing; released versions are never removed");
  });

  it("rejects malformed and duplicate lines", async () => {
    const fixture = await makeFixture();
    const lock = await readLock(fixture.root);
    await fixture.write("versions.lock", `${lock}${lock.split("\n")[1] ?? ""}\ndemo/v1 sha256:abc\n`);
    const issues = await fixture.check();
    expect(issues).toContain("versions.lock: `demo/v1.0.0` is listed more than once");
    expect(issues).toContain("versions.lock: line 4: expected `<slug>/<vX.Y.Z> sha256:<64 hex>`");
  });
});

describe("append-only versions.lock in Git", () => {
  it("passes when lines are appended after the last commit", async () => {
    const fixture = await makeFixture();
    await commitAll(fixture, "first");
    await fixture.write("versions.lock", `${await readLock(fixture.root)}# note\n`);
    expect(await fixture.check()).toEqual([]);
  });

  it("fails when a committed line is rewritten, against HEAD and an explicit base", async () => {
    const fixture = await makeFixture();
    await commitAll(fixture, "first");
    const base = (await fixture.git("rev-parse", "HEAD")).trim();
    const lock = await readLock(fixture.root);
    await fixture.write("versions.lock", lock.replace(/^# .*\n/, "# rewritten header\n"));
    expect(await fixture.check()).toContain("versions.lock: is append-only: line 1 was changed or removed compared with HEAD");
    await commitAll(fixture, "second");
    expect(await fixture.check()).toContain("versions.lock: is append-only: line 1 was changed or removed compared with HEAD~1");
    expect(await fixture.check(base)).toContain(`versions.lock: is append-only: line 1 was changed or removed compared with ${base}`);
  });

  it("fails on an unknown explicit base and skips quietly outside Git", async () => {
    const fixture = await makeFixture();
    expect(await fixture.check("main")).toContain("versions.lock: cannot compare with base `main`: not the top level of a Git work tree");
    expect(await fixture.check()).toEqual([]);
    await commitAll(fixture, "first");
    expect(await fixture.check("no-such-ref")).toContain("versions.lock: base `no-such-ref` is not a commit in this repository");
    expect(await fixture.check("--evil")).toContain("versions.lock: base `--evil` is not a commit in this repository");
  });
});
