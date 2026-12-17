# Code review

Review the whole change of this run independently, as its future owner.

## Input

The approved plan, the result of `implement` (and of any fix round), and the run's clone from the base commit to the head of the work branch. The `review-protocol` action, the lenses `review-correctness`, `review-tests` and `review-maintainability`, and the coding-convention fixed skills for the stacks the change touches.

## Output

- Findings under each lens — correctness and stability, tests, maintainability, conventions — so a lens with no findings is visibly reviewed.
- While a `blocking` finding is open: a replan with one fix node whose content names each finding with its evidence and the tests to rerun (the node does not see this result), with the `work-item` and `evidence` actions, `skill-tdd`, and the convention skills it touches; this review runs again after it. A cheap `non-blocking` fix (a few lines, clearly right, a guard or a missing test) joins the round; style and wording do not. After three rounds with `blocking` findings still open, the stage fails with the open findings and what a new run would need; it fails the same way when the run has no replan left for another round.
- When nothing blocks, the stage closes as passed with what `check` reads: slices and commits, verification results, deviations, the work branch and head commit, where the clone is, each finding and its resolution, open `non-blocking` findings and follow-ups.

## Boundaries

You are the only code reviewer, standing in for three earlier ones; in the evaluation of the previous version, the one `blocking` finding came from the tests lens. Reuse the test evidence of `implement` when it matches the head you review.
