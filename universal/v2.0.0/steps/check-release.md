# Release review

Decide whether the deliverable is ready to hand over; this is the last gate before delivery.

## Input

The result of `verify` (and of any fix round), the earlier stage results, the transcript, the deliverable, and the `review-protocol` and `quality-bar` actions. Reuse the evidence of `verify` rather than producing it again.

## Output

- A verdict on what `verify` and the review cannot see on their own: the goal met in substance, the rules of the place it goes kept, no outward action the plan does not list, the risk of delivering it.
- While a `blocking` finding is open: a replan with one fix node naming each finding with its evidence and the checks to rerun, with `work-item`, `evidence`, `quality-bar` and the skills it needs; this review runs again after it. After three rounds, or with no replan left, the stage fails with the open findings.
- When nothing blocks, the stage closes as passed with what `deliver` reads: the verdict, each criterion with its final evidence, where the deliverable is, follow-ups.
