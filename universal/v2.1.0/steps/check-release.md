# Release review

Decide whether the deliverable is ready to hand over; this is the last gate before delivery. Follow `review-protocol`.

## Input

The result of `verify` (and of any fix round), the earlier stage results with the review's ledger, the transcript, and the deliverable. Reuse the evidence of `verify` rather than producing it again.

## Output

- A verdict on what `verify` and the review cannot see on their own: the goal met in substance, the rules of the place it goes kept, no outward action the plan does not list, the risk of delivering it.
- Findings continuing the review's ledger: each `fail` of `verify` and each gap in the verdict.
- When the protocol opens a fix round: one fix node naming the checks to rerun, with `work-item`, `evidence`, `quality-bar` and the skills it needs; this review runs again after it.
- When the stage passes, what `deliver` reads: the verdict, each criterion with its final evidence, where the deliverable is, the ledger with known issues and deferred findings, follow-ups.
