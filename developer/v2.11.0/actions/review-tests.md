# Lens: tests

Do the tests prove the behaviour the specification asks for, and will they keep protecting it? Tests drive the agreed seams rather than internals; each passes when run on its own and on every run, with no dependence on time, order or shared state; a bugfix has its regression test at a correct seam. Name any anti-pattern of `skill-tdd` you find.

Look hardest at the main behaviour of each acceptance criterion and at tests that involve timing. Mutating the code to see whether the suite notices is a good way to find gaps; collect what it finds in one pass.
