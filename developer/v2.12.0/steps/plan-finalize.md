# Finalize

Turn the settled decisions into the specification and plan the user approves; this approval is the user's only gate before code is written, and in a run without HIGH decisions at the gate it is the only sitting.

## Input

The brief of `define`, the decision tree of `clarify`, the transcript, and the repository.

## Output

The plan, written in full to a file in the run's working folder before the approval is asked, so later stages and a retried attempt read it there:

- the specification, following the `specify` action, with the modules and interfaces in the vocabulary of `skill-codebase-design` and the test seams it agrees;
- slices in the order `do` builds them, each with the acceptance criteria it serves and how it is validated, every criterion served by a slice;
- for each acceptance criterion, how `check` will prove it, including the real run;
- the Git plan: base branch and commit — when a dependency's pull request is not merged yet, either its head as the base (a stacked branch whose pull request says it merges after the dependency's) or waiting for that merge, chosen with the reason; the work branch (the repository's naming convention, or `ginkgo/<run-id>/<short-slug>`), the commit convention, and delivery by one push and a pull request into the base branch in `deliver`;
- every outward or irreversible action and the step that performs it — the approval authorizes exactly these;
- the risks with their treatment;
- the preflight: that the plan can run (access, whether a pull request can be opened, toolchain, services the checks need), with access problems diagnosed (`owner-defaults`).

The user's approval of this version of the plan, asked following `ask-human` and `skill-decision-grilling` unless the transcript already holds it, as an **approval digest** of about one page: the goal; the acceptance criteria; the decisions settled and by whom (the user, the task, or the owner defaults); the assumptions, one line each with its reason, which the user may veto by naming them; any HIGH decision still open, asked as the decision gate asks; the outward actions it authorizes; and any blocking preflight gap. The digest names the plan by its title, not by a path, and the plan decides nothing the digest does not show, because the user approves only what they were shown: a choice that matters is in the digest as a decision or an assumption. Approval texts of six to sixteen thousand characters were the measured cost of presenting the whole plan in the question. A material change after the approval needs a new one.

The stage closes as passed once the transcript approves this version and no blocking preflight gap is open. The result restates the approved goal, criteria, slices, Git plan and outward actions, and lists the plan file, so later stages hold it together with the approval.

Two other endings: an **investigation** writes its findings report with evidence, asks nothing, and finishes the run; work that `clarify` found to need more than one repository is written for the user with that limit and the note that the client splits it with the server's breakdown guide, and the run finishes.

## Boundaries

- Proportionate: a small, low-risk change gets a short plan.
- Preflight changes nothing outside your working folder: push only with `--dry-run`, write nothing to `origin`. It checks that the plan can run (access, toolchain, services); `check` runs the full baseline of the repository's verification, so a full suite on the base commit is not needed here — in past runs every finalize ran it again and check repeated it.
- Nothing narrows, exempts or reinterprets a repository rule without its owner's confirmation in the transcript.
