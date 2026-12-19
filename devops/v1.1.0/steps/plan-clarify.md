# Clarify

Learn the current state well enough to change it safely, and settle with the user every decision that changes the result, following `skill-grilling`.

## Input

The brief of `define`, the transcript, the repository's infrastructure and pipeline code, the pipeline history, and the live state of the environments the task names, read with the tool fixed skills under the `tools` action. For an incident follow-up or a recurring failure, diagnose it here with `skill-diagnosing-bugs`. Apply `upstream-decisions` to the claims the brief lists.

## Output

What `finalize` builds on: the current state with its evidence (and any drift between code and live state); the root cause when the task is a failure; the upstream claims verified, refuted or taken as given; the design options with their trade-offs; the decisions (each with its choice and who made it — the user, or you as an assumption with the reason): for example the target environment for verification, rollout order, pins and versions, accepted costs; what is out of scope.

## Boundaries

- Read-only everywhere: describe, get, list, logs, plan, dry-run. A command that can change state (`apply`, `exec`, `get-credentials`, a pipeline dispatch) waits for the approved plan, unless it runs only in a local or ephemeral environment this run started.
- Facts are yours to find; decisions about environments, cost, risk and rollout are the user's.
