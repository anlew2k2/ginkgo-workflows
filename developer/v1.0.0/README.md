# Developer

Takes a software task from intake to a reviewed and verified change delivered on an integration branch, without opening pull requests.

## Stages

1. `intake` — gather everything the task needs and decide the repository, base branch, base commit and integration branch.
2. `specify` — turn the task into a specification with acceptance criteria; ask the user when it is unclear.
3. `implement` — implement the specification, tests first, in parallel steps on disjoint files.
4. `review` — review the full change, fix the findings, then refactor.
5. `verify` — prove every requirement with evidence and fix what fails.
6. `deliver` — summarize the delivered branch and produce any other requested output.

## Actions

- `commit-convention` — commit message rules for code-writing steps.
- `ask-human` — how to ask the user: one round of numbered questions with options and a recommendation.
- `review-diff` — review the full diff from the base commit.
- `run-tests` — find and run the project's checks, and treat failures honestly.
