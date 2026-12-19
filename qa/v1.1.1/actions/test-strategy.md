# Test strategy (action)

The strategy decides where testing effort goes; write it so that another engineer would test the same things for the same reasons, and so that `check` can prove each criterion. Proportionate: about a page for a small target.

- **Target:** what is under test — repository, base commit, the branch or pull request when it is another run's change, the interfaces it exposes — and what is explicitly not.
- **Risks:** a ranked list of what could go wrong for the people who use the system (wrong results, lost or corrupted data, races, security, contracts, performance, accessibility), each with its likelihood and impact and the evidence behind the ranking: the change's diff, defect history, complexity, what the existing tests already cover and what they miss.
- **Coverage map:** for each top risk, the level and seam that tests it (unit, integration against real dependencies, HTTP, browser, data), why that seam, and what it catches and misses; existing tests reused before new ones are written.
- **Exploratory charters:** for risks that scripted tests cover badly, a charter each — the area, the hostile or unusual inputs and states to try, the tools, and a time box.
- **Acceptance criteria** of this run (`AC1`, `AC2`, …): which risks the new tests must cover, how each new test is proven able to fail, the flakiness bar, the charters to run.
- **Out of scope** and every assumption with its risk.

Lessons: tests that only assert on mocks, snapshots or status codes passed while behaviour was broken; inputs a change newly accepts hid defects at their edges (invalid UTF-8, NUL bytes, maximum sizes, empty and duplicate values); timing-dependent tests failed one run in ten.
