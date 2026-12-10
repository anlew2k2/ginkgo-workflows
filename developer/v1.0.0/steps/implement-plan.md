# Implement plan

Plan code-writing steps from the specification's split of the work. Give each step:

- the acceptance criteria it satisfies;
- the files or modules it owns, disjoint from the other parallel steps;
- the interfaces it must respect;
- the checks it must leave passing.

Put shared contracts in a first step that the others depend on, and run the rest in parallel. Give code-writing steps the `commit-convention` and `run-tests` actions. Keep each step small enough for one session; when the change is one cohesive edit, a single step is right.
