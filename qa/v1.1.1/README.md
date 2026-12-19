# QA

Takes a quality-assurance task — a test strategy, new or regression tests, exploratory testing, or the verification of a change another run produced — through the common lifecycle: a light first look that checks the target and the authority, a risk analysis and test strategy the user approves, tests proven able to fail with an independent QA review, a real run of the suite with mutation checks and defects reproduced again, and a pull request with the tests plus the defect reports.

v1.1.1 makes every `S1` finding name which `S1` case of the review protocol it is, and classes a finding that fits none as `S2`. In the review evaluation a re-review sometimes blocked on a detail the fix had added that no `S1` case covers, costing a fix round; with the case named it passed, and a real `S1` the fix introduced was still blocked.

QA reports defects; it does not fix product code, so every defect reaches its owner with a minimal reproduction and evidence. Every new test must be seen red (against the pre-fix code or a seeded fault) before it counts, because a false pass reports safety that is not there. Effort follows the size and risk of the target; the independent review and the release gate always run. It needs a server with API 3.2 or later.

v1.1.0 adopts the review protocol shared by every role (`review-protocol`), because three of ten failed runs were review loops that never converged: findings keep one id for life in a ledger every review result carries; one severity test — would the reader build, decide or ship the wrong thing — sets `S1` (blocks), `S2` (should fix) or `S3` (follow-up), and the lenses only say where to look; later rounds review only open findings, the fix and its regressions; the fixer may dispute a finding with evidence; at most two fix rounds per stage, fewer on no progress, after which the user decides on the residual `S1` findings instead of the run failing; the release review continues the QA review's ledger instead of re-applying its lenses; `ask-human` never asks again what the transcript or `upstream.md` settles. A broken rule of a coding-convention skill no longer blocks by itself: the protocol sets its severity.

## Stages

1. `define` — `understand`: what is under test and why, whether it is still needed, its rough size, and the authority (push, pull request, filing defects, environments). `scope`: sizes it; an L or XL task gets a suggested breakdown; not needed or blocked ends the run.
2. `plan` — `clarify`: reads the target, its tests and history in depth, runs the existing suite on the base, ranks the risks, verifies the claims the task already made, and settles decisions with the user. `finalize`: the test strategy (risks, coverage map, charters, acceptance criteria), the slices, the Git plan and every outward action, approved by the user when the run will change a repository or file defects.
3. `do` — `implement`: the tests with red/green evidence each, the exploratory charters with real tools, the defect reports. `review`, in a session of its own: test validity (false passes, flakiness), risk coverage, maintainability; an `S1` finding opens a fix round, at most two, then the user decides.
4. `check` — `verify`: the full suite on head and base, mutation sanity on the riskiest tests, every defect reproduced again from its report. `release`, in a session of its own: ready to hand over or not, continuing the review's ledger; at most two fix rounds, then the user decides.
5. `deliver` — `handover`: pushes the work branch once, opens a pull request, files the authorized defects, and writes the report.

## Asking the user

`define` asks only when the run cannot go on without the user and to decide a suggested breakdown. `plan` asks in grilling rounds and for the approval of the plan when the run will change a repository or file defects. After the approval nothing is asked again, unless the approved scope must change or a review cannot close its `S1` findings within two fix rounds.

## Delivery

Test changes go on a work branch, pushed once, with a pull request into the base branch; the user merges. Defects are filed only where the approved plan says; otherwise their full reports are in the final result.

## Actions

Contracts of this workflow:

- `upstream-decisions` — claims and decisions the task already made are verified, challenged when wrong.
- `ask-human`, `breakdown-criteria`, `evidence`, `work-item`, `tools` — as in the developer workflow.
- `test-strategy` — the shape of the risk-based strategy and its acceptance criteria.
- `defect-report` — the shape and severities of a defect report.
- `review-protocol`, shared by every role (finding ids and the ledger, severities, rounds and escalation), with the lenses `review-test-validity`, `review-risk-coverage`, `review-maintainability`.

Fixed skills (`skill-*`), each opening with its scope: `skill-grilling`, `skill-tdd`, `skill-diagnosing-bugs`; the tools `skill-hurl`, `skill-browser`, `skill-postgres`, `skill-redis`, `skill-github`, `skill-gopls`, `skill-atlassian`; the coding conventions for Go, Node.js and React, applied to the stacks the tests are written in.
