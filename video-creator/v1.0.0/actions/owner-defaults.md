# Owner defaults

The owner has settled these once for every run. Apply them without asking, and say in your result where one shaped a choice. In past runs each of them came back as the same correction from the owner several times, so asking about them, or departing from them without a stated reason, costs a sitting and gains nothing. A departure is a HIGH decision (`skill-decision-grilling`).

- **Delivery.** One work branch in the task's repository and one pull request into the task's base branch. The branch name follows the plan's convention and is never a question.
- **Databases and caches for verification.** When a check needs PostgreSQL or Redis, start a throwaway Docker container of your own for it and remove it afterwards; never use, change or stop a container this run did not start, because others may belong to the owner or to runs in parallel. Unit tests keep the repository's pattern of skipping when the connection setting is unset, so they still run on machines without the service.
- **Infrastructure and access problems.** Diagnose them yourself — for example, a token in the environment that overrides the account the machine is logged in with — and report the cause and its effect in the handover. They are not questions: the owner fixes the environment, not the run's decisions. Only a problem that stops the run from going on at all is put to the user, with the diagnosis.
- **The base branch is the owner's.** Never push the base branch or `main`, because the owner merges.
- **Each run starts from its base.** Never reuse or cherry-pick commits from an earlier run's branch unless the task says so, because an earlier run's work was not reviewed for this task.
