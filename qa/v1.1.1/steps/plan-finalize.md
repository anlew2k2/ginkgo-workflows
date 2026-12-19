# Finalize

Turn the risks and decisions into the test strategy and plan the user approves; this approval is the user's only gate before tests are written.

## Input

The brief of `define`, the result of `clarify`, the transcript, and the repository.

## Output

Later stages read only this result, so it stands on its own:

- the strategy, following the `test-strategy` action, with its acceptance criteria;
- the slices of test work in the order `do` builds them, each with the criteria it serves;
- for each criterion, how `check` will prove it;
- the Git plan: base branch and commit, the branch or pull request under test, the work branch (the repository's convention, or `ginkgo/<run-id>/<short-slug>`), the commit convention, delivery by one push and a pull request in `deliver`;
- every outward action and the step that performs it (the push, the pull request, each defect filing and where) — the approval authorizes exactly these;
- the preflight: access, toolchain, services the tests need, and what the user must decide or grant;
- the user's approval of this version, asked following `ask-human` unless the transcript already holds it; the question presents the top risks, the coverage map, the charters and the exact outward actions. When the run will change no repository and file nothing (a strategy or an exploratory report only) and no decision is open, record the assumptions and close without asking. The stage closes as passed once the plan is approved or needs no approval.

## Boundaries

Proportionate: a small target gets a short plan. Preflight changes nothing outside your working folder: push only with `--dry-run`. Nothing narrows, exempts or reinterprets a repository rule without its owner's confirmation in the transcript.
