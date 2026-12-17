# Developer

Takes a software task (feature, bugfix, refactor, chore, docs or investigation) through five stages of two steps each: a light first look that checks the authority to do it and suggests a breakdown when it is too big, a grilling that settles every decision and a final plan the user approves, a test-first build with an independent code review, a real run and a release review, and a pull request the user merges.

v2.9.0 keeps the flow of v2.8.1 — one agent session for the whole run, the code review and the release review in sessions of their own — and adopts, as fixed skills, the engineering practices of Matt Pocock's skills (mattpocock/skills at commit 61703f8, MIT licence) that fix the common failure modes of coding agents: grilling to align before building, domain modeling for a shared language (`GLOSSARY.md` and ADRs), test-driven development at agreed seams, a loop-first discipline for diagnosing bugs, codebase design for deep modules, the to-spec shape of the specification, and a code-smell baseline in the review. It also gives the agent the command-line tools of the infrastructure, each as a fixed skill under one policy (`tools`): `psql`, `redis-cli`, `gh`, `hurl`, `gopls`, the `chrome-devtools` browser CLI, `kubectl`, `gcloud` and `acli`. Reads are free, writes are free only on what the run started, and anything else is an outward action the approved plan must list. Lessons from the v2.8.1 runs: the full baseline suite runs once, in `check`, not again in `plan`; the release review reuses the test evidence; the handover report is about a page. It needs a server with API 3.2 or later; run it from a registry whose `developer.current` is `v2.9.0`.

## Stages

1. `define` — `understand`: what is asked, whether it is doable and needed, its rough size, and the authority to do exactly that, without digging into the code. `breakdown`: sizes it by the breakdown criteria; an L or XL task gets a suggested breakdown for the user to decide; otherwise a clarified brief goes to `plan`. Not needed, an approved breakdown, or a rule or authority block ends the run here.
2. `plan` — `clarify`: reads the code and the systems it touches in depth, grills the user until the design tree is settled, and sharpens the domain language; a bug gets a red-capable reproduction and a confirmed root cause first. `finalize`: the specification (problem, solution, user stories, modules and interfaces, test seams, acceptance criteria), the slices and how each criterion is proven, the Git plan with the pull request target, the preflight, and the user's approval. An investigation ends here with its findings report.
3. `do` — `implement`: every slice test-first at the agreed seams, one commit per slice, glossary terms and ADRs written as approved, then the repository's verification. `review`, in a session of its own: correctness against the specification, tests, maintainability with design and code smells, conventions; deepening opportunities as follow-ups; `blocking` findings open up to three fix rounds.
4. `check` — `test`: the full verification on head and base, and each acceptance criterion exercised for real with the tools (HTTP, browser, data). `release`, in a session of its own: ready to release or not, against the specification in substance, the rules, the contracts, the authority and the release risk; up to three fix rounds.
5. `deliver` — `handover`: pushes the work branch once, opens a pull request into the base branch, and writes the short report the user reviews before merging.

## Asking the user

`define` asks only when the run cannot go on without the user and to decide a suggested breakdown. `plan` asks in grilling rounds and always for the approval of the final plan, which also approves the test seams, the glossary terms and ADRs, and every outward action. After the approval nothing is asked again, unless the approved scope must change.

## Git

Ginkgo does no Git. The steps clone the repository inside the run's working folder, work on the branch the plan names, commit per slice and per fix round following the repository's conventions, and deliver by pushing that branch and opening a pull request. The user reviews and merges.

## Actions

Contracts of this workflow:

- `ask-human` — how to put decisions to the user; "yes all" accepts every recommendation.
- `breakdown-criteria` — sizes S, M, L and XL, the split rules, the hand-off of each child, and the Split block.
- `specify` — the shape of the specification.
- `work-item` — the boundaries of building one piece of the approved plan.
- `tools` — what the agent may read and write with the infrastructure tools.
- `review-protocol` with the lenses `review-correctness`, `review-tests`, `review-maintainability` — how to review, severities, and what each lens judges.
- `evidence` — what counts as evidence.

Fixed skills (`skill-*`), each opening with its scope and source:

- Practice: `skill-grilling`, `skill-domain-modeling`, `skill-tdd`, `skill-diagnosing-bugs`, `skill-codebase-design` (from mattpocock/skills).
- Coding conventions: `skill-go-convention`, `skill-go-structure`, `skill-node-convention`, `skill-node-structure`, `skill-react-convention`, `skill-react-structure`, applied to the stacks a change touches.
- Tools: `skill-postgres`, `skill-redis`, `skill-github`, `skill-hurl`, `skill-gopls`, `skill-browser`, `skill-kubectl`, `skill-gcloud`, `skill-atlassian`, applied to the systems a change touches.

## Third-party notice

`skill-grilling`, `skill-domain-modeling`, `skill-tdd`, `skill-diagnosing-bugs`, `skill-codebase-design`, and parts of `specify` and the review lenses are adapted from mattpocock/skills (commit 61703f8), under this licence:

```text
MIT License

Copyright (c) 2026 Matt Pocock

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
