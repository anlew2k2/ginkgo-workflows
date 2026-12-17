# Finalize

Turn the facts and decisions into the plan the rest of the run follows.

## Input

The brief of `define`, the result of `clarify`, the transcript.

## Output

Later stages read only this result, so it stands on its own:

- the plan, following the `work-plan` action, with its acceptance criteria and how `check` proves each;
- for a repository: base branch and commit, the work branch (the repository's convention, or `ginkgo/<run-id>/<short-slug>`), the commit convention, and delivery by one push and a pull request in `deliver`;
- the preflight: access, tools and what the user must decide or grant;
- when the run will change a repository or any shared system, or take any outward action, the user's approval of this version, asked following `ask-human` unless the transcript already holds it — the question presents the deliverable, the criteria and the exact outward actions. When the run only produces a deliverable in its own result and nothing is open, record the assumptions and close without asking.

## Boundaries

Proportionate: a small task gets a short plan. Preflight changes nothing outside your working folder.
