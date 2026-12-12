# Detail

Turn the chosen approach into a plan with no black box. Read the specification, the result of `approach` and the transcript.

- **Work items**, numbered and in the order they will run, one at a time. For each: what to do; where (files, systems, documents, channels, and the repository when one changes); with which tools or method; the output it produces; the items it depends on; the acceptance criteria it serves. Keep each item small enough for one focused session.
- **Traceability:** every work item serves at least one acceptance criterion, and every acceptance criterion is served by at least one work item.
- **Verification:** for each acceptance criterion, how it will be verified (a command, a procedure, a measurement, or who judges it and against what) and the evidence expected.
- **Irreversible and outward actions:** list every action that cannot be undone or that reaches outside (publishing, sending, deploying, deleting, spending, committing on behalf of someone), with the item that performs it. The user's confirmation of the plan authorizes exactly these.
- **Repositories:** every repository the work items change, and for each: how it gets into your working folder (a clone or a worktree there, never the user's own checkout), the branch the work goes on (following the repository's branch naming), how commits are written, and how the change is delivered (push, pull request) under the repository's contribution rules. Pushing and opening a pull request are outward actions. None when no repository changes.
- **Risks:** each risk from the specification with its treatment.
- **Budget:** the expected effort of each item.

Write no "to be found out later" and no "depending on the situation": settle each such point now, or list it as a question for the confirmation.
