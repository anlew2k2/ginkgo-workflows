# Verify

Prove, by running it, that the change does what the approved plan says, where the plan says, and that it rolls back.

## Input

The approved plan, the result of `do`, the head of the work branch in the run's clone, the operational note, and the `tools` action with the tool fixed skills the verification needs.

## Output

- The repository's verification on the head and, for failures, on the base commit, so new failures are told from old ones.
- Each acceptance criterion exercised for real in the non-production target the plan names — a local or ephemeral environment, a CI run on the branch, or a shared non-production environment the plan lists — and reported as `pass` or `fail` with its evidence; the apply run twice where idempotency matters.
- The rollback carried out where the plan says it can be, with its evidence; otherwise the reason it was not.
- The operational note checked against what was actually run.

Each `fail`, and each failure the baseline does not explain, goes to `release` as a finding.

## Boundaries

Apply only where the approved plan lists it, recording each apply in `actions.log`. Production only when the plan lists it. Do not edit the clone or commit; remove what you started. A check that fails because of its own fixture or environment is not a result: fix the check and run it again.
