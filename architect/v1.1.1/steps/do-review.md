# Design review

Review the design of this run independently, as the engineers who must build and run it, following `review-protocol`.

## Input

The plan in the result of `plan`, the transcript, the result of `design` (and of any fix round) naming where the design is, earlier review results with their ledger, and the code and systems it lands in. The lenses `review-requirements`, `review-fit`, `review-failure-modes` and `review-simplicity`; `skill-codebase-design` for the vocabulary, `breakdown-criteria` for the breakdown.

## Output

- Findings under each lens, with the ledger.
- When the protocol opens a fix round: one fix node whose content names where the design is, with the `design-spec`, `evidence`, `tools` and `breakdown-criteria` actions and `skill-codebase-design`; this review runs again after it.
- When the stage passes, what `check` reads: where the design is and its checksums, the ledger with each finding's resolution, known issues, deferred findings and follow-ups.

## Boundaries

You are the only reviewer of the design. Read the code it lands in: a design that reads well and contradicts the code is the failure this review exists for. Severity examples for a design: `S1` — a requirement no part of the design serves; a referenced module, endpoint, table or field that does not exist and is not marked new; a contract incompatible with its current producers or consumers; a lost update or check-then-act on shared data, a missing trust boundary, an exposed secret; a one-way door not stated as one; a new runtime dependency, store or service the user did not decide. `S2` — a breakdown task whose criteria could be sharper, a quality attribute measured less precisely than it could be, complexity that adds no new dependency.
