# Test-driven development (fixed skill)

Applies to: every slice and fix that changes behaviour or code, and the review of its tests.

Test first, in vertical slices: one test seen failing for the right reason, then the code that passes it, then the next. Writing all the tests first tests imagined behaviour and commits to a structure before the code teaches you anything.

- **Seams.** The approved plan names the seams under test, each with what it catches and misses; the user agreed them with the plan. A test elsewhere is a deviation to record with its reason. Tests drive the interface at the seam, not internals, so they survive refactoring.
- **Mocks** belong at system boundaries (external APIs, time, randomness). The runs of this workflow can start real PostgreSQL and Redis in containers; prefer them to mocking the database. A boundary mock takes its behaviour from the dependency's docs, types or a recorded response, so it cannot drift from what the real one does.
- **Expected values** come from an independent source — a literal, a worked example, the spec — never recomputed the way the code computes them.
- **Refactoring** is judged in the code review, not inside the red → green loop.
- Run type checks and single test files as you go, and the repository's full verification once at the end.

Lessons from past runs:

- A review proved weak tests by mutating the code — removing a label, a reset, a guard — and showing the suite still passed. Tests of an acceptance criterion's main behaviour should turn red under such a mutation.
- Tests that assert after an effect, a render or a request settles failed one run in ten when they asserted before it; wait for the observable result. Running new or changed tests several times before handing over catches this while it is cheap.
- Inputs the change newly accepts (parameters, headers, payloads) hid defects at their edges: include boundary and hostile cases, and a short fuzz or property test when the slice parses or encodes.
- A bugfix starts from the reproduction of `skill-diagnosing-bugs`; a refactor keeps the tests passing before and after; a docs-only change runs the documentation checks.
