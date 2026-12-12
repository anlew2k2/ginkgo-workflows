# Review: tests

Judge whether the tests prove the behaviour and will keep protecting it.

- **Coverage of the specification:** every acceptance criterion and user story has a test that fails without the change; edge and error cases are tested, not only the happy path.
- **Right seam:** tests drive the agreed public interface, as high as the plan says; they would survive a refactoring of the internals.
- **Behaviour, not implementation:** no tests that only restate the code (tautological), assert on private details, or check that mocks were called instead of outcomes.
- **Mocks:** only at system boundaries, faithful to the real behaviour; no mock drift.
- **Independence:** each test and subtest passes when run on its own (for example `go test -run 'Parent/Sub'`), or guards the shared state it needs with a clear message; fixtures fill every field that an assertion inspects.
- **Determinism:** no dependence on time, order, randomness, network or shared state without control; no sleeps standing in for synchronization; tests are independent of each other.
- **Bugfix:** a regression test at a correct seam that failed before the fix.
- **Readability:** each test names the behaviour it proves, arranges, acts and asserts clearly, and fails with a message that says what broke.
- **Speed and level:** unit, integration and end-to-end tests are used where each belongs; integration tests use real services when the repository's tier requires them.
