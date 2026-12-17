# Universal

Takes work that no specialised workflow covers — a document, an analysis, data, a configuration or a change to a repository — through the common lifecycle: a light first look that checks the authority and the size, research and the user's decisions turned into a plan with acceptance criteria, the deliverable produced and reviewed independently, a real check against the criteria and the goal, and the handover.

v2.0.0 replaces the seventeen always-run steps of v1.2.0 with the lean pattern of the role workflows: two steps per stage, one agent session for the run, and the review and the release review in sessions of their own. Effort follows the size and risk of the task; the independent review and the release gate always run. It needs a server with API 3.2 or later.

## Stages

1. `define` — `understand`: what is wanted, whether it is still needed, its rough size, and the authority. `scope`: sizes it; an L or XL task gets a suggested breakdown; not needed or blocked ends the run.
2. `plan` — `clarify`: research in the depth the decisions need, verification of the claims the task already made, and the user's decisions. `finalize`: the work plan with acceptance criteria and every outward action, approved by the user when the run changes a repository or a shared system.
3. `do` — `produce`: the deliverable, work item by work item, with evidence. `review`, in a session of its own, against the goal, the criteria and the quality bar; up to three fix rounds.
4. `check` — `verify`: each criterion checked for real. `release`, in a session of its own: ready to deliver or not; up to three fix rounds.
5. `deliver` — `handover`: a push and pull request for a repository change, the listed outward actions, and the report — with the deliverable in full when it is not delivered elsewhere.

## Asking the user

`define` asks only when the run cannot go on without the user and to decide a suggested breakdown. `plan` asks in grilling rounds and for the approval of the plan when the run will change a repository or a shared system. After that nothing is asked again, unless the approved scope must change.

## Delivery

A repository change goes on a work branch with one push and a pull request; the user merges. Any other deliverable is delivered where the plan says, or in full in the final result.

## Actions

- `upstream-decisions` — claims and decisions the task already made are verified, challenged when wrong.
- `ask-human`, `evidence`, `tools` — as in the developer workflow.
- `breakdown-criteria` — sizes and the Split block, for any kind of work.
- `work-plan` — the shape of the plan and its acceptance criteria.
- `work-item`, `quality-bar`, `review-protocol` — producing, judging and reviewing the deliverable.

Fixed skills (`skill-*`), each opening with its scope: practice (`skill-grilling`, `skill-domain-modeling`, `skill-tdd`, `skill-codebase-design`, `skill-diagnosing-bugs`), tools (`skill-postgres`, `skill-redis`, `skill-github`, `skill-hurl`, `skill-gopls`, `skill-browser`, `skill-kubectl`, `skill-gcloud`, `skill-atlassian`) and the Go, Node.js and React coding conventions.
