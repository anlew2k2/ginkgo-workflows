# PRD review

Review the PRD of this run independently, as the team that must build and accept from it.

## Input

The plan in the result of `plan`, the transcript, the result of `write` (and of any fix round) naming where the PRD is, and the product it describes. The `review-protocol` action and the lenses `review-intent`, `review-testability` and `review-feasibility`.

## Output

- Findings under each lens, so a lens with no findings is visibly reviewed.
- While a `blocking` finding is open: a replan with one fix node — it resolves each finding with the smallest change and adds no criteria, rules or sections the finding does not ask for — whose content names where the PRD is, each finding with its evidence and the fix expected (the node does not see this result), with the `prd`, `evidence` and `tools` actions; this review runs again after it. A cheap `non-blocking` fix joins the round. After three rounds with `blocking` findings open, or when the run has no replan left, the stage fails with the open findings.
- When nothing blocks, the stage closes as passed with what `check` reads: where the PRD is and its checksum, each finding and its resolution, open `non-blocking` findings and follow-ups.

## Boundaries

You are the only reviewer of the PRD's content. Read the product, not only the PRD: claims about it are where a fluent document is most often wrong.
