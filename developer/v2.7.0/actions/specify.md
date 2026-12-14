# Specify (action)

Write the specification from the task, the earlier results of this stage and the transcript. Where an answer in the transcript changes something, follow the answer. Describe behaviour and decisions, not file paths or code, so the specification stays true while the code changes.

- **Problem statement:** the problem from the point of view of the people who have it.
- **Solution:** the change in a few sentences.
- **User stories:** numbered, "As a <actor>, I want <capability>, so that <benefit>", covering every behaviour the change adds or alters, including the edge and error cases.
- **Implementation decisions:** the modules that change and their interfaces, contracts (API, events, schema, configuration) and their compatibility, data and migrations, architectural choices.
- **Library limits:** when the change wraps, replaces or re-implements a parser, encoder, validator or similar from the standard library or a framework, list that library's limits and settings that apply (counts, sizes, configuration such as environment switches) and how the change treats each.
- **Testing decisions:** what good tests look like here (behaviour through public interfaces, not implementation details); the test seam, as high as possible and ideally one; which modules get tested; similar tests already in the repository.
- **Performance criteria** (when the task is about speed or scale): measure at three or more sizes, including one beyond the target, so a cheap or saturated small point cannot decide alone; state which numbers block delivery and which are indicative, and the tolerance.
- **Out of scope:** what this change will not do, written out explicitly, including nearby things a reader might expect.
- **Acceptance criteria:** numbered (`AC1`, `AC2`, …), behavioural, complete and testable, each traced to user stories. For a bugfix, the reproduction that must fail before and pass after.
- **Assumptions, risks and opportunities:** every choice made for the user with its reason; what could make the change wrong; opportunities outside the scope are follow-ups.

Keep the specification proportionate: a small, low-risk change gets a short specification (about a page), a large or risky one gets the depth it needs.

When the task is not needed or must be split, write that conclusion and its evidence instead of a specification. When `assess` concludes the task is a read-only investigation deliverable in `define`, write the complete, evidence-backed findings report and explicit out-of-scope boundaries here.
