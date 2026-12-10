import { describe, expect, it } from "vitest";
import { DEMO, makeFixture } from "./helpers/fixture.ts";

/** Issues other than the lock mismatch that any content change causes. */
function withoutLock(issues: string[]): string[] {
  return issues.filter((line) => !line.includes("content changed after release"));
}

describe("version file rules", () => {
  it("rejects files not referenced by index.yaml", async () => {
    const fixture = await makeFixture();
    await fixture.write(`${DEMO}/steps/unused.md`, "unused\n");
    await fixture.write(`${DEMO}/notes.txt`, "notes\n");
    const issues = await fixture.check();
    expect(issues).toContain(`${DEMO}/steps/unused.md: is not referenced by index.yaml (only README.md, index.yaml and referenced files are allowed)`);
    expect(issues).toContain(`${DEMO}/notes.txt: is not referenced by index.yaml (only README.md, index.yaml and referenced files are allowed)`);
  });

  it("reports missing referenced files, README and index", async () => {
    const fixture = await makeFixture();
    await fixture.remove(`${DEMO}/steps/lint.md`);
    await fixture.remove(`${DEMO}/README.md`);
    let issues = await fixture.check();
    expect(issues).toContain(`${DEMO}/steps/lint.md: referenced file is missing`);
    expect(issues).toContain(`${DEMO}/README.md: referenced file is missing`);
    await fixture.remove(`${DEMO}/index.yaml`);
    issues = await fixture.check();
    expect(issues).toContain(`${DEMO}/index.yaml: is missing or unreadable`);
  });

  it("rejects symlinks to files and folders", async () => {
    const fixture = await makeFixture();
    await fixture.remove(`${DEMO}/steps/lint.md`);
    await fixture.link(`${DEMO}/steps/lint.md`, "../stages/build.md");
    await fixture.link(`${DEMO}/linked`, "../../demo");
    const issues = withoutLock(await fixture.check());
    expect(issues).toContain(`${DEMO}/steps/lint.md: symlinks are not allowed`);
    expect(issues).toContain(`${DEMO}/linked: symlinks are not allowed`);
  });

  it("rejects files over 1 MiB", async () => {
    const fixture = await makeFixture();
    await fixture.write(`${DEMO}/steps/lint.md`, `${"x".repeat(1024 * 1024)}\n`);
    const issues = withoutLock(await fixture.check());
    expect(issues).toContain(`${DEMO}/steps/lint.md: is 1048577 bytes; the limit is 1048576 (1 MiB)`);
  });

  it("rejects a registry or lock over 1 MiB", async () => {
    const fixture = await makeFixture();
    await fixture.write("index.yaml", `workflows:\n  - {slug: demo, current: v1.0.0}\n#${"x".repeat(1024 * 1024)}\n`);
    const issues = await fixture.check();
    expect(issues.some((line) => /^index\.yaml: is \d+ bytes; the limit is 1048576 \(1 MiB\)$/.test(line))).toBe(true);
  });

  it("rejects invalid UTF-8", async () => {
    const fixture = await makeFixture();
    await fixture.write(`${DEMO}/steps/lint.md`, new Uint8Array([0xff, 0xfe, 0x0a]));
    expect(withoutLock(await fixture.check())).toContain(`${DEMO}/steps/lint.md: is not valid UTF-8 text`);
  });
});

describe("text rules", () => {
  it("rejects empty Markdown files", async () => {
    const fixture = await makeFixture();
    await fixture.write(`${DEMO}/actions/run-lint.md`, " \n\n");
    expect(withoutLock(await fixture.check())).toContain(`${DEMO}/actions/run-lint.md: is empty`);
  });

  it("requires a first paragraph in README.md", async () => {
    const fixture = await makeFixture();
    await fixture.write(`${DEMO}/README.md`, "# Demo\n\n## Only headings\n");
    expect(withoutLock(await fixture.check())).toContain(`${DEMO}/README.md: needs a first paragraph (the workflow description) after any heading`);
  });

  it("rejects placeholders in workflow files", async () => {
    const fixture = await makeFixture();
    await fixture.write(`${DEMO}/steps/lint.md`, "Run the linter\nin {{worktree}}.\n");
    expect(withoutLock(await fixture.check())).toContain(`${DEMO}/steps/lint.md: line 2: placeholders (\`{{\`) are not allowed in workflow files`);
  });

  it("rejects common secret patterns without printing them", async () => {
    const fixture = await makeFixture();
    // Built from parts so this test file itself never contains a token-shaped string.
    const token = ["gh", "p_", "a".repeat(36)].join("");
    const key = ["-----BEGIN ", "RSA PRIVATE KEY-----"].join("");
    await fixture.write(`${DEMO}/steps/lint.md`, `Use ${token}\n${key}\n`);
    const issues = withoutLock(await fixture.check());
    expect(issues).toContain(`${DEMO}/steps/lint.md: line 1: looks like a secret (GitHub token)`);
    expect(issues).toContain(`${DEMO}/steps/lint.md: line 2: looks like a secret (private key)`);
    expect(issues.join("\n")).not.toContain(token);
  });

  it("scans the registry for secrets too", async () => {
    const fixture = await makeFixture();
    const url = ["https://", "user:", "hunter2hunter2", "@example.com/x"].join("");
    await fixture.write("index.yaml", `# mirror ${url}\nworkflows:\n  - {slug: demo, current: v1.0.0}\n`);
    expect(await fixture.check()).toContain("index.yaml: line 1: looks like a secret (credentials in URL)");
  });
});
