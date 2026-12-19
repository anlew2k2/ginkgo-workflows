# Acceptance review

Decide whether the report is ready to act on; this is the last gate before handover. Follow `review-protocol`.

## Input

The plan in the result of `plan` with the report's acceptance criteria, the results of `do` with the research review's ledger and of `verify` (and of any fix round) naming where the report is, and the transcript. Reuse the evidence of `verify` rather than checking again.

## Output

- A verdict on what `verify` and the review cannot see on their own: the question the decision needs actually answered, not a neighbouring one; the confidence honest; the unknowns a reader would act on stated; no outward action beyond the authority.
- Findings continuing the research review's ledger: each `fail` of `verify` and each gap in the verdict.
- When the protocol opens a fix round: one fix node whose content names where the report is and the checks to rerun, with the `research-report`, `experiments`, `evidence` and `tools` actions; this review runs again after it.
- When the stage passes, what `deliver` reads: the verdict, each acceptance criterion with its evidence, where the report is and its checksum, the ledger with known issues and deferred findings, follow-ups.
