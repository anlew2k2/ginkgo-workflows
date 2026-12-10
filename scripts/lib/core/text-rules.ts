// Content rules for published text: emptiness, README description, placeholders, secret patterns.

/** Decodes strict UTF-8, or undefined when the bytes are not valid UTF-8. */
export function decodeUtf8(bytes: Uint8Array): string | undefined {
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  } catch {
    return undefined;
  }
}

export function isBlank(text: string): boolean {
  return text.trim() === "";
}

/**
 * First paragraph of a README (server protocol.md §1): skip leading blank and heading lines,
 * then join lines up to the next blank line with single spaces.
 */
export function readmeDescription(text: string): string {
  const lines = text.split(/\r?\n/);
  let start = 0;
  while (start < lines.length && isSkippable(lines[start] ?? "")) start += 1;
  const paragraph: string[] = [];
  for (let i = start; i < lines.length; i += 1) {
    const line = (lines[i] ?? "").trim();
    if (line === "") break;
    paragraph.push(line);
  }
  return paragraph.join(" ");
}

function isSkippable(line: string): boolean {
  const trimmed = line.trim();
  return trimmed === "" || trimmed.startsWith("#");
}

/** 1-based numbers of lines containing a `{{` placeholder opener. */
export function placeholderLines(text: string): number[] {
  return lineNumbersMatching(text, (line) => line.includes("{{"));
}

interface SecretPattern {
  readonly kind: string;
  readonly pattern: RegExp;
}

const SECRET_PATTERNS: readonly SecretPattern[] = [
  { kind: "private key", pattern: /-----BEGIN (?:[A-Z0-9]+ )*PRIVATE KEY(?: BLOCK)?-----/ },
  { kind: "AWS access key id", pattern: /\b(?:AKIA|ASIA)[0-9A-Z]{16}\b/ },
  { kind: "GitHub token", pattern: /\b(?:gh[pousr]_[A-Za-z0-9]{36,}|github_pat_[A-Za-z0-9_]{22,})\b/ },
  { kind: "GitLab token", pattern: /\bglpat-[A-Za-z0-9_-]{20,}\b/ },
  { kind: "Slack token", pattern: /\bxox[abeoprs]-[A-Za-z0-9-]{10,}/ },
  { kind: "Slack webhook", pattern: /hooks\.slack\.com\/services\/[A-Za-z0-9/]{20,}/ },
  { kind: "Anthropic or OpenAI API key", pattern: /\bsk-(?:ant-|proj-)?[A-Za-z0-9_-]{20,}/ },
  { kind: "Google API key", pattern: /\bAIza[0-9A-Za-z_-]{35}\b/ },
  { kind: "Stripe live key", pattern: /\b[rs]k_live_[0-9A-Za-z]{20,}/ },
  { kind: "npm token", pattern: /\bnpm_[A-Za-z0-9]{36}\b/ },
  { kind: "JSON web token", pattern: /\beyJ[A-Za-z0-9_-]{10,}\.eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}/ },
  { kind: "credentials in URL", pattern: /\b[a-z][a-z0-9+.-]*:\/\/[^\s/:@]+:[^\s/@]+@[^\s/]+/i },
  {
    kind: "assigned secret",
    pattern: /\b(?:password|passwd|secret|api[_-]?key|access[_-]?token|auth[_-]?token|client[_-]?secret)\s*[:=]\s*["']?[A-Za-z0-9+/_-]{16,}/i,
  },
];

export interface SecretFinding {
  readonly line: number;
  readonly kind: string;
}

/** Lines that look like they contain a secret. The matched text is never returned, so it is never logged. */
export function secretFindings(text: string): SecretFinding[] {
  const findings: SecretFinding[] = [];
  text.split("\n").forEach((line, index) => {
    for (const { kind, pattern } of SECRET_PATTERNS) {
      if (pattern.test(line)) findings.push({ line: index + 1, kind });
    }
  });
  return findings;
}

function lineNumbersMatching(text: string, predicate: (line: string) => boolean): number[] {
  const numbers: number[] = [];
  text.split("\n").forEach((line, index) => {
    if (predicate(line)) numbers.push(index + 1);
  });
  return numbers;
}
