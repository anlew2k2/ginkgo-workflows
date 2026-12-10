// A rule violation found by `check`, reported against a repository-relative file path.

export interface Issue {
  readonly file: string;
  readonly message: string;
}

export function issue(file: string, message: string): Issue {
  return { file, message };
}

export function formatIssue(found: Issue): string {
  return `${found.file}: ${found.message}`;
}

export function sortIssues(issues: readonly Issue[]): Issue[] {
  return issues.toSorted((a, b) => (a.file === b.file ? 0 : a.file < b.file ? -1 : 1));
}
