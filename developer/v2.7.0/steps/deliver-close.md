# Deliver close

Your result is what the user receives and reads before merging. Write it from the stage results and the result of `handover`:

- **Summary:** the change in one or two sentences, and where it is: repository, branch, head commit, and how to check it out.
- **Acceptance:** each acceptance criterion with its evidence.
- **Evidence:** before and after — the reproduction or behaviour before the change and after it, and the verification commands with their results.
- **Merge danger:** whether merging is a one-way or a two-way door (can it be reverted cleanly?), and the blast radius: what it touches (contracts, data, migrations, other services) and who is affected.
- **Review notes:** the code review findings and how they were resolved; the open `non-blocking` findings.
- **Deviations, assumptions and follow-ups:** every deviation from the confirmed plan, every assumption made for the user, every follow-up.

Keep it short and point to commits and files instead of copying them. Do not push or change anything: `handover` is the only step that pushes.

Then check the definition of done:

1. every acceptance criterion is met, with evidence;
2. no `blocking` finding is open;
3. nothing was done outside the confirmed scope, and no action was taken that the plan did not list;
4. the work branch is on `origin` at the checked head commit, and the code reviews passed;
5. the result lists the deviations, follow-ups and assumptions;
6. the stage results, read together, let someone new understand the task.

When an item fails, state it plainly in the result. End with the lessons worth keeping for future tasks, when there are any: a deviation from the plan, a fix round, something the specification did not foresee, a review finding that keeps coming back.

When an earlier stage concluded that the task is not needed, must be split, or already delivered its findings report, report that conclusion with its evidence instead.
