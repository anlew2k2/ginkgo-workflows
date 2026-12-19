# Release review

Decide whether the work is ready to hand over; this is the last gate before the pull request and any filing. Follow `review-protocol`.

## Input

The result of `verify` (and of any fix round), the earlier stage results with the QA review's ledger, the transcript, the defect reports, and the run's clone. Reuse the evidence of `verify` for the head it ran on rather than running it again.

## Output

- A verdict on what `verify` and the QA review cannot see on their own: the strategy's purpose met in substance — the risks that matter to the user are covered, not only the criteria's letter; no product code changed; the repository's rules kept, nothing skipped or exempted without its owner's confirmation; each defect's severity justified by its evidence; no outward action the approved plan does not list.
- Findings continuing the QA review's ledger: each failure `verify` reports and each gap in the verdict.
- When the protocol opens a fix round: one fix node naming the checks to rerun, with `work-item`, `evidence`, `tools`, `defect-report`, `skill-tdd` and the convention and tool skills it touches; this review runs again after it.
- When the stage passes, what `deliver` reads: the verdict, each criterion with its final evidence, the defects with severities and reproduction status, the ledger with known issues and deferred findings, the work branch and head commit, the follow-ups.

## Boundaries

Make sure nothing this run started is still running.
