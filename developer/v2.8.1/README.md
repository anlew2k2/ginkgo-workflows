# Developer

Takes a software task (feature, bugfix, refactor, chore, docs or investigation) through five stages of two steps each: a light first look that checks the authority to do it and suggests a breakdown when it is too big, a grilling that settles every decision and a final plan the user approves, a test-first build with an independent code review, a real run and a release review, and a pull request the user merges.

v2.8.0 kept the five stages of v2.7.0 and merged their steps: each stage is one task step and one synthesis step (`deliver`: one synthesis), and the repository is read in depth once, in `plan`. v2.8.1 runs the whole run in one agent session (API 3.2), so no step reads again what an earlier step learned and an answer to a question goes on where the question was asked; only the code review and the release review run in sessions of their own, so that they judge the work independently. Each step states its input and the output it must deliver; how to get there is the agent's decision. Test-first development, grilling and the Go, Node.js and React coding conventions are fixed skills, versioned with the workflow, so every provider applies the same practice. It is a pilot until it is measured against v2.8.0 and v2.7.0: run it from a registry whose `developer.current` is `v2.8.1`, leaving the published registry unchanged, on a server with API 3.2 or later, with one worker that keeps the run folder and the session for the whole run: commits stay in the run's clone until `deliver` pushes them, so a run moved to another worker cannot deliver and fails safely.

## Stages

1. `define` — `understand`: what is asked, whether it is doable and needed, its rough size, and the authority to do exactly that, without digging into the code. `breakdown`: sizes it by the breakdown criteria; an L or XL task gets a suggested breakdown for the user to decide; otherwise a clarified brief goes to `plan`. Not needed, an approved breakdown, or a rule or authority block ends the run here.
2. `plan` — `clarify`: reads the code in depth and grills the user until the decision tree is settled. `finalize`: the specification, the slices and how each criterion is proven, the Git plan with the pull request target, the preflight, and the user's approval. An investigation ends here with its findings report.
3. `do` — `implement`: every slice test-first, one commit per slice, then the repository's verification. `review`, in a session of its own: one independent review through four lenses (correctness and stability, tests, maintainability, conventions); `blocking` findings open up to three fix rounds.
4. `check` — `test`: the full verification and each acceptance criterion exercised for real. `release`, in a session of its own: ready to release or not, against the specification in substance, the rules, the contracts, the authority and the release risk; up to three fix rounds.
5. `deliver` — `handover`: pushes the work branch once, opens a pull request into the base branch, and writes the report the user reviews before merging.

## Asking the user

`define` asks only when the run cannot go on without the user and to decide a suggested breakdown. `plan` asks in grilling rounds and always for the approval of the final plan. After the approval nothing is asked again, unless the approved scope must change.

## Git

Ginkgo does no Git. The steps clone the repository inside the run's working folder, work on the branch the plan names, commit per slice and per fix round following the repository's conventions, and deliver by pushing that branch and opening a pull request. The user reviews and merges.

## Actions

Contracts of this workflow:

- `ask-human` — how to put decisions to the user; "yes all" accepts every recommendation.
- `breakdown-criteria` — sizes S, M, L and XL, the split rules, the hand-off of each child, and the Split block.
- `specify` — what the specification must hold.
- `work-item` — the boundaries of building one piece of the approved plan.
- `review-protocol` with the lenses `review-correctness`, `review-tests`, `review-maintainability` — how to review, severities, and what each lens judges.
- `evidence` — what counts as evidence.

Fixed skills (`skill-*`), each opening with its scope and source:

- `skill-grilling` — walking the design tree with the user.
- `skill-tdd` — test-first development, red first for bugs.
- `skill-go-convention`, `skill-go-structure`, `skill-node-convention`, `skill-node-structure`, `skill-react-convention`, `skill-react-structure` — the coding conventions, applied to the stacks a change touches.
