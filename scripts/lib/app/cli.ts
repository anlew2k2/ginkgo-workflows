// Shared helpers for the command-line entry points.
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

/** Repository root: `--root <dir>` when given, otherwise the folder above scripts/. */
export function repoRoot(args: readonly string[]): string {
  const value = flagValue(args, "--root");
  return value === undefined ? resolve(dirname(fileURLToPath(import.meta.url)), "../../..") : resolve(value);
}

export function flagValue(args: readonly string[], flag: string): string | undefined {
  const index = args.indexOf(flag);
  if (index === -1) return undefined;
  const value = args[index + 1];
  if (value === undefined || value.startsWith("--")) throw new Error(`${flag} needs a value`);
  return value;
}

/** Positional arguments, skipping `--flag value` pairs. */
export function positionals(args: readonly string[], flagsWithValues: readonly string[]): string[] {
  const result: string[] = [];
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i] ?? "";
    if (flagsWithValues.includes(arg)) i += 1;
    else if (!arg.startsWith("--")) result.push(arg);
  }
  return result;
}

export function fail(message: string): never {
  console.error(message);
  process.exit(1);
}
