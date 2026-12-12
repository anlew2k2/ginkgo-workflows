# Handover

Deliver the reviewed output to its receiver through the channel the confirmed plan names. The latest version of the output is in the result of `check` (or of `do` when check changed nothing).

- Perform only the handover actions the confirmed plan lists; the user's confirmation in the transcript is the authority for them. Do nothing that the plan does not list.
- Record each handover action with its evidence (a link, a message id, a published location).
- Code in repositories is delivered on its integration branch without any action of yours; do not open pull requests.
- When nothing needs handing over beyond that, return NO_OP with the reason.
