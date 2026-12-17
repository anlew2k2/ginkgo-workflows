# Acceptance review

Decide whether the report is ready to act on; this is the last gate before handover.

## Input

The plan in the result of `plan` with the report's acceptance criteria, the results of `do` and `verify` (and of any fix round) naming where the report is, the transcript, and the `review-protocol` action. Reuse the evidence of `verify` rather than checking again.

## Output

- A verdict on what `verify` and the review cannot see on their own: the question the decision needs actually answered, not a neighbouring one; the confidence honest; the unknowns a reader would act on stated; no outward action beyond the authority.
- While a `blocking` finding is open: a replan with one fix node — it resolves each finding with the smallest change and adds no criteria, rules or sections the finding does not ask for — whose content names where the report is, each finding with its evidence and the checks to rerun (the node does not see this result), with the `research-report`, `experiments`, `evidence` and `tools` actions; this review runs again after it and looks at the fix and the earlier findings under `review-evidence` and `review-reasoning`. After two rounds — the report already passed up to three review rounds — or when the run has no replan left, the stage fails with the open findings.
- When nothing blocks, the stage closes as passed with what `deliver` reads: the verdict, each acceptance criterion with its evidence, where the report is and its checksum, findings and resolution, follow-ups.
