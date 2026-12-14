# Define close

Write the specification in full in your result, because later stages read only this result: the task restated, the facts and their evidence, the capability assessment, the settled decisions and assumptions, and the specification.

Check it against this list:

1. The goal and its use fit in one or two sentences.
2. The out-of-scope list is written out.
3. Every acceptance criterion is verifiable; a judgment-based one names who judges it and against what.
4. Every assumption is listed, so that the user sees it at the plan confirmation.
5. No "to be decided" remains, and no open question that would change the result.
6. Someone else reading this specification would produce the same result.

**Size and split.** A task assessed as L or XL must be split; an M or S is never split. When the conclusion is must be split, check the **Split** block of `assess` (or its latest re-split) against these rules:

1. `parent_size` is `L` or `XL`, and matches the size the assessment decided.
2. An XL has 2–8 children, all `L`. An L has 2–8 children (2–6 preferred), all `M` or `S`; a single child only when this L is itself a branch of an XL tree. Never an XL child of size M or S, never mixed child sizes.
3. Every `depends_on` names a sibling id, and the children form no cycle. For an L, the longest dependency chain has at most 3 children, and the prefactor or shared-seam child comes first.
4. The proposed child briefs follow the hand-off rules of `assess`: an L child of an XL carries no M/S list, slices, schema or internal design; an M/S child of an L stands alone (repository, base, acceptance criteria, verification tier, artifacts from its dependencies).

When a rule fails, add one focused re-split step (with the action `evidence`) that fixes exactly the failed rules and writes a corrected Split block, then close again. When the second Split block still fails, report the failed rules plainly with the split in your result instead of a valid proposal.

When an item fails, add a focused step that settles it: a clarify step that asks the user (with the actions `clarify` and `ask-human`), or a specify step that fixes the specification (with the action `specify`). When `assess` added no node, the specification items do not apply: the result of `assess` is the conclusion. End the run here when the task is not needed, must be split, or is a read-only investigation whose verified findings report is complete in the `specify` node: close the stage as having nothing to do and finish the run, so no later stage runs. Your result is then what the user receives: write the conclusion or findings report first, then its evidence and reasoning, the recommended next step (for a split, the proposed tasks with their sizes, briefs and dependency order, and the reminder that the client starts only fully split leaf tasks), and any follow-up.
