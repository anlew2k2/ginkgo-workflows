# Finalize

Turn the settled decisions into the specification and plan the user approves; this approval is the user's only gate before code is written.

## Input

The brief of `define`, the decision tree of `clarify`, the transcript, and the repository.

## Output

Later stages read only this result, so it stands on its own:

- the specification, following the `specify` action, with the modules and interfaces in the vocabulary of `skill-codebase-design` and the test seams it agrees;
- slices in the order `do` builds them, each with the acceptance criteria it serves and how it is validated, every criterion served by a slice;
- for each acceptance criterion, how `check` will prove it, including the real run;
- the Git plan: base branch and commit — when a dependency's pull request is not merged yet, either its head as the base (a stacked branch whose pull request says it merges after the dependency's) or waiting for that merge, chosen with the reason; the work branch (the repository's naming convention, or `ginkgo/<run-id>/<short-slug>`), the commit convention, and delivery by one push and a pull request into the base branch in `deliver`;
- every outward or irreversible action and the step that performs it — the approval authorizes exactly these;
- the risks with their treatment;
- the preflight: that the plan can run (access, whether a pull request can be opened, toolchain, services the checks need), and what the user must decide or grant;
- the user's approval of this version of the plan, asked following the `ask-human` action unless the transcript already holds it. The question itself presents the specification, the slices, the test seams with what each catches and misses, the glossary terms and ADRs the change adds, how each criterion is proven, the preflight results and the exact outward actions, because the user approves only what they were shown; a material change after the approval needs a new one. The stage closes as passed once the transcript approves this version and no blocking preflight gap is open, with the approved plan written in full.

Two other endings: an **investigation** writes its findings report with evidence, asks nothing, and finishes the run; when work grew beyond the accepted scope and the user chose to split it in `clarify`, or it needs more than one repository and the user declined the split, the suggested breakdown or that limit is written for the user, and the run finishes.

## Boundaries

- Proportionate: a small, low-risk change gets a short plan.
- Preflight changes nothing outside your working folder: push only with `--dry-run`, write nothing to `origin`. It checks that the plan can run (access, toolchain, services); `check` runs the full baseline of the repository's verification, so a full suite on the base commit is not needed here — in past runs every finalize ran it again and check repeated it.
- Nothing narrows, exempts or reinterprets a repository rule without its owner's confirmation in the transcript.
