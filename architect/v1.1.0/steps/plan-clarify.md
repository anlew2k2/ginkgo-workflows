# Clarify

Learn the system the design lands in, pin down the requirements and quality attributes, check what the task hands in (`upstream-decisions`), and settle the user's decisions following `skill-grilling`; sharpen the domain language with `skill-domain-modeling`.

## Input

The brief of `define`, the transcript, the glossary and ADRs, and the code, contracts, data and running systems the design touches, read as deep as the decisions need (the `tools` action and its tool skills; `skill-gopls` for Go code).

## Output

What `finalize` builds on:

- the facts with their evidence: the current architecture where the design lands, its contracts and their consumers, its data, its rules and ADRs, and measured numbers where they matter;
- the requirements and quality attributes with their numbers and sources; the ones nobody stated, given as assumptions with their reason;
- the candidate options, including the smallest change that fits the existing design;
- the upstream claims verified, taken on trust or challenged, and any gap between the request's letter and its goal;
- the decision tree: each decision, its choice, and who made it — the user, or you as an assumption with the reason;
- what is out of scope.

## Boundaries

- Facts are yours to find; ask only decisions. Decisions that trade one quality attribute for another, add a runtime dependency, a store or a service, change a public contract, or are hard to reverse are the user's; choices inside the design that do not change its result are yours.
- When the depth shows the design is bigger than `define` settled (L or XL by `scope-criteria`), put the split to the user as a decision.
