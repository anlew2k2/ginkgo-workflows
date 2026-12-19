# Handover

Deliver the accepted design and tell the user what it decides and what implementation it starts.

## Input

The result of `check`, the plan, the transcript, the `delivery` action, and `skill-github` for a push and pull request.

## Output

- **Into a repository:** any open pull request from the work branch checked first (a differing one stops delivery before the push, with the mismatch reported); the branch pushed once at the commit `check` accepted; a pull request into the planned base with a short summary as its body. When the clone does not hold that commit, fail without pushing.
- **In the result:** the full design, contracts and ADRs after the report.
- The report, first: the design in a few sentences and where it is; the decisions with who made them; how it was verified; the one-way doors and risks; the implementation breakdown as a list of tasks with sizes and `depends_on`, ready for the client to create; the known issues and deferred findings of the review ledger; open questions.

## Boundaries

Do not merge: the user merges. Do not create the implementation tasks: the client does.
