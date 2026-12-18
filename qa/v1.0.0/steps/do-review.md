# QA review

Review everything this run produced independently, as the engineer who will rely on these tests.

## Input

The approved plan with its test strategy, the result of `implement` (and of any fix round), the defect reports in the run folder, and the run's clone from the base commit to the head of the work branch. The `review-protocol` action, the lenses `review-test-validity`, `review-risk-coverage` and `review-maintainability`, `skill-tdd`, `defect-report`, and the coding-convention fixed skills for the stacks the tests are written in.

## Output

- Findings under each lens, so a lens with no findings is visibly reviewed.
- While a `blocking` finding is open: a replan with one fix node whose content names each finding with its evidence and what to rerun (the node does not see this result), with the `work-item`, `evidence`, `tools` and `defect-report` actions, `skill-tdd`, and the convention and tool skills it touches; this review runs again after it. A cheap `non-blocking` fix joins the round. After three rounds with `blocking` findings still open, or with no replan left, the stage fails with the open findings.
- When nothing blocks, the stage closes as passed with what `check` reads: slices and commits, the red/green evidence per test, charters and their results, the defect list with severities, the work branch and head commit, where the clone is, each finding and its resolution, follow-ups.

## Boundaries

You are the only reviewer. Prove a suspected false pass by mutating the code in a scratch worktree, never in the clone.
