# Universal

Takes work that no specialised workflow covers — a document, an analysis, data, a configuration or a change to a repository — through the common lifecycle: a light first look that checks the authority and the size, research and the user's decisions turned into a plan with acceptance criteria, the deliverable produced and reviewed independently, a real check against the criteria and the goal, and the handover.

v2.1.1 makes every `S1` finding name which `S1` case of the review protocol it is, and classes a finding that fits none as `S2`. In the review evaluation a re-review sometimes blocked on a detail the fix had added that no `S1` case covers, costing a fix round; with the case named it passed, and a real `S1` the fix introduced was still blocked.

v2.0.0 replaces the seventeen always-run steps of v1.2.0 with the lean pattern of the role workflows: two steps per stage, one agent session for the run, and the review and the release review in sessions of their own. Effort follows the size and risk of the task; the independent review and the release gate always run. It needs a server with API 3.2 or later.

v2.1.0 adopts the review protocol shared by every role (`review-protocol`), because three of ten failed runs were review loops that never converged: findings keep one id for life in a ledger every review result carries; one severity test — would the reader build, decide or ship the wrong thing — sets `S1` (blocks), `S2` (should fix) or `S3` (follow-up), and polish is `S2` at most; later rounds review only open findings, the fix and its regressions; the fixer may dispute a finding with evidence; at most two fix rounds per stage, fewer on no progress, after which the user decides on the residual `S1` findings instead of the run failing; the release review continues the review's ledger instead of judging the quality bar again; `ask-human` never asks again what the transcript or `upstream.md` settles. A broken rule of a coding-convention skill no longer blocks by itself: the protocol sets its severity.

## Stages

1. `define` — `understand`: what is wanted, whether it is still needed, its rough size, and the authority. `scope`: sizes it; an L or XL task gets a suggested breakdown; not needed or blocked ends the run.
2. `plan` — `clarify`: research in the depth the decisions need, verification of the claims the task already made, and the user's decisions. `finalize`: the work plan with acceptance criteria and every outward action, approved by the user when the run changes a repository or a shared system.
3. `do` — `produce`: the deliverable, work item by work item, with evidence. `review`, in a session of its own, against the goal, the criteria and the quality bar; an `S1` finding opens a fix round, at most two, then the user decides.
4. `check` — `verify`: each criterion checked for real. `release`, in a session of its own: ready to deliver or not, continuing the review's ledger; at most two fix rounds, then the user decides.
5. `deliver` — `handover`: a push and pull request for a repository change, the listed outward actions, and the report — with the deliverable in full when it is not delivered elsewhere.

## Asking the user

`define` asks only when the run cannot go on without the user and to decide a suggested breakdown. `plan` asks in grilling rounds and for the approval of the plan when the run will change a repository or a shared system. After that nothing is asked again, unless the approved scope must change or a review cannot close its `S1` findings within two fix rounds.

## Delivery

A repository change goes on a work branch with one push and a pull request; the user merges. Any other deliverable is delivered where the plan says, or in full in the final result.

## Actions

- `upstream-decisions` — claims and decisions the task already made are verified, challenged when wrong.
- `ask-human`, `evidence`, `tools` — as in the developer workflow.
- `breakdown-criteria` — sizes and the Split block, for any kind of work.
- `work-plan` — the shape of the plan and its acceptance criteria.
- `work-item`, `quality-bar`, `review-protocol` — producing, judging and reviewing the deliverable; `review-protocol` is shared by every role (finding ids and the ledger, severities, rounds and escalation).

Fixed skills (`skill-*`), each opening with its scope: practice (`skill-grilling`, `skill-domain-modeling`, `skill-tdd`, `skill-codebase-design`, `skill-diagnosing-bugs`), tools (`skill-postgres`, `skill-redis`, `skill-github`, `skill-hurl`, `skill-gopls`, `skill-browser`, `skill-kubectl`, `skill-gcloud`, `skill-atlassian`) and the Go, Node.js and React coding conventions.
