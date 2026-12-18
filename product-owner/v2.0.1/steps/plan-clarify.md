# Clarify

Learn the product the request touches, verify what the task hands in, and settle every product decision with the user, following `skill-grilling`; sharpen the domain language with `skill-domain-modeling`.

## Input

The brief of `define`, the transcript, the glossary and ADRs, and the product as deep as the decisions need: code, API contracts, data (read with the `tools` action and its tool skills), screens (`skill-browser`), tickets and documents the task links.

## Output

What `finalize` builds on:

- the facts with their evidence: how the product behaves today, which data and interfaces exist, who the users are and what they do now;
- the upstream claims verified, taken on trust or challenged (`upstream-decisions`), and any gap between the request's letter and its goal;
- the decision tree: each product decision, its choice, and who made it — the user, or you as an assumption with the reason;
- the dependencies on what does not exist yet, the glossary terms resolved, and what is out of scope.

## Boundaries

- Facts are yours to find; ask the user only decisions. Scope, priorities, business rules and permissions are product decisions: never settle one silently. Wording and structure of the PRD are yours.
- When the depth shows the request is bigger than `define` settled (L or XL by `scope-criteria`, not already accepted as one PRD), put the split to the user as a decision.
