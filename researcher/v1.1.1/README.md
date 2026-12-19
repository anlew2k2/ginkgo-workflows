# Researcher

Answers a research question well enough to act on — feasibility, options, trade-offs, evidence — through a light first look that checks the question, its size and the authority, a framing settled with the user, an investigation with experiments when reading is not enough, an independent review of the report, a re-verification of the claims the answer rests on, and a handover leading with the answer.

v1.1.1 makes every `S1` finding name which `S1` case of the review protocol it is, and classes a finding that fits none as `S2`. In the review evaluation a re-review sometimes blocked on a detail the fix had added that no `S1` case covers, costing a fix round; with the case named it passed, and a real `S1` the fix introduced was still blocked.

v1.1.0 adopts the review protocol shared by every role (`review-protocol`), because three of ten failed runs were review loops that never converged: findings keep one id for life in a ledger every review result carries; one severity test — would the reader build, decide or ship the wrong thing — sets `S1` (blocks), `S2` (should fix) or `S3` (follow-up), and the lenses only say where to look; later rounds review only open findings, the fix and its regressions; the fixer may dispute a finding with evidence; at most two fix rounds per stage, fewer on no progress, after which the user decides on the residual `S1` findings instead of the run failing; the acceptance review continues the research review's ledger instead of re-applying its lenses; `ask-human` never asks again what the transcript or `upstream.md` settles.

v1.0.0 follows the common lifecycle of the Ginkgo workflows — define, plan, do, check, deliver, two steps each — with the review and the acceptance gate in sessions of their own. It checks the decisions and facts the task hands in instead of confirming them (`upstream-decisions`), keeps throwaway experiments in the run folder, and asks for approval of the plan only when the framing rests on an open assumption or an experiment needs authority. Effort follows the question: an S question gets a short answer; the review and the acceptance gate always run. It needs a server with API 3.2 or later.

## Stages

1. `define` — `understand`: the question, the decision it serves, whether it is already answered, a rough size and the authority. `scope`: one run, or a suggested split; already answered, not needed or blocked ends the run.
2. `plan` — `clarify`: the questions, criteria and options, the task's claims checked, the framing settled with the user. `finalize`: the method per question, the report's acceptance criteria, the delivery; approval only when something is open for the user to sign.
3. `do` — `investigate`: sources, code and experiments, and the report (`research-report`). `review`, in a session of its own: claims against evidence, reasoning and missing options; an `S1` finding opens a fix round, at most two, then the user decides.
4. `check` — `verify`: the load-bearing claims re-checked at their sources and the experiments run again. `accept`, in a session of its own: ready to act on, continuing the review's ledger; at most two fix rounds, then the user decides.
5. `deliver` — `handover`: the report in a pull request or in the result, answer first.

## Asking the user

`define` asks only what blocks the run and to decide a suggested split. `plan` asks what changes the framing, and approval only when needed. After `plan` nothing is asked again unless the scope must change or a review cannot close its `S1` findings within two fix rounds.

## Delivery

Into a repository on a work branch with one push and a pull request, when the task grants it; otherwise the full report is in the final result. Experiment code stays in the run folder unless the plan delivers it.

## Actions

Contracts of this workflow: `ask-human`, `evidence`, `upstream-decisions`, `delivery`, `scope-criteria` (sizes and the Split block), `research-report` (the report's shape), `experiments`, `tools`, and `review-protocol` (shared by every role: finding ids and the ledger, severities, rounds and escalation) with the lenses `review-evidence` and `review-reasoning`.

Fixed skills (`skill-*`), each opening with its scope: `skill-grilling`, `skill-domain-modeling`, and the tools `skill-github`, `skill-atlassian`, `skill-postgres`, `skill-redis`, `skill-hurl`, `skill-gopls`, `skill-browser`.
