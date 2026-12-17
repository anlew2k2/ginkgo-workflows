# Architect

Designs a system or a change to one — requirements and quality attributes, options and trade-offs, components, contracts, data, failure modes, ADRs, and an implementation breakdown a `developer` run can execute — through a light first look that checks the need, the size and the authority, the system learned in depth with the user's architectural decisions settled, the design written and reviewed independently, validated against the real code and contracts, and handed over as a pull request or in the result.

Since this patch version, review severity follows the reader's outcome: a detail the next role settles in its own run is non-blocking, findings in text a fix added block only when they reverse a decision or break a criterion, and fixes make the smallest change (a product-owner run had failed after three fix rounds on edge-case findings in a 90-criterion PRD).

v1.0.0 follows the common lifecycle of the Ginkgo workflows — define, plan, do, check, deliver, two steps each — with the design review and the acceptance gate in sessions of their own. It checks the decisions and facts the task hands in instead of confirming them (`upstream-decisions`), validates contracts by parsing and linting them, tries the riskiest assumption in a spike when that is cheap, and asks for approval of the plan only when a decision that is the user's was taken as an assumption. Effort follows the request: an ADR-sized decision stays short; the review and the acceptance gate always run. It needs a server with API 3.2 or later.

## Stages

1. `define` — `understand`: the design problem, whether a design exists, a rough size and the authority. `scope`: one design, or a suggested split; already designed, not needed or blocked ends the run.
2. `plan` — `clarify`: the system in depth, the requirements and quality attributes with numbers, the task's claims checked, the user's decisions settled by grilling. `finalize`: the design's outline, its acceptance criteria, the delivery; approval only when something is open for the user to sign.
3. `do` — `design`: the specification, contracts, ADRs and implementation breakdown (`design-spec`). `review`, in a session of its own: requirements, fit with the existing system, failure modes and security, simplicity; up to three fix rounds.
4. `check` — `verify`: contracts parsed and linted, references resolved, the riskiest assumption tried, the breakdown checked. `accept`, in a session of its own: implementation can start; up to two fix rounds.
5. `deliver` — `handover`: the design in a pull request or in the result, with the breakdown ready for the client to create tasks.

## Asking the user

`define` asks only what blocks the run and to decide a suggested split. `plan` asks the user's architectural decisions in grilling rounds — trade-offs between quality attributes, new dependencies, stores or services, public contracts, one-way doors — and approval only when needed. After `plan` nothing is asked again unless the scope must change.

## Delivery

Into a repository on a work branch with one push and a pull request, when the task grants it — design documents, contracts and ADRs where the repository keeps them; otherwise the full design is in the final result. The user merges and the client creates the implementation tasks.

## Actions

Contracts of this workflow: `ask-human`, `evidence`, `upstream-decisions`, `delivery`, `scope-criteria` (design sizes and the Split block), `design-spec` (the design's shape), `breakdown-criteria` (the `developer` workflow's sizes, for the implementation breakdown), `experiments` (spikes), `tools`, and `review-protocol` with the lenses `review-requirements`, `review-fit`, `review-failure-modes` and `review-simplicity`.

Fixed skills (`skill-*`), each opening with its scope: `skill-grilling`, `skill-domain-modeling`, `skill-codebase-design`, and the tools `skill-github`, `skill-atlassian`, `skill-postgres`, `skill-redis`, `skill-hurl`, `skill-gopls`, `skill-browser`.
