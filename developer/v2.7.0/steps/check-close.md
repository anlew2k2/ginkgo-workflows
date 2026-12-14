# Check close

Consolidate the findings of the checks of this stage, including checks added in earlier fix rounds.

**Fix round.** While a `blocking` finding is open, add a fix round: focused steps that fix exactly the open findings (with the `work-item`, `slice-tdd` and `evidence` actions), and, depending on them, the checks the fixes affect again (a review with `review-protocol`, or an acceptance run with `evidence`). Fix `non-blocking` findings in the same round only when they are cheap fixes as defined below. Count the fix rounds already run in this stage from its earlier results; allow at most five. When `blocking` findings remain after five rounds, fail the stage with a report of the open findings, what was tried and what a new run would need.

**Cheap fixes.** A cheap fix is a few lines, clearly right, and either a guard that changes behaviour or a missing test or evidence for an acceptance criterion; never a rename, a comment or wording change, or style. When no `blocking` finding is open but some cheap fixes remain, run one fix round for them, with the checks they affect; do not hand such findings to the user.

**Result.** When no `blocking` finding is open, check that no container, database or process started by this run is still running (remove any you find and say so), then write the result in full, because later stages read only this result: each acceptance criterion with its final evidence, the verification commands and their results, each finding and how it was resolved, the work branch and its head commit, the open `non-blocking` findings and the follow-ups.
