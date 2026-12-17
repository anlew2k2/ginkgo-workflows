# Specify (action)

Write the specification so that anyone reading it would build the same change, and so that `check` can prove it. Describe behaviour and decisions rather than file paths or code, so it stays true while the code changes. Use the project's glossary language and respect its ADRs (`skill-domain-modeling`). Follow the user's answers in the transcript.

Shape (from `to-spec`, mattpocock/skills at commit 61703f8, MIT), proportionate to the change — about a page for a small, low-risk one:

- **Problem statement:** the problem from the point of view of the people who have it.
- **Solution:** the solution from their point of view, in a few sentences.
- **User stories:** a numbered list, "As an <actor>, I want <feature>, so that <benefit>", covering every behaviour added or changed, edge and error cases included.
- **Implementation decisions:** the modules built or changed and their interfaces (`skill-codebase-design` vocabulary); contracts and their compatibility; data, schema and migrations; architectural decisions; glossary terms and ADRs this change adds. No file paths or code snippets, except a snippet that encodes a decision more precisely than prose (a state machine, a schema, a type shape).
- **Testing decisions:** what makes a good test here (external behaviour only), the seams under test — existing seams before new ones, the highest seam possible, as few as possible — each with what it catches and what it misses, and the prior art in the repository's tests.
- **Acceptance criteria:** numbered (`AC1`, `AC2`, …), behavioural and testable; for a bugfix, the minimised reproduction that must fail before and pass after.
- **Out of scope**, and every **assumption** made for the user with its risk.

Lessons from past runs: when the change wraps or replaces a standard parser, encoder or validator, list that library's limits and how the change treats each; when the task is about speed or scale, measure at three or more sizes including one beyond the target, and say which numbers block delivery.
