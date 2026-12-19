# PRD review

Review the PRD of this run independently, as the team that must build and accept from it, following `review-protocol`.

## Input

The plan in the result of `plan`, the transcript, the result of `write` (and of any fix round) naming where the PRD is, earlier review results with their ledger, and the product it describes. The lenses `review-intent`, `review-testability` and `review-feasibility`.

## Output

- Findings under each lens, with the ledger.
- When the protocol opens a fix round: one fix node whose content names where the PRD is, with the `prd`, `evidence` and `tools` actions; this review runs again after it.
- When the stage passes, what `check` reads: where the PRD is and its checksum, the ledger with each finding's resolution, known issues, deferred findings and follow-ups.

## Boundaries

You are the only reviewer of the PRD's content. Read the product, not only the PRD: claims about it are where a fluent document is most often wrong. Severity examples for a PRD: `S1` — a criterion resting on data or an interface presented as available when it does not exist; a goal of the plan that no criterion proves; a scope, business rule or permission the user did not decide. `S2` — a vague qualifier, an implied edge case without its own criterion, a precedence rule between two unusual states, one thing under two names.
