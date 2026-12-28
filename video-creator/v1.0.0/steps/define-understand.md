# Understand

Establish what this run makes and from what: the studio repository and base, the scenario, and for a revision the base revision and the scope of the feedback.

## Input

The task, `upstream.md` (for a revision: the result of the run that delivered the base revision), the transcript, and the studio repository the task names, read through its agent instructions.

## Output

What `brief` decides from:

- the studio clone in the run folder on a work branch from the base (`owner-defaults`), with the base commit; `doctor` JSON for the kind of run (draft and final);
- a new video: the scenario, verified to exist under `topics/`, the idea, the primary language, and whether the task pre-approves the storyboard;
- a revision: the project and base revision, verified present as `revisions/v<base>/` in the clone; each feedback item with its scope under `revision-routing`, and the run's scope (the highest);
- the task's claims the video rests on, checked under `upstream-decisions`.

## Boundaries

- A revision whose base revision is missing from the clone stops here with that reason. Rebuilding the project from the base run's result text would silently discard the base revision's code and approved plan; the fix is to merge the base revision's pull request, or to name its branch as the base in the task.
- `doctor` failing on tools is an infrastructure finding to report with its diagnosis, not a question.
