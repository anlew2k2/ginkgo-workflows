# Developer

Takes a software task (feature, bugfix, refactor, chore, docs or investigation) through five stages of two steps each: a light first look that checks the authority to do it and suggests a breakdown when it is too big, a grilling that settles every decision and a final plan the user approves, a test-first build with an independent code review, a real run and a release review, and a pull request the user merges.

v2.11.1 makes every `S1` finding name which `S1` case of the review protocol it is, and classes a finding that fits none as `S2`. In the review evaluation a re-review sometimes blocked on a detail the fix had added that no `S1` case covers, costing a fix round; with the case named it passed, and a real `S1` the fix introduced was still blocked.

v2.11.0 adopts the review protocol shared by every role (`review-protocol`), because three of ten failed runs were review loops that never converged: findings keep one id for life in a ledger every review result carries; one severity test — would the reader build, decide or ship the wrong thing — sets `S1` (blocks), `S2` (should fix) or `S3` (follow-up), and the lenses only say where to look; later rounds review only open findings, the fix and its regressions; the fixer may dispute a finding with evidence; at most two fix rounds per stage, fewer on no progress, after which the user decides on the residual `S1` findings instead of the run failing; the release review continues the code review's ledger instead of reviewing the code again; `ask-human` never asks again what the transcript or `upstream.md` settles. A broken rule of a coding-convention skill no longer blocks by itself: the protocol sets its severity. It needs a server with API 3.3 or later; run it from a registry whose `developer.current` is `v2.11.0`.

v2.10.0 keeps the flow of v2.9.2. v2.9.2 keeps the flow of v2.8.1 — one agent session for the whole run, the code review and the release review in sessions of their own — and gives the agent, as fixed skills, the practices that fix the common failure modes of coding agents: grilling to align before building, a shared domain language (`GLOSSARY.md` and ADRs), test-driven development at agreed seams, a loop-first diagnosis of bugs, and a vocabulary for deep modules; the specification takes the problem, solution, user stories, design and testing decisions shape. It also gives the agent the command-line tools of the infrastructure — `psql`, `redis-cli`, `gh`, `hurl`, `gopls`, the `chrome-devtools` browser CLI, `kubectl`, `gcloud`, `acli` — each a fixed skill holding what is easy to get wrong, under one policy (`tools`): reads are free, writes are free only on what the run started, and anything else is an outward action the approved plan must list. Fixed skills give what the agent cannot know or easily gets wrong — this workflow's contracts, tool pitfalls, lessons from past runs — and leave general engineering to the agent. Lessons from the v2.8.1 runs: the full baseline suite runs once, in `check`; the release review reuses the test evidence; the handover report is about a page. v2.9.2, from the first v2.9 runs: a review reports every finding in one pass and a round after a fix looks at the fix; a test gap blocks only for an acceptance criterion's main behaviour; new tests that involve timing are run several times before review. v2.10.0 checks what the task hands in instead of executing it unexamined (`upstream-decisions`: verify in proportion to impact, challenge a wrong decision with evidence as a question in `plan`, never change it silently), and handles task dependencies: a dependency's run ends with an open pull request, so `define` reads what each dependency delivered (`upstream.md`, server API 3.3) and the Git plan bases the work on a merged dependency, on its unmerged head as a stacked branch, or waits for the merge. Prompts list the fixed skills by scope (worker 9c9f568) instead of inlining them.

## Stages

1. `define` — `understand`: what is asked, whether it is doable and needed, its rough size, and the authority to do exactly that, without digging into the code. `breakdown`: sizes it by the breakdown criteria; an L or XL task gets a suggested breakdown for the user to decide; otherwise a clarified brief goes to `plan`. Not needed, an approved breakdown, or a rule or authority block ends the run here.
2. `plan` — `clarify`: reads the code and the systems it touches in depth, grills the user until the design tree is settled, and sharpens the domain language; a bug gets a red-capable reproduction and a confirmed root cause first. `finalize`: the specification (problem, solution, user stories, modules and interfaces, test seams, acceptance criteria), the slices and how each criterion is proven, the Git plan with the pull request target, the preflight, and the user's approval. An investigation ends here with its findings report.
3. `do` — `implement`: every slice test-first at the agreed seams, one commit per slice, glossary terms and ADRs written as approved, then the repository's verification. `review`, in a session of its own: correctness against the specification, tests, maintainability with design and code smells, conventions; deepening opportunities as follow-ups; an `S1` finding opens a fix round, at most two, then the user decides.
4. `check` — `test`: the full verification on head and base, and each acceptance criterion exercised for real with the tools (HTTP, browser, data). `release`, in a session of its own: ready to release or not, against the specification in substance, the rules, the contracts, the authority and the release risk, continuing the code review's ledger; at most two fix rounds, then the user decides.
5. `deliver` — `handover`: pushes the work branch once, opens a pull request into the base branch, and writes the short report the user reviews before merging.

## Asking the user

`define` asks only when the run cannot go on without the user and to decide a suggested breakdown. `plan` asks in grilling rounds and always for the approval of the final plan, which also approves the test seams, the glossary terms and ADRs, and every outward action. After the approval nothing is asked again, unless the approved scope must change or a review cannot close its `S1` findings within two fix rounds.

## Git

Ginkgo does no Git. The steps clone the repository inside the run's working folder, work on the branch the plan names, commit per slice and per fix round following the repository's conventions, and deliver by pushing that branch and opening a pull request. The user reviews and merges.

## Actions

Contracts of this workflow:

- `ask-human` — how to put decisions to the user; "yes all" accepts every recommendation.
- `upstream-decisions` — the decisions and facts the task hands in are claims to verify and, when wrong, to challenge.
- `breakdown-criteria` — sizes S, M, L and XL, the split rules, the hand-off of each child, and the Split block.
- `specify` — the shape of the specification.
- `work-item` — the boundaries of building one piece of the approved plan.
- `tools` — what the agent may read and write with the infrastructure tools.
- `review-protocol`, shared by every role, with the lenses `review-correctness`, `review-tests`, `review-maintainability` — finding ids and the ledger, severities, rounds and escalation; each lens says where to look.
- `evidence` — what counts as evidence.

Fixed skills (`skill-*`), each opening with its scope:

- Practice: `skill-grilling`, `skill-domain-modeling`, `skill-tdd`, `skill-diagnosing-bugs`, `skill-codebase-design`.
- Coding conventions: `skill-go-convention`, `skill-go-structure`, `skill-node-convention`, `skill-node-structure`, `skill-react-convention`, `skill-react-structure`, applied to the stacks a change touches.
- Tools: `skill-postgres`, `skill-redis`, `skill-github`, `skill-hurl`, `skill-gopls`, `skill-browser`, `skill-kubectl`, `skill-gcloud`, `skill-atlassian`, applied to the systems a change touches.

