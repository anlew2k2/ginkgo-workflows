# Infrastructure review

Review the whole change of this run independently, as the operator who will be paged for it.

## Input

The approved change plan, the result of `implement` (and of any fix round), the operational note, and the run's clone from the base commit to the head of the work branch. The `review-protocol` action, the lenses `review-security`, `review-reliability`, `review-operability` and `review-maintainability`, and the coding-convention fixed skills for any Go or Node.js code.

## Output

- Findings under each lens, so a lens with no findings is visibly reviewed.
- While a `blocking` finding is open: a replan with one fix node whose content names each finding with its evidence and the validation to rerun (the node does not see this result), with the `work-item`, `evidence`, `tools` and `operational-note` actions and the tool and convention skills it touches; this review runs again after it. A cheap `non-blocking` fix joins the round. After three rounds with `blocking` findings still open, or with no replan left, the stage fails with the open findings.
- When nothing blocks, the stage closes as passed with what `check` reads: slices and commits, validation results, deviations, the work branch and head commit, where the clone is, each finding and its resolution, follow-ups.

## Boundaries

You are the only reviewer. Run read-only validation (lint, plan, diff) yourself when the evidence of `implement` does not match the head you review; apply nothing.
