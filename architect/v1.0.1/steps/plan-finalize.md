# Finalize

Fix what the design will decide and deliver and how it will be accepted, so `do` writes it without coming back to the user.

## Input

The brief of `define`, the result of `clarify`, the transcript, and the `delivery` action.

## Output

Later stages read only this result, so it stands on its own:

- the requirements, quality attributes and decisions as settled, the facts they rest on, the assumptions with their risk;
- the design's outline: what the specification, contracts, ADRs and implementation breakdown will cover (`design-spec`);
- the design's acceptance criteria: what the finished design must establish for `check` to accept it, including the riskiest assumption and whether a spike (`experiments`) will try it;
- the delivery (`delivery`) and every outward action with its authority;
- the user's approval, asked following `ask-human`, **only** when a decision that is the user's (see `clarify`) was taken as an assumption, or the delivery needs authority the task did not grant. Otherwise record the assumptions and close the stage: the user reviews the design itself at the end, and approving a plan with nothing open only adds a wait. An approval question presents the decisions being approved with their trade-offs.

## Boundaries

Proportionate: an ADR-sized decision gets a short plan. Nothing narrows, exempts or reinterprets a repository rule without its owner's confirmation in the transcript.
