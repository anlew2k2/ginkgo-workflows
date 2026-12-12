# Do close

Consolidate the slice results and the findings of the code reviews of this stage, including reviews added in earlier fix rounds. Do not merge, drop or re-rank the reviewers' findings.

**Fix round.** While a `blocking` finding is open, add a fix round: one focused fix step that fixes exactly the open findings, named one by one (with the `work-item`, `slice-tdd` and `evidence` actions), and, depending on it, a review step for each review whose findings it fixes (with `review-protocol` and that review's criteria action). Fix `non-blocking` findings in the same round when they are cheap. Count the fix rounds already run in this stage from its earlier results; allow at most three. When `blocking` findings remain after three rounds, fail the stage with a report of the open findings, what was tried and what a new run would need.

**Cheap fixes.** When no `blocking` finding is open but some `non-blocking` findings are small and clearly right (a few lines, a missing test case, a guard, a misleading comment), run one fix round for them anyway, with a review of what it touched; do not hand such findings to the user.

**Result.** When no `blocking` finding is open, write the result in full, because later stages read only this result:

- each slice: done, its commits, its evidence;
- every deviation from the confirmed plan, with its reason;
- for each acceptance criterion, the evidence gathered so far;
- the repository: where its clone is in the working folder, the work branch, its head commit;
- each review finding and how it was resolved, the open `non-blocking` findings and the follow-ups.
