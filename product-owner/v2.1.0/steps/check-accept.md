# Acceptance review

Decide whether a team can build and accept from this PRD; this is the last gate before handover. Follow `review-protocol`.

## Input

The plan in the result of `plan` with its deliverable acceptance criteria, the results of `do` with the PRD review's ledger and of `verify` (and of any fix round) naming where the PRD is, and the transcript. Reuse the evidence of `verify` for the version it checked rather than checking again.

## Output

- A verdict on what `verify` and the review cannot see on their own: the user's goal met in substance, not only in letter; every product decision made by the user or stated as an assumption; dependencies and risks a reader would act on stated plainly; no outward action beyond the authority.
- Findings continuing the PRD review's ledger: each `fail` of `verify` and each gap in the verdict.
- When the protocol opens a fix round: one fix node whose content names where the PRD is and the checks to rerun, with the `prd`, `evidence` and `tools` actions; this review runs again after it.
- When the stage passes, what `deliver` reads: the verdict, each deliverable criterion with its evidence, where the PRD is and its checksum, the ledger with known issues and deferred findings, follow-ups.
