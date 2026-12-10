# Intake synthesis

Consolidate the findings into an intake brief: the task restated in your own words, the repository, the base branch and commit, the linked material with its essentials, the code areas involved, the build, test and lint commands, the conventions to follow, and the assumptions and risks.

When the task changes a repository, decide its workspace:

- the repository, identified by its `origin` URL;
- the base branch: the one the task names, otherwise the repository's default branch;
- the base commit: the full commit id at the tip of the base branch on `origin`;
- a new integration branch name that does not exist on `origin`: follow the repository's branch naming conventions, otherwise use `feature/<short-slug>` for features and `bugfix/<short-slug>` for fixes.

Replan when a fact these decisions need is still missing. Pass without a workspace only when the task clearly needs no repository change, and say so in the brief.
