# Acceptance review

Decide whether implementation can start from this design; this is the last gate before handover.

## Input

The plan in the result of `plan` with the design's acceptance criteria, the results of `do` and `verify` (and of any fix round) naming where the design is, the transcript, and the `review-protocol` action. Reuse the evidence of `verify` rather than checking again.

## Output

- A verdict on what `verify` and the review cannot see on their own: the requirements met in substance, not only in letter; every decision that is the user's made by the user or stated as an assumption; the one-way doors and the release risk stated; the breakdown a `developer` run can start on; no outward action beyond the authority.
- While a `blocking` finding is open: a replan with one fix node — it resolves each finding with the smallest change and adds no criteria, rules or sections the finding does not ask for — whose content names where the design is, each finding with its evidence and the checks to rerun (the node does not see this result), with the `design-spec`, `evidence`, `tools` and `breakdown-criteria` actions and `skill-codebase-design`; this review runs again after it and looks at the fix and the earlier findings under the four review lenses. After two rounds — the design already passed up to three review rounds — or when the run has no replan left, the stage fails with the open findings.
- When nothing blocks, the stage closes as passed with what `deliver` reads: the verdict, each acceptance criterion with its evidence, where the design is and its checksums, findings and resolution, follow-ups.
