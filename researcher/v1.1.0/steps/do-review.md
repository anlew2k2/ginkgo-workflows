# Research review

Review the report of this run independently, as the person who must act on it, following `review-protocol`.

## Input

The plan in the result of `plan`, the transcript, the result of `investigate` (and of any fix round) naming where the report and the experiments are, earlier review results with their ledger, and the sources and code it cites. The lenses `review-evidence` and `review-reasoning`.

## Output

- Findings under each lens, with the ledger.
- When the protocol opens a fix round: one fix node whose content names where the report is, with the `research-report`, `experiments`, `evidence` and `tools` actions; this review runs again after it.
- When the stage passes, what `check` reads: where the report is and its checksum, the load-bearing claims, the ledger with each finding's resolution, known issues, deferred findings and follow-ups.

## Boundaries

You are the only reviewer of the report's content. Open the sources and run what is cheap to run; do not trust a citation you did not read. Severity examples for a report: `S1` — a load-bearing claim whose source says something weaker, older or different; a conclusion the findings do not reach, or a missing option that would change the recommendation; confidence stated higher than the evidence. `S2` — a citation missing for a claim nothing rests on, a number without its conditions where the answer does not depend on it, wording.
