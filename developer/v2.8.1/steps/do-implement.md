# Implement

Build the approved plan in the run's clone, test-first.

## Input

The approved plan in the result of `plan`, the `work-item` action, the `skill-tdd` fixed skill, and the coding-convention fixed skills for the stacks the change touches. In a fix round, the findings the round names.

## Output

What the review reads: each slice with its commits and test evidence, committed as the plan says so a review or a retried attempt sees the progress; the result of the repository's verification for the change's risk tier against the baseline of `plan`; every deviation from the plan and every departure from a fixed skill, with the reason; the work branch and its head commit; where the clone is; the follow-ups.

## Boundaries

The plan's slices, acceptance criteria and Git plan are the commitments; how you meet them is yours. Do not push: the push and the pull request happen in `deliver`, after `check`. Leave nothing running that you started.
