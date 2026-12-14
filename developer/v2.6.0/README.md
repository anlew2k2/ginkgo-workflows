# Developer

Takes a software task (feature, bugfix, refactor, chore, docs or investigation) through five fixed stages: the user settles every decision first and confirms a complete specification and plan, then the change is built test-first, code-reviewed for correctness, stability and maintainability, checked against the specification, the repository's rules and a real run, and delivered as a Git branch.

It follows the stage and step format of `universal` and draws its engineering practice from Matt Pocock's skills: grilling, to-spec, to-tickets, codebase-design, tdd, diagnosing-bugs and code-review. v2.6.0 adds a quantitative top-down S/M/L/XL rubric with one-level splits (XL into L, L into M/S) and a checked split proposal, read-only reviews, data races and lost updates as blocking findings, repository rules that only their owners can relax with mechanical checks left to the repository's own commands, narrower cheap fixes, reuse of matching test evidence in the specification review, no branch-name questions, and the report merged into the deliver close.

## Stages

1. `define` — understand the task and the repository before asking; grill the user on every decision that changes the result; write the specification (problem, solution, user stories, implementation and testing decisions, out of scope, acceptance criteria).
2. `plan` — choose the design with the user (deep modules, test seams, anti-patterns); split it into vertical slices with a Git plan; check the toolchain, access and baseline; the user confirms the complete plan.
3. `do` — build each slice test-first in the run's clone of the repository, commit per slice, then three independent code reviews (correctness and stability, maintainability, tests) and up to three fix rounds.
4. `check` — check the change against the specification and the rules, run the repository's verification and exercise the behaviour for real; up to five fix rounds.
5. `deliver` — push the work branch once, in `handover`, then write the report the user reviews.

Every step runs, in order; a step that does not apply returns NO_OP with its reason. Everything runs one step at a time.

## Asking the user

The user is asked only before the plan is confirmed: in `clarify`, in `approach`, and at the confirmation in `plan.close`, which always happens. After the confirmation nothing is asked again, unless the confirmed scope must change. A problem that cannot be solved within the confirmed scope ends the run as failed, with a report.

## Git

Ginkgo does no Git. The steps clone the repository (or add a worktree) inside the run's working folder, work on the branch the plan names, commit per slice following the repository's conventions, and deliver by pushing that branch. There is no pull request: the user reviews and merges the branch.

## Output

Steps hand each other paths, not content: commits and files in the run's working folder, with paths and checksums in the results.

## Actions

- `ask-human` — grilling: the open decisions of the design tree, numbered, each with options and a recommendation; "yes all" accepts every recommendation.
- `evidence` — what counts as evidence.
- `work-item` — how to carry out one piece of the confirmed plan in the run's clone.
- `slice-tdd` — vertical test-driven development; red first for bugs.
- `review-protocol` — how independent reviewers review and grade findings.
- `review-correctness`, `review-maintainability`, `review-tests` — the criteria of the three code reviews.
