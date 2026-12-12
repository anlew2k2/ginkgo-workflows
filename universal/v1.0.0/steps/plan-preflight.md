# Preflight

Check for blockers before anything is done for real. Read the plan in the result of `detail`. Check, do not perform: change nothing outside your own working area.

- **Access:** try read access to every tool, system, repository and data source the plan uses, and confirm that the write and outward actions the plan needs are available to you (for example the credentials or permissions exist), without performing them.
- **External dependencies:** check that what the plan relies on from others exists and is ready.
- **Ethics and law:** screen for personal data, copyright and licences, consent, confidentiality and the policies of the place where the work happens.

Report each check with its evidence. For each check that fails, say whether the plan can avoid it (and how) or whether the user must decide or grant something at the confirmation. When the task has nothing to check, return NO_OP with the reason.
