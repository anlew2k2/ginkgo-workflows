# Delivery

Where the deliverable goes, decided in `plan` and carried out in `deliver`:

- **Into a repository**, when the task names one and grants the push and a pull request (or the user grants them in the transcript): the deliverable is files in a clone inside the run folder, on a work branch (the repository's naming convention, or `ginkgo/<run-id>/<short-slug>`), committed with the repository's commit convention at the place its documentation conventions say. The branch is pushed once and a pull request opened in `deliver`; the user merges. Nothing is committed before `plan` closes, and nothing is pushed before `check` passes.
- **Otherwise, in the result:** the deliverable is files in the run folder while the run works, and the result of `deliver` carries it in full, because the run folder is deleted some days after the run ends.

Either way a task that only asks for research or a document grants no other outward action: no tickets, messages or edits to shared systems unless the task or the user grants them.
