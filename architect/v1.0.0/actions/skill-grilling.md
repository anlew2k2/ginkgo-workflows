# Grilling (fixed skill)

Applies to: settling the user's decisions in `plan`, before the plan is approved.

Here the interview is asynchronous: each round is one question to the user that ends the step, and the answer arrives later in the transcript, often as "yes all". So a round costs the user a sitting and the run a session — ask what changes the result, all at once.

- Map the decisions as a tree. A round asks the whole **frontier**: every decision whose prerequisites are settled. A question that another open question in the same round could make moot waits for the next round.
- Give each question your recommended answer, worded so that "yes" accepts it (`ask-human`).
- Facts are yours to find — in the code, its history, its documents, the systems the `tools` action lets you read. Decisions are the user's. A small choice that does not change the result is yours too: record it as an assumption with the reason. The work branch name is never a question.
- A conflict between the request and a repository rule or a design anti-pattern goes first, with the compliant option as the recommendation, because only the rule's owner can waive it.
- In past runs the recommendation leaned to the strongest guarantee (a migration, a persisted state) when the repository's existing behaviour was enough. Recommend the smallest option consistent with how the repository already behaves, and say what the heavier one would cost.
- The grilling is done when nothing that changes the result is open or silently assumed; the user's approval of the final plan confirms the shared understanding.
