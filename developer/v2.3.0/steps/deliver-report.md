# Report

Write the report the user reads before merging, from the stage results and the result of `handover`:

- **Summary:** the change in one or two sentences, and where it is: repository, branch, head commit, and how to check it out.
- **Acceptance:** each acceptance criterion with its evidence.
- **Evidence:** before and after — the reproduction or behaviour before the change and after it, and the verification commands with their results.
- **Merge danger:** whether merging is a one-way or a two-way door (can it be reverted cleanly?), and the blast radius: what it touches (contracts, data, migrations, other services) and who is affected.
- **Review notes:** the code review findings and how they were resolved; the open `non-blocking` findings.
- **Deviations, assumptions and follow-ups:** every deviation from the confirmed plan, every assumption made for the user, every follow-up.

Keep it short and point to commits and files instead of copying them.
