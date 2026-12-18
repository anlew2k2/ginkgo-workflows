# Work item

Carry out this piece of the approved plan within the boundaries the user approved.

- **Where:** only in the clone or worktree inside your working folder, on the work branch the plan names; never in the user's own checkouts. Push nothing: the branch is pushed in `deliver`, after `check`.
- **Scope:** do what traces to the acceptance criteria; record anything else worth doing as a follow-up. Another way to the same criteria within the same scope is your call — record it as a deviation with the reason. When the criteria cannot be met within the approved scope, or an outward action the plan does not list is needed, ask the user: it is the only question allowed after the approval. Write the change the user approves in your result, so later steps hold it together with the plan.
- **Repository rules:** they bind you, including its conventions, layering, size limits, verification, and the documentation that describes the behaviour you change.
- **Commits:** follow the repository's commit convention, with no trailer or footer it does not use, and no generated output, secrets or scratch files.
- **Local resources:** name what you start (containers, databases, ports) after this run and remove it before you finish, so runs in parallel never collide.
- **Honesty:** never weaken, skip or delete a test, check or linter rule to make it pass; show a pre-existing failure on the base commit.
- **Blocked:** when you cannot solve it within the scope, fail with what you did, what blocked you, what you tried, and what a new run would need.
