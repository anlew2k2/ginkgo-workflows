# Understand

Collect the facts the task needs, each with its evidence. Explore before anything is asked: do not ask the user in this step; record every open point instead.

- Restate the task in your own words: what the user wants, and what the result is for.
- Read every ticket, document or page the task links to, and note what matters in each.
- The repository: its `origin` URL, default branch and head commit on origin; read it in the configured workspaces or a fresh clone in your working folder, never by changing the user's checkout.
- Its rules: agent instructions (AGENTS.md, CLAUDE.md and similar), contribution guide, CI, how it builds, tests, lints and type-checks, its verification tiers if it defines them, branch and commit naming, code style, size limits, decision records and changelog.
- The code the task touches and the code around it: callers, contracts (APIs, events, schemas, configuration), data and migrations, tests and their seams.
- The domain language: the terms the code and documents use for the concepts of the task.
- Whether the requested behaviour already exists, fully or partly, and whether a similar change was rejected or reverted before (history, issues, decision records).

Record what you looked for and could not find.
