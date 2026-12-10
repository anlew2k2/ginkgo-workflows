// Reads a file as committed at a Git ref, for the append-only check of versions.lock.
import { execFile } from "node:child_process";
import { realpath } from "node:fs/promises";
import { promisify } from "node:util";

const run = promisify(execFile);

export type CommittedFile =
  | { readonly kind: "found"; readonly text: string }
  | { readonly kind: "no-file" }
  | { readonly kind: "no-ref" };

/** True when `root` is the top level of a Git work tree. */
export async function isGitRoot(root: string): Promise<boolean> {
  try {
    const { stdout } = await run("git", ["-C", root, "rev-parse", "--show-toplevel"]);
    return (await realpath(stdout.trim())) === (await realpath(root));
  } catch {
    return false;
  }
}

export async function committedFile(root: string, ref: string, path: string): Promise<CommittedFile> {
  if (!(await refExists(root, ref))) return { kind: "no-ref" };
  try {
    const { stdout } = await run("git", ["-C", root, "show", `${ref}:${path}`], { maxBuffer: 16 * 1024 * 1024 });
    return { kind: "found", text: stdout };
  } catch {
    return { kind: "no-file" };
  }
}

async function refExists(root: string, ref: string): Promise<boolean> {
  if (ref === "" || ref.startsWith("-")) return false;
  try {
    await run("git", ["-C", root, "rev-parse", "--verify", "--quiet", `${ref}^{commit}`]);
    return true;
  } catch {
    return false;
  }
}
