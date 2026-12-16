# Lens: tests

Do the tests prove the behaviour the specification asks for, and will they keep protecting it? Every acceptance criterion has a test that fails without the change; tests drive the agreed seam rather than internals; each passes when run on its own, and none depends on time, order or shared state without control; a bugfix has its regression test. In the evaluation of the previous version, this lens produced the only `blocking` finding of the code reviews.
