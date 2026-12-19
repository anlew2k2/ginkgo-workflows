# Verify

Prove the PRD against the real product and its readers' needs, by checking rather than rereading.

## Input

The plan's deliverable acceptance criteria, the result of `do` naming where the PRD is, the product, and the `tools` action with its tool skills.

## Output

Each check with its evidence and `pass` or `fail`:

- every statement about current behaviour, data or interfaces that a requirement rests on, checked against the code, contracts, data or a real call;
- every acceptance criterion: observable, with how it would be tested and through which interface, and feasible with what exists or marked as a dependency;
- every referenced interface, field, screen, role or term exists, or is marked new;
- each goal traced to stories and criteria, with no orphan and no contradiction;
- each of the plan's deliverable acceptance criteria.

Each `fail` goes to `accept` as an unmet criterion.

## Boundaries

Do not edit the PRD or commit. Read shared systems only within the `tools` policy.
