# Clarify

Settle every decision that changes the result, following the `skill-decision-grilling` fixed skill, and sharpen the domain language as you go with `skill-domain-modeling`. The end of this step is the run's decision gate: the user is asked here only when a HIGH decision is open.

## Input

The brief of `define`, the transcript, `owner-defaults`, the glossary and ADRs, and the code, read as deep as the decisions need. The `tools` action and its tool fixed skills let you read the systems the change touches (databases, caches, HTTP services, browsers, clusters, CI) for facts the code cannot give.

## Output

What `finalize` builds on: the upstream claims verified, taken on trust or challenged (`upstream-decisions`), with a challenged one treated as a HIGH decision; the decision tree — each decision classified HIGH or LOW, its choice, and who made it: the user, the task, or you as an assumption with the reason; the facts it rests on with their evidence; the glossary terms resolved and the ADRs worth writing; and what is out of scope.

- **HIGH decisions open:** one question to the user, as `skill-decision-grilling` shapes it — at most three asked, the rest under "will apply unless you object". The answer arrives in the transcript; record it in the tree. The gate opens once per run: a HIGH decision the answer opens goes to the approval in `finalize` as a decision, and anything LOW becomes an assumption.
- **No HIGH decision open:** no question; the tree with its assumptions goes to `finalize`, and the plan approval is the run's only sitting.
- **Scope grows within the repository:** that is a HIGH scope decision for the gate, not a resize; the run sizes and splits nothing.
- **More than one repository:** when the depth shows the work must change another repository, say which and why, with the evidence; `finalize` ends the run with that limit, and the client splits the task with the server's breakdown guide.

## Boundaries

- What the code, its history or its documents can answer is yours to answer, not the user's, and so are infrastructure and access problems (`owner-defaults`).
- For a bugfix or a performance regression, diagnose it here with `skill-diagnosing-bugs`: the output includes the red-capable command with its output, the minimised reproduction, the ranked hypotheses, the confirmed root cause and every other place the same cause reaches — a past run proposed fixing one parameter while the same cause broke every other one. When reproducing needs access or data only the user has, ask for it, in the same question as the HIGH decisions.
