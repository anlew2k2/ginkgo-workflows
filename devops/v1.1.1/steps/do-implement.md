# Implement

Build the approved change as code in the run's clone and validate it locally.

## Input

The approved plan in the result of `plan`, the `work-item` and `tools` actions, `operational-note`, the tool fixed skills the work needs, and the coding-convention fixed skills for any Go or Node.js code the change writes. In a fix round, the findings the round names.

## Output

What the review reads: each slice with its commits; the local validation of each — lint and schema output, dry-run, `plan` or diff output, a run in a local or ephemeral environment, a CI run on the branch when the plan lists that push — with commands and results; the operational note written; every deviation from the plan with the reason; the work branch and its head commit; where the clone is; the follow-ups.

## Boundaries

Apply only to local or ephemeral environments this run started, and remove them before you finish; anything shared waits for `check` and the plan's list. Secrets never enter the repository, a commit, a log or `result.md`. Do not push except as the plan lists. Leave nothing running that you started.
