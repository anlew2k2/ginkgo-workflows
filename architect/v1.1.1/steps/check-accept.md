# Acceptance review

Decide whether implementation can start from this design; this is the last gate before handover. Follow `review-protocol`.

## Input

The plan in the result of `plan` with the design's acceptance criteria, the results of `do` with the design review's ledger and of `verify` (and of any fix round) naming where the design is, and the transcript. Reuse the evidence of `verify` rather than checking again.

## Output

- A verdict on what `verify` and the review cannot see on their own: the requirements met in substance, not only in letter; every decision that is the user's made by the user or stated as an assumption; the one-way doors and the release risk stated; the breakdown a `developer` run can start on; no outward action beyond the authority.
- Findings continuing the design review's ledger: each `fail` of `verify` and each gap in the verdict.
- When the protocol opens a fix round: one fix node whose content names where the design is and the checks to rerun, with the `design-spec`, `evidence`, `tools` and `breakdown-criteria` actions and `skill-codebase-design`; this review runs again after it.
- When the stage passes, what `deliver` reads: the verdict, each acceptance criterion with its evidence, where the design is and its checksums, the ledger with known issues and deferred findings, follow-ups.
