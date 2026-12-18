# Release review

Decide whether the change is ready to release; this is the last gate before the pull request.

## Input

The result of `test` (and of any fix round), the earlier stage results, the transcript, the run's clone, and the `review-protocol` action. Reuse the evidence of `test` for the head it ran on rather than running it again.

## Output

- A verdict on what `test` and the code review cannot see on their own: the specification met in substance, not only in letter; the repository's rules kept, nothing weakened, skipped or exempted without its owner's confirmation; contracts and data compatible for their producers and consumers; no outward action the approved plan does not list; and the release risk — one-way or two-way door, blast radius, rollback.
- While a `blocking` finding is open: a replan with one fix node whose content names each finding with its evidence and the checks to rerun (the node does not see this result), and which fixes them and, at the new head, reruns the repository's verification and every acceptance criterion the fix can affect (with `work-item`, `evidence`, `tools`, `skill-tdd` and the coding-convention and tool fixed skills it touches); this review runs again after it and reviews the fix's diff and the earlier findings under the lenses of `review-correctness`, `review-tests` and `review-maintainability`. After three rounds, or when the run has no replan left for another round, the stage fails with a report of the open findings.
- When nothing blocks, the stage closes as passed with what `deliver` reads: the verdict, each acceptance criterion with its final evidence, the release risk, the findings and their resolution, the work branch and head commit, the follow-ups.

## Boundaries

Make sure nothing this run started is still running.
