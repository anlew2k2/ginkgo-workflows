# Brief

Close `define`: hand `plan` the brief it starts from, or end the run when the work is not needed or cannot go on.

## Input

The result of `understand`, the transcript, `owner-defaults` and `skill-decision-grilling`.

## Output

One of:

- **The brief for `plan`:** the request and its type, the scope and the one repository it changes, the authority found and the outward actions it grants, the dependencies and the base they leave, the upstream decisions to verify, the open points, and what is out of scope so far. The stage closes as passed.
- **Not needed:** the evidence that the behaviour already exists or the request is moot, and the next step for the user; the stage closes and the run finishes.
- **More than one repository:** which repositories and why each must change, and that the client splits the task into one task per repository with the server's breakdown guide; the stage closes and the run finishes, because one run delivers one branch in one repository.
- **Blocked:** missing authority, access the run truly lacks after diagnosing it, a repository rule only its owner can waive, or a request too ambiguous to classify. Ask the user, following `skill-decision-grilling`, with the diagnosis and the options; when the user cannot unblock it, the stage closes and the run finishes with that limit stated.

## Boundaries

Use what `understand` found; do not dig into the code. Do not size or split the task. Anything else open is a point for `plan`, not a question here: earlier versions stopped for the owner three to four times per run, starting in `define`, while one sitting for the HIGH decisions and one for the approval are enough.
