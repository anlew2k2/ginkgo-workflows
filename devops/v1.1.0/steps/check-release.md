# Release review

Decide whether the change is ready to release; this is the last gate before the pull request. Follow `review-protocol`.

## Input

The result of `verify` (and of any fix round), the earlier stage results with the infrastructure review's ledger, the transcript, the operational note, and the run's clone. Reuse the evidence of `verify` for the head it ran on rather than running it again.

## Output

- A verdict on what `verify` and the review cannot see on their own: the plan met in substance; every environment touched was listed and left as the plan says; nothing this run started still running; the rollback real; secrets and permissions no wider than needed; the repository's rules kept; the release risk — one-way or two-way door, blast radius, rollout order.
- Findings continuing the infrastructure review's ledger: each failure `verify` reports and each gap in the verdict.
- When the protocol opens a fix round: one fix node naming the validation to rerun, with `work-item`, `evidence`, `tools`, `operational-note` and the tool and convention skills it touches; this review runs again after it.
- When the stage passes, what `deliver` reads: the verdict, each criterion with its final evidence, the release risk, the ledger with known issues and deferred findings, the work branch and head commit, the follow-ups.

## Boundaries

Apply nothing; a missing verification is a finding for a fix round, not something to run here.
