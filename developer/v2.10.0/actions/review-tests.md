# Lens: tests

Do the tests prove the behaviour the specification asks for, and will they keep protecting it? Tests drive the agreed seams rather than internals; each passes when run on its own and on every run, with no dependence on time, order or shared state; a bugfix has its regression test at a correct seam. Name any anti-pattern of `skill-tdd` you find.

Severity follows what the gap risks. The main behaviour of an acceptance criterion without a test that fails when it breaks, or a test that passes or fails by timing, is `blocking`. A secondary detail without its own test (an optional field, one more input variant) is `non-blocking`, and a few-line test for it joins the fix round. Mutating the code to see whether the suite notices is a good way to find gaps; collect what it finds and judge each by that rule, all in one pass.
