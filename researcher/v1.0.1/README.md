# Researcher

Answers a research question well enough to act on — feasibility, options, trade-offs, evidence — through a light first look that checks the question, its size and the authority, a framing settled with the user, an investigation with experiments when reading is not enough, an independent review of the report, a re-verification of the claims the answer rests on, and a handover leading with the answer.

Since this patch version, review severity follows the reader's outcome: a detail the next role settles in its own run is non-blocking, findings in text a fix added block only when they reverse a decision or break a criterion, and fixes make the smallest change (a product-owner run had failed after three fix rounds on edge-case findings in a 90-criterion PRD).

v1.0.0 follows the common lifecycle of the Ginkgo workflows — define, plan, do, check, deliver, two steps each — with the review and the acceptance gate in sessions of their own. It checks the decisions and facts the task hands in instead of confirming them (`upstream-decisions`), keeps throwaway experiments in the run folder, and asks for approval of the plan only when the framing rests on an open assumption or an experiment needs authority. Effort follows the question: an S question gets a short answer; the review and the acceptance gate always run. It needs a server with API 3.2 or later.

## Stages

1. `define` — `understand`: the question, the decision it serves, whether it is already answered, a rough size and the authority. `scope`: one run, or a suggested split; already answered, not needed or blocked ends the run.
2. `plan` — `clarify`: the questions, criteria and options, the task's claims checked, the framing settled with the user. `finalize`: the method per question, the report's acceptance criteria, the delivery; approval only when something is open for the user to sign.
3. `do` — `investigate`: sources, code and experiments, and the report (`research-report`). `review`, in a session of its own: claims against evidence, reasoning and missing options; up to three fix rounds.
4. `check` — `verify`: the load-bearing claims re-checked at their sources and the experiments run again. `accept`, in a session of its own: ready to act on; up to two fix rounds.
5. `deliver` — `handover`: the report in a pull request or in the result, answer first.

## Asking the user

`define` asks only what blocks the run and to decide a suggested split. `plan` asks what changes the framing, and approval only when needed. After `plan` nothing is asked again unless the scope must change.

## Delivery

Into a repository on a work branch with one push and a pull request, when the task grants it; otherwise the full report is in the final result. Experiment code stays in the run folder unless the plan delivers it.

## Actions

Contracts of this workflow: `ask-human`, `evidence`, `upstream-decisions`, `delivery`, `scope-criteria` (sizes and the Split block), `research-report` (the report's shape), `experiments`, `tools`, and `review-protocol` with the lenses `review-evidence` and `review-reasoning`.

Fixed skills (`skill-*`), each opening with its scope: `skill-grilling`, `skill-domain-modeling`, and the tools `skill-github`, `skill-atlassian`, `skill-postgres`, `skill-redis`, `skill-hurl`, `skill-gopls`, `skill-browser`.
