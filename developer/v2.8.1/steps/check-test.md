# Test

Prove, by running it, that the change does what the approved specification says.

## Input

The approved specification and plan (its verification and baseline), the result of `do`, and the head of the work branch in the run's clone.

## Output

The repository's full verification for the change's risk tier, including its own checks of mechanical rules such as size limits, with each command and result; each acceptance criterion exercised for real through its interface and reported as `pass` or `fail` with its evidence. A `fail`, and any failure the baseline does not explain, is `blocking`.

## Boundaries

- Do not edit the clone or commit; stop what you started.
- A check that fails because of its own fixture or environment is not a result: fix the check and run it again.
- Past runs found defects by sending hostile values (invalid UTF-8, NUL bytes, maximum sizes) through inputs the change newly accepts; do so where it applies.
