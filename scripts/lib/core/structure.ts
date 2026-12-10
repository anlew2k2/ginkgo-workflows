// Structural rules of a version `index.yaml` (spec workflows.md §index.yaml, server protocol.md §6).
import { duplicates } from "./decode.ts";
import { issue, type Issue } from "./issues.ts";
import { relativePathProblem } from "./paths.ts";
import { ACTION_ID, STAGE_ID, STEP_ID, VERSION_README_FILE } from "./patterns.ts";
import type { StageDef, StepDef, VersionIndex } from "./version-index.ts";

/** Local step ids the engine uses for its own steps. */
const RESERVED_STEP_IDS: ReadonlySet<string> = new Set(["lock"]);

export function checkStructure(index: VersionIndex, file: string): Issue[] {
  const issues: Issue[] = [];
  const report = (message: string): void => {
    issues.push(issue(file, message));
  };
  checkActionList(index.actions, "top level", report);
  for (const id of duplicates(index.stages.map((stage) => stage.id))) report(`stage id \`${id}\` is used more than once`);
  for (const stage of index.stages) checkStage(stage, report);
  checkInstructionPaths(index, report);
  return issues;
}

type Report = (message: string) => void;

function checkStage(stage: StageDef, report: Report): void {
  const label = `stage \`${stage.id}\``;
  if (!STAGE_ID.test(stage.id)) report(`${label}: id must match ${STAGE_ID.source}`);
  for (const id of duplicates(stage.steps.map((step) => step.id))) report(`${label}: step id \`${id}\` is used more than once`);
  const plans = stage.steps.filter((step) => step.type === "plan");
  const syntheses = stage.steps.filter((step) => step.type === "synthesis");
  if (syntheses.length !== 1) report(`${label}: must have exactly one synthesis step, found ${syntheses.length}`);
  if (plans.length > 1) report(`${label}: may have at most one plan step, found ${plans.length}`);
  const synthesisId = syntheses[0]?.id;
  for (const step of stage.steps) checkStep(stage, step, synthesisId, report);
  checkCycles(stage, report);
}

function checkStep(stage: StageDef, step: StepDef, synthesisId: string | undefined, report: Report): void {
  const label = `stage \`${stage.id}\` step \`${step.id}\``;
  if (!STEP_ID.test(step.id)) report(`${label}: id must match ${STEP_ID.source}`);
  if (RESERVED_STEP_IDS.has(step.id)) report(`${label}: id \`${step.id}\` is reserved by the engine`);
  if (synthesisId !== undefined && new RegExp(`^${escapeRegExp(synthesisId)}-[0-9]+$`).test(step.id)) {
    report(`${label}: id is reserved for replanned syntheses (\`${synthesisId}-<n>\`)`);
  }
  checkActionList(step.actions, label, report);
  if (step.type !== "task") {
    if (step.dependsOn !== undefined) report(`${label}: \`depends_on\` is only allowed on task steps`);
    if (step.writesCode !== undefined) report(`${label}: \`writes_code\` is only allowed on task steps`);
    return;
  }
  const dependsOn = step.dependsOn ?? [];
  for (const id of duplicates(dependsOn)) report(`${label}: \`depends_on\` lists \`${id}\` more than once`);
  for (const target of dependsOn) {
    const dependency = stage.steps.find((candidate) => candidate.id === target);
    if (target === step.id) report(`${label}: cannot depend on itself`);
    else if (dependency === undefined) report(`${label}: depends on unknown step \`${target}\` (only steps of the same stage)`);
    else if (dependency.type === "synthesis") report(`${label}: cannot depend on synthesis step \`${target}\``);
  }
}

function checkActionList(actions: readonly string[], label: string, report: Report): void {
  for (const action of actions) {
    if (!ACTION_ID.test(action)) report(`${label}: action id \`${action}\` must match ${ACTION_ID.source}`);
  }
  for (const action of duplicates(actions)) report(`${label}: action \`${action}\` is listed more than once`);
}

function checkCycles(stage: StageDef, report: Report): void {
  const edges = new Map<string, readonly string[]>();
  for (const step of stage.steps) edges.set(step.id, step.dependsOn ?? []);
  const state = new Map<string, "visiting" | "done">();
  const visit = (id: string, trail: string[]): string[] | undefined => {
    const seen = state.get(id);
    if (seen === "done") return undefined;
    if (seen === "visiting") return [...trail.slice(trail.indexOf(id)), id];
    state.set(id, "visiting");
    for (const next of edges.get(id) ?? []) {
      if (!edges.has(next) || next === id) continue;
      const cycle = visit(next, [...trail, id]);
      if (cycle !== undefined) return cycle;
    }
    state.set(id, "done");
    return undefined;
  };
  for (const id of edges.keys()) {
    const cycle = visit(id, []);
    if (cycle !== undefined) {
      report(`stage \`${stage.id}\`: dependency cycle ${cycle.join(" -> ")}`);
      return;
    }
  }
}

function checkInstructionPaths(index: VersionIndex, report: Report): void {
  const owners = new Map<string, string>();
  const claim = (path: string, owner: string): void => {
    const problem = relativePathProblem(path);
    if (problem !== undefined) report(`${owner}: instruction \`${path}\` ${problem}`);
    else if (!path.endsWith(".md")) report(`${owner}: instruction \`${path}\` must be a .md file`);
    else if (path === VERSION_README_FILE || path.startsWith("actions/")) {
      report(`${owner}: instruction \`${path}\` must not be README.md or under actions/`);
    }
    const previous = owners.get(path);
    if (previous !== undefined) report(`${owner}: instruction \`${path}\` is already used by ${previous}; each has its own file`);
    owners.set(path, owner);
  };
  for (const stage of index.stages) {
    claim(stage.instruction, `stage \`${stage.id}\``);
    for (const step of stage.steps) claim(step.instruction, `stage \`${stage.id}\` step \`${step.id}\``);
  }
}

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
