# Verify

Validate the design against reality, by running and resolving rather than rereading.

## Input

The plan's acceptance criteria for the design, the result of `do` naming where the design is, the code and systems it lands in, and the `experiments` and `tools` actions with their tool skills.

## Output

Each check with its evidence and `pass` or `fail`:

- every machine-readable contract parsed or linted with the tool the repository uses (an OpenAPI linter, a JSON Schema compiler, the SQL applied to a throwaway database), and compatible with its current producers and consumers;
- every referenced module, endpoint, table, field and configuration exists where the design says, or is marked new;
- the riskiest assumption tried in a spike when the plan calls for one or it is cheap and not yet tried, with the command and result;
- the breakdown: every requirement covered by a task, each task within `breakdown-criteria` with testable acceptance criteria, dependencies acyclic and consistent with the code each task needs;
- each of the plan's acceptance criteria for the design.

Each `fail` goes to `accept` as an unmet criterion.

## Boundaries

Do not edit the design or commit; stop what you started.
