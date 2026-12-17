# Finalize

Fix how each question will be answered and how the report will be accepted, so `do` works without coming back to the user.

## Input

The brief of `define`, the result of `clarify`, the transcript, and the `delivery` action.

## Output

Later stages read only this result, so it stands on its own:

- the questions, criteria and options, the facts and the assumptions with their risk;
- for each question, the method: which sources, which code, which experiment (`experiments`) and what result would change the answer;
- the report's acceptance criteria: what the finished report must establish, and the evidence each load-bearing claim needs for `check` to accept it;
- the delivery (`delivery`) and every outward action with its authority; experiments that need a shared system, an account or a cost are outward actions;
- the user's approval, asked following `ask-human`, **only** when the plan rests on an assumption that changes the framing, or an experiment or the delivery needs authority the task did not grant. Otherwise record the assumptions and close the stage: research that only reads and writes in the run folder has nothing for the user to sign, and the user judges the report itself.

## Boundaries

Proportionate: an S question gets a few lines of plan.
