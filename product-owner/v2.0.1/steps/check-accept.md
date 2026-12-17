# Acceptance review

Decide whether a team can build and accept from this PRD; this is the last gate before handover.

## Input

The plan in the result of `plan` with its deliverable acceptance criteria, the results of `do` and `verify` (and of any fix round) naming where the PRD is, the transcript, and the `review-protocol` action. Reuse the evidence of `verify` for the version it checked rather than checking again.

## Output

- A verdict on what `verify` and the review cannot see on their own: the user's goal met in substance, not only in letter; every product decision made by the user or stated as an assumption; dependencies and risks a reader would act on stated plainly; no outward action beyond the authority.
- While a `blocking` finding is open: a replan with one fix node — it resolves each finding with the smallest change and adds no criteria, rules or sections the finding does not ask for — whose content names where the PRD is, each finding with its evidence and the checks to rerun (the node does not see this result), with the `prd`, `evidence` and `tools` actions; this review runs again after it and looks at the fix and the earlier findings under `review-intent`, `review-testability` and `review-feasibility`. After two rounds — the PRD already passed up to three review rounds — or when the run has no replan left, the stage fails with the open findings.
- When nothing blocks, the stage closes as passed with what `deliver` reads: the verdict, each deliverable criterion with its evidence, where the PRD is and its checksum, findings and resolution, follow-ups.
