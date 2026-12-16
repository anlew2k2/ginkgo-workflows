# Specify (action)

Write the specification so that anyone reading it would build the same change, and so that `check` can prove it. Describe behaviour and decisions rather than file paths or code, so it stays true while the code changes. Follow the user's answers in the transcript.

It covers the problem from the point of view of the people who have it, the solution in a few sentences, user stories for every behaviour added or changed (edge and error cases included), the implementation and testing decisions that matter (contracts and their compatibility, data and migrations, the test seam), what is out of scope, numbered acceptance criteria (`AC1`, `AC2`, …) that are behavioural and testable — for a bugfix, the reproduction that must fail before and pass after — and every assumption made for the user, with the risks.

Lessons from past runs: when the change wraps or replaces a standard parser, encoder or validator, list that library's limits and how the change treats each; when the task is about speed or scale, measure at three or more sizes including one beyond the target, and say which numbers block delivery.

Keep it proportionate: about a page for a small, low-risk change.
