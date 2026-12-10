import { describe, expect, it } from "vitest";
import { DEMO, makeFixture, writeDemoIndex } from "./helpers/fixture.ts";

const FILE = `${DEMO}/index.yaml`;

/** Check a demo version whose index.yaml is `yaml`; the lock is ignored by filtering its messages. */
async function issuesFor(yaml: string, files: Readonly<Record<string, string>> = {}): Promise<string[]> {
  const fixture = await makeFixture({ locked: false });
  await writeDemoIndex(fixture, yaml);
  for (const [path, content] of Object.entries(files)) await fixture.write(`${DEMO}/${path}`, content);
  return (await fixture.check()).filter((line) => !line.includes("versions.lock"));
}

const stage = (steps: string, extra = ""): string => `${extra}stages:\n  - id: build\n    instruction: stages/build.md\n    steps:\n${steps}`;
const PLAN = "      - {id: plan, type: plan, instruction: steps/build-plan.md}\n";
const SYNTH = "      - {id: synthesis, type: synthesis, instruction: steps/build-synthesis.md}\n";

describe("index.yaml shape", () => {
  it("rejects unknown keys at every level", async () => {
    const issues = await issuesFor(
      `title: x\nstages:\n  - id: build\n    instruction: stages/build.md\n    name: Build\n    steps:\n      - {id: synthesis, type: synthesis, instruction: steps/build-synthesis.md, timeout: 5}\n`,
    );
    expect(issues).toContain(`${FILE}: unknown key \`title\``);
    expect(issues).toContain(`${FILE}: stages[0]: unknown key \`name\``);
    expect(issues).toContain(`${FILE}: stage \`build\` steps[0] (\`synthesis\`): unknown key \`timeout\``);
  });

  it("requires stages and steps, typed fields and a known step type", async () => {
    expect(await issuesFor("stages: []\n")).toContain(`${FILE}: \`stages\` must be a non-empty list`);
    const issues = await issuesFor(stage("      - {id: x, type: review, instruction: steps/x.md, writes_code: yes, depends_on: plan}\n"));
    expect(issues).toContain(`${FILE}: stage \`build\` steps[0] (\`x\`): \`type\` must be one of plan, task, synthesis`);
    expect(issues).toContain(`${FILE}: stage \`build\` steps[0] (\`x\`): \`writes_code\` must be true or false`);
    expect(issues).toContain(`${FILE}: stage \`build\` steps[0] (\`x\`): \`depends_on\` must be a list of strings`);
  });

  it("rejects duplicate YAML keys", async () => {
    const issues = await issuesFor(`stages: []\nstages: []\n`);
    expect(issues.some((line) => line.startsWith(`${FILE}: invalid YAML`))).toBe(true);
  });
});

