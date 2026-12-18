# Finalize

Turn the current state and the decisions into the change plan the user approves; this approval is the user's only gate before the change is built and before anything outside this machine is touched.

## Input

The brief of `define`, the result of `clarify`, the transcript, and the repository.

## Output

Later stages read only this result, so it stands on its own:

- the change plan, following the `change-plan` action, with its acceptance criteria;
- the slices in the order `do` builds them, each with the criteria it serves;
- for each criterion, how `check` will prove it and in which environment;
- the Git plan: base branch and commit, the work branch (the repository's convention, or `ginkgo/<run-id>/<short-slug>`), the commit convention, delivery by one push and a pull request in `deliver` — and, when a CI run on the branch is part of the validation, the earlier push it needs;
- every outward action and the step that performs it — each push, pipeline run, apply or deploy with its environment — the approval authorizes exactly these;
- the preflight: access and credentials per environment, toolchain, quotas, and what the user must decide or grant;
- the user's approval of this version, asked following `ask-human` unless the transcript already holds it; the question presents the target state, the environments, the blast radius, the rollback and the exact outward actions. The stage closes as passed once the transcript approves this version and no blocking preflight gap is open.

## Boundaries

Proportionate: a small, low-risk change gets a short plan. Preflight changes nothing: push only with `--dry-run`, plan and diff only. Nothing narrows, exempts or reinterprets a repository rule without its owner's confirmation in the transcript.
