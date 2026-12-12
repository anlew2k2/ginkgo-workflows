# Handover

Deliver the reviewed output to its receiver through the channel the confirmed plan names. The final output is in the working folder, at the paths the result of `check` lists (or `do`, when check changed nothing).

- Perform only the handover actions the confirmed plan lists; the user's confirmation in the transcript is the authority for them. Do nothing that the plan does not list.
- Record each handover action with its evidence (a link, a message id, a published location).
- For each repository, push the work branch and open the pull request when the plan lists them, following the repository's contribution rules, and record the links.
- When nothing needs handing over beyond that, return NO_OP with the reason.
