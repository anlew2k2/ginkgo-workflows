# DevOps

Takes an infrastructure, CI/CD, deployment, reliability or observability task through the common lifecycle: a light first look that checks the environments and the authority, a read-only discovery of the current state and a change plan with blast radius and rollback that the user approves, the change built as code and validated locally with an independent review, a real verification in a non-production target with the rollback tried, and a pull request with an operational note.

v1.1.1 makes every `S1` finding name which `S1` case of the review protocol it is, and classes a finding that fits none as `S2`. In the review evaluation a re-review sometimes blocked on a detail the fix had added that no `S1` case covers, costing a fix round; with the case named it passed, and a real `S1` the fix introduced was still blocked.

Production is never touched unless the task grants it in so many words, and every environment the run touches is listed in the approved plan, because an infrastructure change applied by surprise is an incident. Effort follows the size and risk of the change; the independent review and the release gate always run. It needs a server with API 3.2 or later.

v1.1.0 adopts the review protocol shared by every role (`review-protocol`), because three of ten failed runs were review loops that never converged: findings keep one id for life in a ledger every review result carries; one severity test — would the reader build, decide or ship the wrong thing — sets `S1` (blocks), `S2` (should fix) or `S3` (follow-up), and the lenses only say where to look; later rounds review only open findings, the fix and its regressions; the fixer may dispute a finding with evidence; at most two fix rounds per stage, fewer on no progress, after which the user decides on the residual `S1` findings instead of the run failing; the release review continues the infrastructure review's ledger instead of re-applying its lenses; `ask-human` never asks again what the transcript or `upstream.md` settles. A broken rule of a coding-convention skill no longer blocks by itself: the protocol sets its severity.

## Stages

1. `define` — `understand`: what is asked, whether it is still needed, its rough size, and the authority per environment. `scope`: sizes it; an L or XL task gets a suggested breakdown; not needed or blocked ends the run.
2. `plan` — `clarify`: read-only discovery of configuration, pipelines and live state, diagnosis of a recurring failure, verification of the claims the task already made, and the user's decisions. `finalize`: the change plan (current and target state, environments, blast radius, validation, rollback, acceptance criteria), the slices, the Git plan and every outward action, approved by the user.
3. `do` — `implement`: the change as code with local validation (lint, dry-run, plan or diff, local or ephemeral environments, CI on the branch when listed) and the operational note. `review`, in a session of its own: security, reliability, operability and cost, maintainability; an `S1` finding opens a fix round, at most two, then the user decides.
4. `check` — `verify`: each criterion exercised for real in the planned non-production target, apply repeated for idempotency, rollback tried. `release`, in a session of its own: ready to release or not, continuing the review's ledger; at most two fix rounds, then the user decides.
5. `deliver` — `handover`: pushes the work branch, opens a pull request, and writes the report with the rollout and rollback.

## Asking the user

`define` asks only when the run cannot go on without the user and to decide a suggested breakdown. `plan` asks in grilling rounds and always for the approval of the change plan, which authorizes exactly the environments and outward actions it lists. After the approval nothing is asked again, unless the approved scope must change or a review cannot close its `S1` findings within two fix rounds.

## Delivery

The change goes on a work branch with a pull request into the base branch; the user merges and decides the production rollout unless the approved plan says otherwise.

## Actions

Contracts of this workflow:

- `upstream-decisions` — claims and decisions the task already made are verified, challenged when wrong.
- `ask-human`, `breakdown-criteria`, `evidence`, `work-item`, `tools` — as in the developer workflow.
- `change-plan` — current and target state, environments, blast radius, validation, rollback, acceptance criteria.
- `operational-note` — how to apply, verify, roll back and watch the change.
- `review-protocol`, shared by every role (finding ids and the ledger, severities, rounds and escalation), with the lenses `review-security`, `review-reliability`, `review-operability`, `review-maintainability`.

Fixed skills (`skill-*`), each opening with its scope: `skill-grilling`, `skill-diagnosing-bugs`; the tools `skill-github`, `skill-kubectl`, `skill-gcloud`, `skill-postgres`, `skill-redis`, `skill-hurl`, `skill-browser`, `skill-atlassian`; the Go and Node.js coding conventions for scripts and tooling the change writes.
