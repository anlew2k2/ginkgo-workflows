# Release review

Decide whether the change is ready to release; this is the last gate before the pull request.

## Input

The result of `verify` (and of any fix round), the earlier stage results, the transcript, the operational note, the run's clone, and the `review-protocol` action. Reuse the evidence of `verify` for the head it ran on rather than running it again.

## Output

- A verdict on what `verify` and the review cannot see on their own: the plan met in substance; every environment touched was listed and left as the plan says; nothing this run started still running; the rollback real; secrets and permissions no wider than needed; the repository's rules kept; the release risk — one-way or two-way door, blast radius, rollout order.
- While a `blocking` finding is open: a replan with one fix node naming each finding with its evidence and the validation to rerun, with `work-item`, `evidence`, `tools`, `operational-note` and the tool and convention skills it touches; this review runs again after it, looking at the fix's diff under `review-security`, `review-reliability` and `review-operability`. After three rounds, or with no replan left, the stage fails with the open findings.
- When nothing blocks, the stage closes as passed with what `deliver` reads: the verdict, each criterion with its final evidence, the release risk, the findings and their resolution, the work branch and head commit, the follow-ups.

## Boundaries

Apply nothing; a missing verification is a finding for a fix round, not something to run here.
