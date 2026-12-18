# Review

Review the whole deliverable of this run independently, as the person who will receive it.

## Input

The plan, the result of `produce` (and of any fix round), and the deliverable itself — the files it lists, or the run's clone from the base commit to the head of the work branch. The `review-protocol` and `quality-bar` actions, and the fixed skills that match the deliverable (for code: `skill-tdd`, `skill-codebase-design` and the coding conventions for its stacks).

## Output

- Findings against the goal and criteria and against `quality-bar`.
- While a `blocking` finding is open: a replan with one fix node whose content names each finding with its evidence (the node does not see this result), with the `work-item`, `evidence` and `quality-bar` actions and the skills it needs; this review runs again after it. After three rounds with `blocking` findings still open, or with no replan left, the stage fails with the open findings.
- When nothing blocks, the stage closes as passed with what `check` reads: the deliverable and where it is, the evidence, each finding and its resolution, follow-ups.

## Boundaries

You are the only reviewer.