describe("step rules", () => {
  it("requires exactly one synthesis per stage", async () => {
    expect(await issuesFor(stage(PLAN))).toContain(`${FILE}: stage \`build\`: must have exactly one synthesis step, found 0`);
    const two = stage(`${SYNTH}      - {id: synthesis-b, type: synthesis, instruction: steps/b.md}\n`);
    expect(await issuesFor(two, { "steps/b.md": "b\n" })).toContain(`${FILE}: stage \`build\`: must have exactly one synthesis step, found 2`);
  });

  it("allows at most one plan", async () => {
    const yaml = stage(`${PLAN}      - {id: plan-b, type: plan, instruction: steps/b.md}\n${SYNTH}`);
    expect(await issuesFor(yaml, { "steps/b.md": "b\n" })).toContain(`${FILE}: stage \`build\`: may have at most one plan step, found 2`);
  });

  it("forbids depends_on and writes_code on plan and synthesis", async () => {
    const yaml = stage(
      "      - {id: plan, type: plan, instruction: steps/build-plan.md, depends_on: []}\n      - {id: synthesis, type: synthesis, instruction: steps/build-synthesis.md, writes_code: false}\n",
    );
    const issues = await issuesFor(yaml);
    expect(issues).toContain(`${FILE}: stage \`build\` step \`plan\`: \`depends_on\` is only allowed on task steps`);
    expect(issues).toContain(`${FILE}: stage \`build\` step \`synthesis\`: \`writes_code\` is only allowed on task steps`);
  });

  it("limits task dependencies to plan and task steps of the same stage", async () => {
    const yaml = stage(`${PLAN}      - {id: a, type: task, instruction: steps/a.md, depends_on: [synthesis, ghost, a, plan, plan]}\n${SYNTH}`);
    const issues = await issuesFor(yaml, { "steps/a.md": "a\n" });
    expect(issues).toContain(`${FILE}: stage \`build\` step \`a\`: cannot depend on synthesis step \`synthesis\``);
    expect(issues).toContain(`${FILE}: stage \`build\` step \`a\`: depends on unknown step \`ghost\` (only steps of the same stage)`);
    expect(issues).toContain(`${FILE}: stage \`build\` step \`a\`: cannot depend on itself`);
    expect(issues).toContain(`${FILE}: stage \`build\` step \`a\`: \`depends_on\` lists \`plan\` more than once`);
  });

  it("rejects dependency cycles", async () => {
    const yaml = stage(
      `      - {id: a, type: task, instruction: steps/a.md, depends_on: [c]}\n      - {id: b, type: task, instruction: steps/b.md, depends_on: [a]}\n      - {id: c, type: task, instruction: steps/c.md, depends_on: [b]}\n${SYNTH}`,
    );
    const issues = await issuesFor(yaml, { "steps/a.md": "a\n", "steps/b.md": "b\n", "steps/c.md": "c\n" });
    expect(issues).toContain(`${FILE}: stage \`build\`: dependency cycle a -> c -> b -> a`);
  });

  it("checks id patterns and uniqueness", async () => {
    const yaml = `stages:\n  - id: Build\n    instruction: stages/build.md\n    steps:\n${SYNTH}  - id: Build\n    instruction: stages/other.md\n    steps:\n      - {id: Synth, type: synthesis, instruction: steps/other.md}\n      - {id: Synth, type: task, instruction: steps/other2.md}\n`;
    const issues = await issuesFor(yaml, { "stages/other.md": "o\n", "steps/other.md": "o\n", "steps/other2.md": "o\n" });
    expect(issues).toContain(`${FILE}: stage id \`Build\` is used more than once`);
    expect(issues).toContain(`${FILE}: stage \`Build\`: id must match ^[a-z][a-z0-9-]{0,31}$`);
    expect(issues).toContain(`${FILE}: stage \`Build\`: step id \`Synth\` is used more than once`);
    expect(issues).toContain(`${FILE}: stage \`Build\` step \`Synth\`: id must match ^[a-z][a-z0-9-]{0,47}$`);
  });

  it("reserves `lock` and replanned synthesis ids", async () => {
    const yaml = stage(
      `      - {id: lock, type: task, instruction: steps/a.md}\n      - {id: synthesis-2, type: task, instruction: steps/b.md}\n      - {id: synthesis-x, type: task, instruction: steps/c.md}\n${SYNTH}`,
    );
    const issues = await issuesFor(yaml, { "steps/a.md": "a\n", "steps/b.md": "b\n", "steps/c.md": "c\n" });
    expect(issues).toContain(`${FILE}: stage \`build\` step \`lock\`: id \`lock\` is reserved by the engine`);
    expect(issues).toContain(`${FILE}: stage \`build\` step \`synthesis-2\`: id is reserved for replanned syntheses (\`synthesis-<n>\`)`);
    expect(issues.some((line) => line.includes("`synthesis-x`"))).toBe(false);
  });

  it("checks action ids and duplicates", async () => {
    const yaml = stage(
      `      - {id: synthesis, type: synthesis, instruction: steps/build-synthesis.md, actions: [Bad, ok, ok]}\n`,
      "actions: [run-lint, run-lint]\n",
    );
    const issues = await issuesFor(yaml, { "actions/ok.md": "ok\n" });
    expect(issues).toContain(`${FILE}: top level: action \`run-lint\` is listed more than once`);
    expect(issues).toContain(`${FILE}: stage \`build\` step \`synthesis\`: action id \`Bad\` must match ^[a-z][a-z0-9-]{0,47}$`);
    expect(issues).toContain(`${FILE}: stage \`build\` step \`synthesis\`: action \`ok\` is listed more than once`);
  });

  it("requires every referenced action file", async () => {
    const yaml = stage(
      `${PLAN}      - {id: synthesis, type: synthesis, instruction: steps/build-synthesis.md, actions: [missing-one]}\n`,
      "actions: [run-lint]\n",
    );
    const issues = await issuesFor(yaml);
    expect(issues).toContain(`${DEMO}/actions/missing-one.md: referenced action file is missing`);
  });
});

describe("instruction paths", () => {
  it("rejects paths outside the version, hidden segments and non-Markdown", async () => {
    const yaml = `stages:\n  - id: build\n    instruction: ../escape.md\n    steps:\n      - {id: plan, type: plan, instruction: /abs.md}\n      - {id: a, type: task, instruction: steps/.hidden.md}\n      - {id: b, type: task, instruction: steps/b.txt}\n      - {id: synthesis, type: synthesis, instruction: README.md}\n`;
    const issues = await issuesFor(yaml);
    expect(issues).toContain(`${FILE}: stage \`build\`: instruction \`../escape.md\` must stay inside the version folder (no \`.\` or \`..\`)`);
    expect(issues).toContain(`${FILE}: stage \`build\` step \`plan\`: instruction \`/abs.md\` must be relative to the version folder`);
    expect(issues.some((line) => line.includes("`steps/.hidden.md` has an invalid segment"))).toBe(true);
    expect(issues).toContain(`${FILE}: stage \`build\` step \`b\`: instruction \`steps/b.txt\` must be a .md file`);
    expect(issues).toContain(`${FILE}: stage \`build\` step \`synthesis\`: instruction \`README.md\` must not be README.md or under actions/`);
  });

  it("requires each step to have its own instruction file", async () => {
    const yaml = stage(`${PLAN}      - {id: synthesis, type: synthesis, instruction: steps/build-plan.md}\n`);
    const issues = await issuesFor(yaml);
    expect(issues).toContain(
      `${FILE}: stage \`build\` step \`synthesis\`: instruction \`steps/build-plan.md\` is already used by stage \`build\` step \`plan\`; each has its own file`,
    );
  });
});
