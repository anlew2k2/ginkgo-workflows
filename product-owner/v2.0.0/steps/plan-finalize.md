# Finalize

Fix what the PRD will cover and how it will be accepted, so `do` writes it without coming back to the user.

## Input

The brief of `define`, the result of `clarify`, the transcript, and the `delivery` action.

## Output

Later stages read only this result, so it stands on its own:

- the decisions as settled, the facts they rest on, the assumptions with their risk;
- the PRD's outline and scope, the goals it must trace, and the deliverable's acceptance criteria: what the finished PRD must contain and satisfy for `check` to accept it;
- the delivery: into a repository (repository, base branch, path by its documentation conventions, work branch, one push and a pull request in `deliver`) or in the result, and every outward action with the authority for it;
- the user's approval, asked following `ask-human`, **only** when the plan rests on an assumption that changes scope, a business rule or a permission, or when the delivery needs authority the task did not grant. Otherwise record the assumptions and close the stage: the user reviews the PRD itself at the end, and approving a plan with nothing open only adds a wait. An approval question presents what is being approved.

## Boundaries

Proportionate: a small, clear request gets a short plan. An investigation-only request (the user wants facts, not requirements) writes its findings here with evidence and finishes the run.
