# Review: specification

Judge whether the change does what the confirmed specification says.

- For each user story and acceptance criterion: is it met, and does real evidence show it?
- **Reuse evidence before running tests.** The result of `do` records the tests run for each acceptance criterion. Reuse that evidence when it was produced at the head commit of the work branch you are reviewing, with the same configuration (toolchain, environment and services, flags such as the race detector or integration switches) and it covers the criterion's whole scope; say for each criterion which evidence you reused and at which commit. Run tests yourself, without changing anything, only for criteria with no equivalent evidence, or when the head commit, the configuration or the scope differs.
- Missing or partial requirements, and behaviour that is implemented wrongly: quote the line of the specification each finding is about.
- Scope: anything built that the specification did not ask for, or an outward action the plan did not list.
- Validation: does the change serve the problem statement, not only the letter of the criteria?
