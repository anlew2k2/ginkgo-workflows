// Version `index.yaml` decoding: shape, types and unknown keys only (rules live in structure.ts).
import { isRecord, stringList, unknownKeys, type PlainRecord } from "./decode.ts";
import { issue, type Issue } from "./issues.ts";

export type StepType = "plan" | "task" | "synthesis";

export interface StepDef {
  readonly id: string;
  readonly type: StepType;
  readonly instruction: string;
  /** Undefined when the key is absent. */
  readonly dependsOn: readonly string[] | undefined;
  /** Undefined when the key is absent. */
  readonly writesCode: boolean | undefined;
  readonly actions: readonly string[];
}

export interface StageDef {
  readonly id: string;
  readonly instruction: string;
  readonly steps: readonly StepDef[];
}

export interface VersionIndex {
  readonly actions: readonly string[];
  readonly stages: readonly StageDef[];
}

export type IndexResult = { readonly index: VersionIndex; readonly issues: [] } | { readonly index: undefined; readonly issues: Issue[] };

const TOP_KEYS = ["actions", "stages"];
const STAGE_KEYS = ["id", "instruction", "steps"];
const STEP_KEYS = ["id", "type", "instruction", "depends_on", "writes_code", "actions"];
const STEP_TYPES: readonly StepType[] = ["plan", "task", "synthesis"];

export function decodeVersionIndex(value: unknown, file: string): IndexResult {
  const issues: Issue[] = [];
  const report = (message: string): void => {
    issues.push(issue(file, message));
  };
  if (!isRecord(value)) {
    report("must be a mapping with a `stages` list");
    return { index: undefined, issues };
  }
  for (const key of unknownKeys(value, TOP_KEYS)) report(`unknown key \`${key}\``);
  const actions = optionalStringList(value, "actions", "top level", report);
  if (!Array.isArray(value.stages) || value.stages.length === 0) {
    report("`stages` must be a non-empty list");
    return { index: undefined, issues };
  }
  const stages = value.stages.map((stage: unknown, index: number) => decodeStage(stage, `stages[${index}]`, report));
  if (issues.length > 0) return { index: undefined, issues };
  return { index: { actions, stages: stages.filter((stage) => stage !== undefined) }, issues: [] };
}

type Report = (message: string) => void;

function decodeStage(value: unknown, where: string, report: Report): StageDef | undefined {
  if (!isRecord(value)) {
    report(`${where} must be a mapping with \`id\`, \`instruction\` and \`steps\``);
    return undefined;
  }
  for (const key of unknownKeys(value, STAGE_KEYS)) report(`${where}: unknown key \`${key}\``);
  const id = requiredString(value, "id", where, report);
  const instruction = requiredString(value, "instruction", where, report);
  const label = id === undefined ? where : `stage \`${id}\``;
  if (!Array.isArray(value.steps) || value.steps.length === 0) {
    report(`${label}: \`steps\` must be a non-empty list`);
    return undefined;
  }
  const steps = value.steps.map((step: unknown, index: number) => decodeStep(step, `${label} steps[${index}]`, report));
  if (id === undefined || instruction === undefined) return undefined;
  return { id, instruction, steps: steps.filter((step) => step !== undefined) };
}

function decodeStep(value: unknown, where: string, report: Report): StepDef | undefined {
  if (!isRecord(value)) {
    report(`${where} must be a mapping with \`id\`, \`type\` and \`instruction\``);
    return undefined;
  }
  const id = requiredString(value, "id", where, report);
  const label = id === undefined ? where : `${where} (\`${id}\`)`;
  for (const key of unknownKeys(value, STEP_KEYS)) report(`${label}: unknown key \`${key}\``);
  const instruction = requiredString(value, "instruction", label, report);
  const type = STEP_TYPES.find((candidate) => candidate === value.type);
  if (type === undefined) report(`${label}: \`type\` must be one of ${STEP_TYPES.join(", ")}`);
  const dependsOn = "depends_on" in value ? optionalStringList(value, "depends_on", label, report) : undefined;
  let writesCode: boolean | undefined;
  if ("writes_code" in value) {
    if (typeof value.writes_code === "boolean") writesCode = value.writes_code;
    else report(`${label}: \`writes_code\` must be true or false`);
  }
  const actions = optionalStringList(value, "actions", label, report);
  if (id === undefined || instruction === undefined || type === undefined) return undefined;
  return { id, type, instruction, dependsOn, writesCode, actions };
}

function requiredString(record: PlainRecord, key: string, where: string, report: Report): string | undefined {
  const value = record[key];
  if (typeof value === "string" && value !== "") return value;
  report(`${where}: \`${key}\` must be a non-empty string`);
  return undefined;
}

function optionalStringList(record: PlainRecord, key: string, where: string, report: Report): string[] {
  if (!(key in record)) return [];
  const list = stringList(record[key]);
  if (list !== undefined) return list;
  report(`${where}: \`${key}\` must be a list of strings`);
  return [];
}
