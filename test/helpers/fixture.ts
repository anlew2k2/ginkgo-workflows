// Fixture trees: a small valid workflow repository written to a temporary folder, then mutated per test.
import { execFile } from "node:child_process";
import { mkdir, mkdtemp, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { promisify } from "node:util";
import { afterEach } from "vitest";
import { checkRepo } from "../../scripts/lib/app/repo-check.ts";
import { lockRepo } from "../../scripts/lib/app/lock-repo.ts";
import { formatIssue } from "../../scripts/lib/core/issues.ts";

const run = promisify(execFile);

export const DEMO = "demo/v1.0.0";

export const DEMO_INDEX = `actions: [run-lint]
stages:
  - id: build
    instruction: stages/build.md
    steps:
      - {id: plan, type: plan, instruction: steps/build-plan.md}
      - id: lint
        type: task
        depends_on: [plan]
        writes_code: false
        instruction: steps/lint.md
        actions: [check-style]
      - {id: synthesis, type: synthesis, instruction: steps/build-synthesis.md}
`;

const BASE_FILES: Readonly<Record<string, string>> = {
  "index.yaml": "workflows:\n  - {slug: demo, current: v1.0.0}\n",
  [`${DEMO}/README.md`]: "# Demo\n\nA small workflow used by tests.\n",
  [`${DEMO}/index.yaml`]: DEMO_INDEX,
  [`${DEMO}/stages/build.md`]: "# Build\n\nBuild the thing.\n",
  [`${DEMO}/steps/build-plan.md`]: "Plan the build.\n",
  [`${DEMO}/steps/lint.md`]: "Run the linter.\n",
  [`${DEMO}/steps/build-synthesis.md`]: "Consolidate.\n",
  [`${DEMO}/actions/run-lint.md`]: "Run lint.\n",
  [`${DEMO}/actions/check-style.md`]: "Check style.\n",
};

const roots: string[] = [];

afterEach(async () => {
  for (const root of roots.splice(0)) await rm(root, { recursive: true, force: true });
});

export interface Fixture {
  readonly root: string;
  write(path: string, content: string | Uint8Array): Promise<void>;
  remove(path: string): Promise<void>;
  link(path: string, target: string): Promise<void>;
  /** Formatted issues of `checkRepo`. */
  check(base?: string): Promise<string[]>;
  lock(): Promise<string[]>;
  git(...args: string[]): Promise<string>;
}

/** A valid repository; `locked` (default true) also writes versions.lock. */
export async function makeFixture(options: { locked?: boolean } = {}): Promise<Fixture> {
  const root = await mkdtemp(join(tmpdir(), "ginkgo-workflows-test-"));
  roots.push(root);
  const fixture: Fixture = {
    root,
    async write(path, content) {
      await mkdir(dirname(join(root, path)), { recursive: true });
      await writeFile(join(root, path), content);
    },
    async remove(path) {
      await rm(join(root, path), { recursive: true, force: true });
    },
    async link(path, target) {
      await mkdir(dirname(join(root, path)), { recursive: true });
      await symlink(target, join(root, path));
    },
    async check(base) {
      const report = await checkRepo(root, { base });
      return report.issues.map(formatIssue);
    },
    async lock() {
      const result = await lockRepo(root);
      if (result.issues.length > 0) throw new Error(result.issues.map(formatIssue).join("\n"));
      return result.added;
    },
    async git(...args) {
      const { stdout } = await run("git", ["-C", root, ...args]);
      return stdout;
    },
  };
  for (const [path, content] of Object.entries(BASE_FILES)) await fixture.write(path, content);
  if (options.locked ?? true) await fixture.lock();
  return fixture;
}

/** Initialise Git and commit everything. */
export async function commitAll(fixture: Fixture, message: string): Promise<void> {
  const inited = await fixture.git("rev-parse", "--is-inside-work-tree").then(
    () => true,
    () => false,
  );
  if (!inited) {
    await fixture.git("init", "-q", "-b", "main");
    await fixture.git("config", "user.email", "test@example.invalid");
    await fixture.git("config", "user.name", "Test");
    await fixture.git("config", "commit.gpgsign", "false");
  }
  await fixture.git("add", "-A");
  await fixture.git("commit", "-q", "-m", message);
}

/** Replace the demo version's index.yaml. */
export async function writeDemoIndex(fixture: Fixture, yaml: string): Promise<void> {
  await fixture.write(`${DEMO}/index.yaml`, yaml);
}
