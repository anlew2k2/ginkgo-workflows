# Clarify

Settle with the user every decision that changes the result, following the `skill-grilling` fixed skill, and sharpen the domain language as you go with `skill-domain-modeling`.

## Input

The brief of `define`, the transcript, the glossary and ADRs, and the code, read as deep as the decisions need. The `tools` action and its tool fixed skills let you read the systems the change touches (databases, caches, HTTP services, browsers, clusters, CI) for facts the code cannot give.

## Output

What `finalize` builds on: the upstream claims verified, taken on trust or challenged (`upstream-decisions`), with a challenged one put to the user as a decision; the decision tree (each decision, its choice, and who made it — the user, or you as an assumption with the reason), the facts it rests on with their evidence, the glossary terms resolved and the ADRs worth writing, and what is out of scope. When the depth shows the work is bigger than the scope `define` settled (L or XL by the `breakdown-criteria` action, and not already accepted by the user as one run), that conclusion with its evidence and a recommended breakdown, as a decision for the user: split, or keep one run when one repository can deliver it. Work found to need more than one repository is always this decision, whatever was accepted in `define`, because one run delivers one repository.

## Boundaries

- What the code, its history or its documents can answer is yours to answer, not the user's.
- For a bugfix or a performance regression, diagnose it here with `skill-diagnosing-bugs`: the output includes the red-capable command with its output, the minimised reproduction, the ranked hypotheses, the confirmed root cause and every other place the same cause reaches — a past run proposed fixing one parameter while the same cause broke every other one. When reproducing needs access or data only the user has, ask for it.
