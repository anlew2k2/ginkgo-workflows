// Relative paths inside a version folder: `/`-separated, no `.`/`..`/hidden segments, URL-safe characters.

const SEGMENT = /^[A-Za-z0-9][A-Za-z0-9._-]*$/;

/** Why `path` is not an acceptable relative path, or undefined when it is. */
export function relativePathProblem(path: string): string | undefined {
  if (path === "") return "is empty";
  if (path.startsWith("/")) return "must be relative to the version folder";
  if (path.includes("\\")) return "must use `/` as separator";
  for (const segment of path.split("/")) {
    if (segment === "") return "has an empty segment";
    if (segment === "." || segment === "..") return "must stay inside the version folder (no `.` or `..`)";
    if (!SEGMENT.test(segment)) return `has an invalid segment \`${segment}\` (letters, digits, \`.\`, \`_\`, \`-\`; no leading dot)`;
  }
  return undefined;
}
