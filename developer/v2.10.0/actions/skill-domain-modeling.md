# Domain modeling (fixed skill)

Applies to: the project's domain language — read in every step, sharpened in `plan`, written to the repository in `do`.

A shared language lets the user, the agent and the code say in one word what otherwise takes twenty: results get shorter, names consistent, the code easier to navigate. Past reports ran to ten thousand characters.

**Where it lives.** By convention `GLOSSARY.md` at the root and decisions in `docs/adr/0001-slug.md`, numbered upward; a `GLOSSARY-MAP.md` points to per-context glossaries in a repository with several contexts. When the repository already keeps its vocabulary or decisions elsewhere (an ERD, a spec folder), extend that instead of creating a second home. Create files only when there is something to write. ADRs in the area record decisions not to re-litigate.

**In `plan`.** When the request uses a term that conflicts with the glossary, is vague or overloaded, or describes behaviour the code contradicts, settle it with the user in the grilling; edge-case scenarios are a good way to find where two concepts meet. Record the resolved terms and the ADRs worth writing in your result, so `finalize` puts them in the plan for approval — the repository does not change before `do`.

**Glossary entries.** A term in bold, one or two sentences on what it is (not what it does), and the words to avoid for it (`_Avoid_: purchase, transaction`). Only terms specific to this project, no implementation details: the glossary is not a spec.

**ADRs.** Worth writing only when the decision is hard to reverse, would surprise a future reader, and came from a real trade-off; otherwise the code says enough. One paragraph is usually enough: context, decision, why. When a decision is replaced, the new ADR names the old approach as a considered option and the old ADR is deleted (Git keeps it).
