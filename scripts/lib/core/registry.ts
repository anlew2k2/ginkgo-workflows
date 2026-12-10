// Root `index.yaml`: `workflows: [{slug, current}]` (spec workflows.md §Registry).
import { duplicates, isRecord, unknownKeys } from "./decode.ts";
import { issue, type Issue } from "./issues.ts";
import { REGISTRY_FILE, RESERVED_TOP_LEVEL_DIRS, SLUG, VERSION } from "./patterns.ts";

export interface RegistryEntry {
  readonly slug: string;
  readonly current: string;
}

export interface RegistryResult {
  readonly entries: RegistryEntry[];
  readonly issues: Issue[];
}

export function decodeRegistry(value: unknown): RegistryResult {
  const issues: Issue[] = [];
  const report = (message: string): void => {
    issues.push(issue(REGISTRY_FILE, message));
  };
  if (!isRecord(value)) {
    report("must be a mapping with a `workflows` list");
    return { entries: [], issues };
  }
  for (const key of unknownKeys(value, ["workflows"])) report(`unknown key \`${key}\``);
  if (!Array.isArray(value.workflows)) {
    report("`workflows` must be a list");
    return { entries: [], issues };
  }
  const entries: RegistryEntry[] = [];
  value.workflows.forEach((item: unknown, index: number) => {
    const where = `workflows[${index}]`;
    if (!isRecord(item)) {
      report(`${where} must be a mapping with \`slug\` and \`current\``);
      return;
    }
    for (const key of unknownKeys(item, ["slug", "current"])) report(`${where}: unknown key \`${key}\``);
    const { slug, current } = item;
    if (typeof slug !== "string" || !SLUG.test(slug)) {
      report(`${where}: \`slug\` must match ${SLUG.source}`);
      return;
    }
    if (RESERVED_TOP_LEVEL_DIRS.has(slug)) report(`${where}: slug \`${slug}\` is reserved for tooling`);
    if (typeof current !== "string" || !VERSION.test(current)) {
      report(`${where}: \`current\` must be a version like v1.0.0`);
      return;
    }
    entries.push({ slug, current });
  });
  for (const slug of duplicates(entries.map((entry) => entry.slug))) report(`slug \`${slug}\` is listed more than once`);
  return { entries, issues };
}
