# Decision-first grilling (fixed skill)

Applies to: every decision the run would put to the user — the blocking questions of `define`, the decision gate of `plan`, and the plan approval.

Here the interview is asynchronous: each question to the user ends the step and costs the user a sitting, and the answer arrives later in the transcript, often as "yes all". The user adds value on high-impact decisions and almost never on the rest, so ask only those, and ask them well.

**Classify every decision.** A decision is **HIGH** when it touches any of:

- scope: adding, removing, splitting or merging work;
- a public contract: an API, an event schema, a CLI, user-visible UI behaviour;
- data: a migration, a new persisted table or state, deleting data;
- architecture: module boundaries, a new dependency, refactoring shared code;
- security or authorization;
- an outward or irreversible action beyond the owner defaults (`owner-defaults`);
- a departure from a repository rule or an owner default, including a challenged upstream decision (`upstream-decisions`);
- a choice that would cost the rework of a stage or more if it were wrong.

When unsure, it is HIGH. Everything else is **LOW**.

**Ask only HIGH decisions.** Order them by importance — scope, then contracts and data, then architecture, then the rest — and ask at most **3** per sitting, each with its options and the recommendation `ask-human` asks for. In past runs no high-impact item after the third of a question was ever changed by the owner, while each extra item cost reading time. Put any further HIGH decision in the same sitting under "will apply unless you object", each with its recommendation; never open another sitting for them, because the sitting, not the item, is what the user pays for.

**Take LOW decisions yourself.** Choose the recommended option and record it as a one-line assumption with its reason; the plan approval lists them, so the user can veto any there. In past runs 81 % of low-impact items were accepted exactly as recommended, so asking them only delayed the run.

**Facts are never questions.** What the code, its history, its documents, the conventions or the systems the `tools` action reads can answer is yours to find; an infrastructure or access problem is yours to diagnose and report. In past runs more than a quarter of the questions were facts the agent could have looked up.

Lessons that still hold:

- Map the decisions as a tree. A HIGH decision that another open one could make moot waits for the answer to that one, and if that would need a further sitting, recommend for both at once instead.
- A conflict between the request and a repository rule or a design anti-pattern goes first, with the compliant option as the recommendation, because only the rule's owner can waive it.
- The work branch name is never a question.
- In past runs the recommendation leaned to the strongest guarantee (a migration, a persisted state) when the repository's existing behaviour was enough. Recommend the smallest option consistent with how the repository already behaves, and say what the heavier one would cost.
- The grilling is done when nothing HIGH is open and every LOW choice is recorded as an assumption; the user's approval of the final plan confirms the shared understanding.
