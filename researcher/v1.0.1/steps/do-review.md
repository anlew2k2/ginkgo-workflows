# Research review

Review the report of this run independently, as the person who must act on it.

## Input

The plan in the result of `plan`, the transcript, the result of `investigate` (and of any fix round) naming where the report and the experiments are, and the sources and code it cites. The `review-protocol` action and the lenses `review-evidence` and `review-reasoning`.

## Output

- Findings under each lens, so a lens with no findings is visibly reviewed.
- While a `blocking` finding is open: a replan with one fix node — it resolves each finding with the smallest change and adds no criteria, rules or sections the finding does not ask for — whose content names where the report is, each finding with its evidence and the fix expected (the node does not see this result), with the `research-report`, `experiments`, `evidence` and `tools` actions; this review runs again after it. A cheap `non-blocking` fix joins the round. After three rounds with `blocking` findings open, or when the run has no replan left, the stage fails with the open findings.
- When nothing blocks, the stage closes as passed with what `check` reads: where the report is and its checksum, the load-bearing claims, each finding and its resolution, follow-ups.

## Boundaries

You are the only reviewer of the report's content. Open the sources and run what is cheap to run; do not trust a citation you did not read.
