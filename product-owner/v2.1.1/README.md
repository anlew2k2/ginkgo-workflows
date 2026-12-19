# Product owner

Turns a product request into a PRD a team can build and accept from: a light first look that checks the need, the size and the authority, research of the real product with the user's product decisions settled, the PRD written and reviewed independently, verified against the product it describes, and handed over as a pull request or in the result.

v2.1.1 makes every `S1` finding name which `S1` case of the review protocol it is, and classes a finding that fits none as `S2`. In the review evaluation a re-review sometimes blocked on a detail the fix had added that no `S1` case covers, costing a fix round; with the case named it passed, and a real `S1` the fix introduced was still blocked.

v2.1.0 adopts the review protocol shared by every role (`review-protocol`), because three of ten failed runs were review loops that never converged: findings keep one id for life in a ledger every review result carries; one severity test — would the reader build, decide or ship the wrong thing — sets `S1` (blocks), `S2` (should fix) or `S3` (follow-up), and the lenses only say where to look; later rounds review only open findings, the fix and its regressions; the fixer may dispute a finding with evidence; at most two fix rounds per stage, fewer on no progress, after which the user decides on the residual `S1` findings instead of the run failing; the acceptance review continues the PRD review's ledger instead of re-applying its lenses; `ask-human` never asks again what the transcript or `upstream.md` settles. v2.0.1 had calibrated severity to the reader's outcome after a run failed after three fix rounds on edge-case findings in a 90-criterion PRD.

v2.0.0 replaces v1.0.1 (intake, discover, define, deliver) with the common lifecycle of the Ginkgo workflows — define, plan, do, check, deliver, two steps each — and adds what v1.0.1 lacked: an independent PRD review and an acceptance gate in sessions of their own, verification of every claim and criterion against the real product, a check of the decisions and facts the task hands in (`upstream-decisions`), delivery into a repository when the task grants it, and the PRD kept as a file rather than pasted through every result. Effort follows the request: a small change gets a page; the review and the acceptance gate always run. It needs a server with API 3.2 or later.

## Stages

1. `define` — `understand`: the outcome, the users, the need, a rough size and the authority, without digging in. `scope`: one PRD, or a suggested split for the user to decide; not needed or blocked ends the run.
2. `plan` — `clarify`: reads the product in depth (code, contracts, data, screens), verifies the task's claims, and settles the product decisions with the user by grilling. `finalize`: the decisions, the PRD's outline and its acceptance criteria, and the delivery; it asks for approval only when an assumption changes scope, a rule or a permission, or the delivery needs authority the task did not grant.
3. `do` — `write`: the PRD (`prd`). `review`, in a session of its own: intent fit, testability and consistency, feasibility against the real product; an `S1` finding opens a fix round, at most two, then the user decides.
4. `check` — `verify`: every claim about the product and every criterion checked against reality. `accept`, in a session of its own: can a team build and accept from it, continuing the review's ledger; at most two fix rounds, then the user decides.
5. `deliver` — `handover`: a pull request into the planned base, or the full PRD in the result, with a short report.

## Asking the user

`define` asks only what blocks the run and to decide a suggested split. `plan` asks the product decisions in grilling rounds, and approval of the plan only when something is open that the user must sign. After `plan` nothing is asked again unless the scope must change or a review cannot close its `S1` findings within two fix rounds.

## Delivery

Into a repository on a work branch with one push and a pull request, when the task grants it; otherwise the full PRD is in the final result. The user merges.

## Actions

Contracts of this workflow: `ask-human`, `evidence`, `upstream-decisions` (verify and challenge what the task hands in), `delivery`, `scope-criteria` (sizes and the Split block), `prd` (the PRD's shape), `tools`, and `review-protocol` (shared by every role: finding ids and the ledger, severities, rounds and escalation) with the lenses `review-intent`, `review-testability` and `review-feasibility`.

Fixed skills (`skill-*`), each opening with its scope: `skill-grilling`, `skill-domain-modeling`, and the tools `skill-github`, `skill-atlassian`, `skill-postgres`, `skill-hurl`, `skill-browser`.
