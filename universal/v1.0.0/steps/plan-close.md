# Plan close

Consolidate the specification and the plan into one complete document, ask the user to confirm it, and settle the workspace once it is confirmed. Later stages read only this result, so write everything in full.

**Check for black boxes.** Before asking, check that:

1. every work item serves at least one acceptance criterion, and every criterion is served;
2. every acceptance criterion has a concrete way to be verified;
3. every irreversible or outward action is listed;
4. nothing says "to be found out later" or "depending on the situation";
5. preflight passed, or each failed check is put to the user below.

Fix what you can from the step results; add a focused step when something needs more work.

**Confirmation.** The confirmation always happens. When the transcript does not yet hold the user's confirmation of this version, ask for it following the `ask-human` action. Present, in this order:

- the goal, the in-scope and out-of-scope lists, and the acceptance criteria;
- the chosen approach and why;
- the work items in order, and how each acceptance criterion will be verified;
- the irreversible and outward actions the confirmation authorizes;
- the repositories that will change;
- the assumptions, the risks and the preflight results, with any decision or grant the user must give.

Ask the user to confirm, or to say what to change. When the user asks for changes, revise the plan (adding a focused step when needed) and ask again with the revised version.

**After the confirmation.** Write the confirmed specification and plan in full, noting that the user confirmed them. Then settle the workspace: every repository the work items change, each with its base branch, and one integration branch name. A task that changes no repository has no workspace.
