# Test-first development (fixed skill)

Applies to: every slice and fix that changes behaviour or code. For the practice it covers, this fixed skill replaces any installed skill of the same kind.

Source: tdd and diagnosing-bugs practices (Matt Pocock's engineering skills), as adopted by this workflow.

Build each slice test-first, in small vertical cycles at its test seam, so every test has been seen failing for the right reason before the code that passes it. Tests drive behaviour through public interfaces; mocks only at system boundaries.

- **Bugfix: red first.** No behaviour change without a reproduction that fails; without one, report what you tried instead of changing code. Fix the root cause where it lives, so every place it reaches is fixed once, or list the places left as follow-ups. Keep the reproduction as a regression test that failed before the fix, and name the confirmed cause in the commit message.
- **New untrusted input** (parameters, headers, payloads): include boundary and hostile cases, and when the slice parses or encodes, a short fuzz or property test against an independent reference.
- **Refactor:** behaviour stays identical, and the tests pass before and after.
- **Docs only:** run the documentation checks instead.

Remove temporary debug output before you finish.
