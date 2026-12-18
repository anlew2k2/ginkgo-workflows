# Release review

Decide whether the work is ready to hand over; this is the last gate before the pull request and any filing.

## Input

The result of `verify` (and of any fix round), the earlier stage results, the transcript, the defect reports, the run's clone, and the `review-protocol` action. Reuse the evidence of `verify` for the head it ran on rather than running it again.

## Output

- A verdict on what `verify` and the QA review cannot see on their own: the strategy's purpose met in substance — the risks that matter to the user are covered, not only the criteria's letter; no product code changed; the repository's rules kept, nothing skipped or exempted without its owner's confirmation; each defect's severity justified by its evidence; no outward action the approved plan does not list.
- While a `blocking` finding is open: a replan with one fix node naming each finding with its evidence and the checks to rerun, with `work-item`, `evidence`, `tools`, `defect-report`, `skill-tdd` and the convention and tool skills it touches; this review runs again after it, looking at the fix's diff under `review-test-validity`, `review-risk-coverage` and `review-maintainability`. After three rounds, or with no replan left, the stage fails with the open findings.
- When nothing blocks, the stage closes as passed with what `deliver` reads: the verdict, each criterion with its final evidence, the defects with severities and reproduction status, the work branch and head commit, the follow-ups.

## Boundaries

Make sure nothing this run started is still running.
