# Do close

Consolidate the slice results and the findings of the code reviews of this stage, including reviews added in earlier fix rounds. Do not merge, drop or re-rank the reviewers' findings.

**Fix round.** While a `blocking` finding is open, add a fix round: one focused fix step that fixes exactly the open findings, named one by one (with the `work-item`, `slice-tdd` and `evidence` actions), and, depending on it, a review step for each review whose findings it fixes (with `review-protocol` and that review's criteria action). Fix `non-blocking` findings in the same round only when they are cheap fixes as defined below. Count the fix rounds already run in this stage from its earlier results; allow at most three. When `blocking` findings remain after three rounds, fail the stage with a report of the open findings, what was tried and what a new run would need.

**Cheap fixes.** A cheap fix is a few lines, clearly right, and of one of two kinds: a guard that changes behaviour (a missing check, a wrong boundary, an unhandled error), or a missing test or evidence for an acceptance criterion. Renames, comment or wording changes and style are never cheap fixes: list them as open `non-blocking` findings. When no `blocking` finding is open but some cheap fixes remain, run one fix round for them, with a review of what it touched; do not hand such findings to the user.

**Result.** When no `blocking` finding is open, write the result in full, because later stages read only this result:

- each slice: done, its commits, its evidence;
- every deviation from the confirmed plan, with its reason;
- for each acceptance criterion, the evidence gathered so far;
- the repository: where its clone is in the working folder, the work branch, its head commit;
- each review finding and how it was resolved, the open `non-blocking` findings and the follow-ups.
