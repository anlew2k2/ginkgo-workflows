# Slice, test first

Build the behaviour in small vertical cycles at the slice's test seam.

1. Write one test for the next behaviour, through the seam's public interface. Run it and see it fail for the expected reason.
2. Write the least code that makes it pass. Run it.
3. Repeat with the next behaviour. Never write all the tests first.

- Test behaviour, not implementation details. Mock only at system boundaries (network, clock, file system, external services), and keep each mock faithful to the real behaviour.
- No refactoring inside the loop beyond what the current test needs; prefactoring has its own slice, and cleanups are review findings.
- Run the type-check and the slice's tests often, the full suite once at the end of the slice.
- **Bugfix: red first.** No fix without a failing reproduction. Find a deterministic, fast command that shows the defect and make it as small as you can; without one, do not change behaviour — report what you tried. Write three to five falsifiable hypotheses for the root cause, ranked, and test them in order; tag every temporary debug statement with one unique marker (for example `[DEBUG-a4f2]`) and remove all of them before you finish. Fix the root cause where it lives, so every place it reaches is fixed once; when that is not possible within the scope, list each place it still reaches as a follow-up. Turn the reproduction into a regression test at a correct seam, with a case for at least one other place the root cause reached (no correct seam is a finding), record it failing, fix the root cause, record it passing, and name the confirmed hypothesis in the commit message.
- **Parsers, encoders, and untrusted inputs:** when the slice parses, encodes, or validates new untrusted input (query params, headers, payloads), add boundary and hostile-input cases (NUL bytes, invalid UTF-8, max lengths/counts) plus a short fuzz or property test against an independent reference (another implementation, a round-trip, or the specification's rules), and record the command.
- **Refactor:** behaviour stays identical; the tests pass before and after each step.
- **Docs only:** skip the test cycle and run the documentation checks.
