// YAML boundary: parse text into plain data, reporting syntax errors and duplicate keys as issues.
import { parseDocument } from "yaml";
import { issue, type Issue } from "./issues.ts";

export type YamlResult = { readonly ok: true; readonly value: unknown } | { readonly ok: false; readonly issues: Issue[] };

export function parseYaml(text: string, file: string): YamlResult {
  const document = parseDocument(text, { uniqueKeys: true, prettyErrors: false });
  const problems = [...document.errors, ...document.warnings];
  if (problems.length > 0) {
    return { ok: false, issues: problems.map((problem) => issue(file, `invalid YAML: ${firstLine(problem.message)}`)) };
  }
  return { ok: true, value: document.toJS({ maxAliasCount: 0 }) };
}

function firstLine(message: string): string {
  return message.split("\n")[0] ?? message;
}
