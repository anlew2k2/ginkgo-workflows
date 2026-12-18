# Design review

Review the design of this run independently, as the engineers who must build and run it.

## Input

The plan in the result of `plan`, the transcript, the result of `design` (and of any fix round) naming where the design is, and the code and systems it lands in. The `review-protocol` action and the lenses `review-requirements`, `review-fit`, `review-failure-modes` and `review-simplicity`; `skill-codebase-design` for the vocabulary, `breakdown-criteria` for the breakdown.

## Output

- Findings under each lens, so a lens with no findings is visibly reviewed.
- While a `blocking` finding is open: a replan with one fix node — it resolves each finding with the smallest change and adds no criteria, rules or sections the finding does not ask for — whose content names where the design is, each finding with its evidence and the fix expected (the node does not see this result), with the `design-spec`, `evidence`, `tools` and `breakdown-criteria` actions and `skill-codebase-design`; this review runs again after it. A cheap `non-blocking` fix joins the round. After three rounds with `blocking` findings open, or when the run has no replan left, the stage fails with the open findings.
- When nothing blocks, the stage closes as passed with what `check` reads: where the design is and its checksums, each finding and its resolution, open `non-blocking` findings and follow-ups.

## Boundaries

You are the only reviewer of the design. Read the code it lands in: a design that reads well and contradicts the code is the failure this review exists for.
