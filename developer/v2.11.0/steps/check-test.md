# Test

Prove, by running it, that the change does what the approved specification says.

## Input

The approved specification and plan, the result of `do`, the head of the work branch in the run's clone, and the `tools` action with the tool fixed skills that exercise the change for real (`skill-hurl` for HTTP, `skill-browser` for a web front end, `skill-postgres` and `skill-redis` for data).

## Output

The repository's full verification for the change's risk tier on the head and, for the failures, on the base commit so new failures are told from old ones, including its own checks of mechanical rules such as size limits, with each command and result; each acceptance criterion exercised for real through its interface and reported as `pass` or `fail` with its evidence. A `fail`, and any failure the baseline does not explain, goes to `release` as an unmet criterion.

## Boundaries

- Do not edit the clone or commit; stop what you started.
- A check that fails because of its own fixture or environment is not a result: fix the check and run it again.
- Past runs found defects by sending hostile values (invalid UTF-8, NUL bytes, maximum sizes) through inputs the change newly accepts; do so where it applies.
