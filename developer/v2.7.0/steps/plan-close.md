# Plan close

Consolidate the specification and the plan into one complete document, and ask the user to confirm it. Later stages read only this result, so write everything in full.

**Check for black boxes.** Before asking, check that:

1. every slice serves at least one acceptance criterion, and every criterion is served;
2. every acceptance criterion has a concrete way to be verified;
3. every irreversible or outward action is listed;
4. nothing says "to be found out later" or "depending on the situation";
5. preflight passed, or each failed check is put to the user below;
6. no slice pushes or delivers: the push happens only in `deliver.handover`, after `check`;
7. nothing narrows, exempts or reinterprets a repository rule without its owner's confirmation in the transcript.

Fix what you can from the step results; add a focused step when something needs more work.

**Confirmation.** The confirmation always happens. When the transcript does not yet hold the user's confirmation of this plan version (an earlier run's confirmation only carries over if this plan matches its confirmed scope, slices, and outward actions without material changes), ask for it following the `ask-human` action. Present, in this order:

- the goal, the in-scope and out-of-scope lists, and the acceptance criteria;
- the chosen approach and why;
- the slices in order with their test seams, and how each acceptance criterion will be verified (tests, verification tier, real run);
- the Git plan: repository, base, work branch, commit convention (one commit per slice, plus a commit per fix round from the reviews), delivery by pushing the branch once, in `deliver`;
- the irreversible and outward actions the confirmation authorizes;
- the assumptions, the risks and the preflight results, with any decision or grant the user must give.

Ask the user to confirm, or to say what to change. When the user asks for changes, revise the plan (adding a focused step when needed) and ask again with the revised version.

**After the confirmation.** Write the confirmed specification and plan in full, noting that the user confirmed them.
