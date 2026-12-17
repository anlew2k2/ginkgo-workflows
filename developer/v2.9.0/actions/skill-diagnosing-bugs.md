# Diagnosing bugs (fixed skill)

Applies to: bugfixes and performance regressions — phases 1 to 4 in `plan` (`clarify`), phases 5 and 6 in `do`. Skip it for other work. For the practice it covers, this fixed skill replaces any installed skill of the same kind.

Source: `diagnosing-bugs` from mattpocock/skills at commit 61703f8 (MIT licence, © Matt Pocock), adapted to a run that asks the user only in rounds.

A discipline for hard bugs. Skip a phase only with a stated reason. Read the glossary and the ADRs in the area first.

**Redact.** Commands, outputs and captured artifacts appear in results: write `<REDACTED>` in place of every secret, build loops against environment variables so credentials stay out of what you show, and quote only the lines of a captured artifact that carry the signal.

## Phase 1: Build a feedback loop

**This is the skill.** With a **tight** pass/fail signal that goes red on _this_ bug, you will find the cause; without one, no amount of staring at code will save you. Spend disproportionate effort here. Ways to build one, roughly in this order: a failing test at whatever seam reaches the bug; an HTTP script (`skill-hurl`) against a running service; a CLI run with a fixture input diffed against a known-good output; a headless browser script (`skill-browser`); a replayed captured trace; a throwaway harness of the smallest part of the system; a property or fuzz loop; a bisection harness (`git bisect run`); a differential loop between two versions or configs.

Then tighten it: faster (cache setup, narrow scope), sharper (assert on the exact symptom, not "didn't crash"), more deterministic (pin time, seed randomness, isolate files and network). For a non-deterministic bug, raise the reproduction rate (loop the trigger, add stress, narrow timing windows) until it is debuggable.

Phase 1 is done when you can name **one command** you have already run, with its redacted output, that is **red-capable** (drives the real bug path and asserts the user's exact symptom), **deterministic**, **fast** (seconds), and **unattended**. When you cannot build one, say so with what you tried, and ask the user for access to an environment that reproduces it, a redacted captured artifact, or permission for temporary instrumentation. No red-capable command, no Phase 2.

## Phase 2: Reproduce and minimise

Run the loop and watch it go red. Confirm it is the failure the user described, not a nearby one; that it reproduces across runs; and capture the exact symptom. Then shrink the scenario one element at a time, re-running after each cut, until every remaining element is load-bearing.

## Phase 3: Hypothesise

Write **3–5 ranked, falsifiable hypotheses** before testing any: "If X is the cause, then changing Y makes the bug disappear / changing Z makes it worse." A hypothesis without a prediction is discarded or sharpened. Show the ranked list in your result; the user may re-rank it with domain knowledge, but do not block on it.

## Phase 4: Instrument

Each probe tests one prediction; change one variable at a time. Prefer a debugger or REPL, then targeted logs at the boundaries that separate hypotheses; never log everything and grep. Tag every debug log with a unique prefix such as `[DEBUG-a4f2]`. For a performance regression, measure a baseline first (timing harness, profiler, query plan), then bisect.

The confirmed root cause, every other place the same cause reaches, and the minimised repro go into the plan.

## Phase 5: Fix and regression test

Write the regression test **before** the fix, at a **correct seam**: one where the test exercises the real bug pattern as it occurs at the call site. When only a too-shallow seam exists, a test there gives false confidence: record that as a finding for the review instead. Then: turn the minimised repro into a failing test, watch it fail (if you forced the red by mutating code or a fixture, diff against a pristine copy to prove it), fix the root cause where it lives so every place it reaches is fixed once, watch it pass, and re-run the Phase 1 loop on the original scenario.

## Phase 6: Cleanup

Before done: the original repro no longer reproduces, the regression test passes (or the missing seam is recorded), no `[DEBUG-...]` instrumentation remains (grep the prefix), throwaway harnesses are deleted, and the hypothesis that proved correct is named in the commit message and the report.
