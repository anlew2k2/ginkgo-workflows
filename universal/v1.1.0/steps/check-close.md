# Check close

Consolidate the findings of the reviews of this stage, including reviews added in earlier fix rounds.

**Fix round.** While a `blocking` finding is open, add a fix round: focused steps that fix exactly the open findings (with the `work-item` action; a step that fixes output outside repositories writes the corrected version in full in its result), and, depending on them, a review step for each aspect the fixes touch (with the `review-protocol` action, and `quality-bar` for quality). Fix `non-blocking` findings in the same round when they are cheap. Count the fix rounds already run in this stage from its earlier results; allow at most five. When `blocking` findings remain after five rounds, fail the stage with a report of the open findings, what was tried and what a new run would need.

**Result.** When no `blocking` finding is open, write the result in full, because later stages read only this result: each finding and how it was resolved, the acceptance criteria with their final evidence, where the output is (for output outside repositories, the latest version, copied in full), the open `non-blocking` findings and the follow-ups.
