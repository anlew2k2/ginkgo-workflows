import { describe, expect, it } from "vitest";
import { makeFixture } from "./helpers/fixture.ts";

describe("registry rules", () => {
  it("accepts the valid fixture", async () => {
    const fixture = await makeFixture();
    expect(await fixture.check()).toEqual([]);
  });

  it("reports a missing registry", async () => {
    const fixture = await makeFixture();
    await fixture.remove("index.yaml");
    expect(await fixture.check()).toContain("index.yaml: is missing");
  });

  it("rejects bad slugs, bad versions and unknown keys", async () => {
    const fixture = await makeFixture();
    await fixture.write(
      "index.yaml",
      "workflows:\n  - {slug: Demo, current: v1.0.0}\n  - {slug: demo, current: 1.0}\n  - {slug: demo, current: v1.0.0, extra: 1}\nother: 1\n",
    );
    const issues = await fixture.check();
    expect(issues).toContain("index.yaml: unknown key `other`");
    expect(issues).toContain("index.yaml: workflows[0]: `slug` must match ^[a-z][a-z0-9-]{0,31}$");
    expect(issues).toContain("index.yaml: workflows[1]: `current` must be a version like v1.0.0");
    expect(issues).toContain("index.yaml: workflows[2]: unknown key `extra`");
  });

  it("rejects duplicate slugs and reserved slugs", async () => {
    const fixture = await makeFixture();
    await fixture.write(
      "index.yaml",
      "workflows:\n  - {slug: demo, current: v1.0.0}\n  - {slug: demo, current: v1.0.0}\n  - {slug: scripts, current: v1.0.0}\n",
    );
    const issues = await fixture.check();
    expect(issues).toContain("index.yaml: slug `demo` is listed more than once");
    expect(issues).toContain("index.yaml: workflows[2]: slug `scripts` is reserved for tooling");
  });

  it("requires `current` to exist", async () => {
    const fixture = await makeFixture();
    await fixture.write("index.yaml", "workflows:\n  - {slug: demo, current: v2.0.0}\n");
    expect(await fixture.check()).toContain("index.yaml: workflow `demo`: current version `v2.0.0` does not exist");
  });

  it("reports invalid YAML", async () => {
    const fixture = await makeFixture();
    await fixture.write("index.yaml", "workflows: [\n");
    const issues = await fixture.check();
    expect(issues.some((line) => line.startsWith("index.yaml: invalid YAML"))).toBe(true);
  });

  it("matches folders and registry both ways", async () => {
    const fixture = await makeFixture();
    await fixture.write("stray/v1.0.0/README.md", "# Stray\n\nNot registered.\n");
    await fixture.write("index.yaml", "workflows:\n  - {slug: demo, current: v1.0.0}\n  - {slug: ghost, current: v1.0.0}\n");
    const issues = await fixture.check();
    expect(issues).toContain("stray: folder is not a workflow listed in index.yaml");
    expect(issues).toContain("index.yaml: workflow `ghost` has no folder `ghost/`");
  });

  it("allows tooling and hidden folders at the top level", async () => {
    const fixture = await makeFixture();
    await fixture.write("scripts/x.ts", "export {};\n");
    await fixture.write(".github/workflows/x.yml", "on: push\n");
    expect(await fixture.check()).toEqual([]);
  });

  it("rejects stray entries inside a workflow folder", async () => {
    const fixture = await makeFixture();
    await fixture.write("demo/notes.md", "notes\n");
    await fixture.write("demo/latest/README.md", "x\n");
    const issues = await fixture.check();
    expect(issues).toContain("demo/notes.md: only version folders are allowed in a workflow folder");
    expect(issues).toContain("demo/latest: folder name must be a version like v1.0.0");
  });
});
