# Release review

Decide whether the change is ready to release; this is the last gate before the pull request. Follow `review-protocol`.

## Input

The result of `test` (and of any fix round), the earlier stage results with the code review's ledger, the transcript, and the run's clone. Reuse the evidence of `test` for the head it ran on rather than running it again.

## Output

- A verdict on what `test` and the code review cannot see on their own: the specification met in substance, not only in letter; the repository's rules kept, nothing weakened, skipped or exempted without its owner's confirmation; contracts and data compatible for their producers and consumers; no outward action the approved plan does not list; and the release risk — one-way or two-way door, blast radius, rollback.
- Findings continuing the code review's ledger: each failure `test` reports and each gap in the verdict.
- When the protocol opens a fix round: one fix node that fixes the findings and, at the new head, reruns the repository's verification and every acceptance criterion the fix can affect, with `work-item`, `evidence`, `tools`, `skill-tdd` and the coding-convention and tool fixed skills it touches; this review runs again after it.
- When the stage passes, what `deliver` reads: the verdict, each acceptance criterion with its final evidence, the release risk, the ledger with known issues and deferred findings, the work branch and head commit, the follow-ups.

## Boundaries

Make sure nothing this run started is still running.
