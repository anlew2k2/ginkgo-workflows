# Test-driven development (fixed skill)

Applies to: every slice and fix that changes behaviour or code, and the review of its tests. For the practice it covers, this fixed skill replaces any installed skill of the same kind.

Source: `tdd` with its notes on good tests and mocking, from mattpocock/skills at commit 61703f8 (MIT licence, © Matt Pocock), with lessons from this workflow's past runs.

TDD is the red → green loop. This skill is what makes that loop produce tests worth keeping: what a good test is, where tests go, the anti-patterns, and the rules of the loop. Every section applies on every cycle. Name tests and interfaces in the project's glossary language (`skill-domain-modeling`) and respect the ADRs in the area you touch.

## What a good test is

Tests verify behaviour through public interfaces, not implementation details. Code can change entirely; tests shouldn't. A good test reads like a specification: "user can checkout with valid cart" tells you exactly what capability exists, and it survives refactors because it doesn't care about internal structure. It uses the public interface only, describes WHAT rather than HOW, and makes one logical assertion.

Red flags: mocking internal collaborators, testing private methods, asserting on call counts or order, a test that breaks on a refactor without a behaviour change, a test name that describes HOW, and verifying through a side channel (querying the database) instead of the interface (reading back through it).

## Seams: where tests go

A **seam** is the public boundary you test at: the interface where you observe behaviour without reaching inside. Tests live at seams, never against internals.

**Test only at the agreed seams.** The approved plan names the seams under test, each with what it catches and what it misses; the user agreed them when approving the plan. A test at another seam is a deviation to record with its reason. When the shape of that interface is itself in question, use the vocabulary of `skill-codebase-design`.

## Mocking

Mock at **system boundaries** only: external APIs, time and randomness, sometimes the file system, and the database only when no real test database can run (prefer a real one; this workflow's runs start disposable databases). Never mock your own modules or internal collaborators. At boundaries, accept dependencies instead of creating them, and prefer one function per external operation over a generic fetcher, so each mock returns one specific shape.

## Anti-patterns

- **Implementation-coupled:** mocks internal collaborators, tests private methods, or verifies through a side channel. The tell: the test breaks when you refactor but behaviour hasn't changed.
- **Tautological:** the assertion recomputes the expected value the way the code does, so it passes by construction. Expected values come from an independent source of truth: a known literal, a worked example, the spec.
- **Mock drift:** a boundary mock returns, raises or writes something the real dependency never would. Take the mock's behaviour from an independent source too: a recorded response, the dependency's docs or types, a contract test.
- **Horizontal slicing:** all tests first, then all implementation. Work in **vertical slices**: one test → one implementation → repeat, each test a **tracer bullet** that responds to what the last cycle taught you.

## Rules of the loop

- **Red before green.** Write the failing test first and see it fail for the right reason, then write only enough code to pass it. Don't anticipate future tests or add speculative features.
- **One slice at a time.** One seam, one test, one minimal implementation per cycle.
- **Refactoring is not part of the loop.** It belongs to the code review, which judges design and smells.
- Run type checks and single test files often, and the repository's full verification once at the end of the slices.

## Lessons from this workflow's runs

- **Bugfix:** follow `skill-diagnosing-bugs`; its regression test is the first red.
- **New untrusted input** (parameters, headers, payloads): include boundary and hostile cases, and when the slice parses or encodes, a short fuzz or property test against an independent reference.
- **Refactor:** behaviour stays identical, and the tests pass before and after.
- **Docs only:** run the documentation checks instead.
- A review once proved weak tests by mutating the code (removing a label, a reset, a guard) and showing the suite still passed; write tests that such a mutation would turn red.
