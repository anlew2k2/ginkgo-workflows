# Verify

Prove, by checking it for real, that the deliverable does what the plan says.

## Input

The plan, the result of `do`, the deliverable, and the `tools` action with the tool fixed skills the checks need.

## Output

Each acceptance criterion as `pass` or `fail` with evidence obtained now — a command run, a test suite on the head and, for its failures, on the base commit, a query, a link opened, a claim checked against its source — and how far the deliverable serves the plan's goal beyond the criteria. Each `fail` goes to `release` as an unmet criterion.

## Boundaries

Change nothing; stop what you started. A check that fails because of its own setup is not a result: fix the check and run it again.
