# Design

Write the design the plan describes, following `design-spec`, with its contracts, ADRs and implementation breakdown.

## Input

The plan in the result of `plan`, the transcript, the `delivery`, `evidence`, `experiments` and `tools` actions, `skill-codebase-design`, `skill-domain-modeling` and `breakdown-criteria`, and the system the design lands in. In a fix round, the findings the round names.

## Output

What the review reads: where the design is (files in the run folder, or the clone, work branch and commit when the plan delivers into a repository) with each file's SHA-256 checksum; how each requirement traces to the design and to a breakdown task; any spike with its command and result; every deviation from the plan with its reason; the follow-ups.

## Boundaries

The plan's decisions are the commitments; how the design meets them is yours. A decision that is the user's and the plan did not settle is a change of scope to ask about. Design documents and contracts only: production code is the breakdown's work, and a spike stays in the run folder. Do not push.
