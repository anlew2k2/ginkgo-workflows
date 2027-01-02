# Understand

Establish what this run makes and from what: the studio repository and base, the topic, and, for a revision, the base revision and the scope of the feedback.

## Input

The task, `upstream.md` (for a revision, the result of the run that delivered the base revision), the transcript, and the studio repository the task names, read through its agent instructions and contracts.

## Output

What `brief` decides from:

- the studio clone in the run folder on a work branch from the base (`owner-defaults`), with the base commit; `doctor` JSON; and which v2 commands the studio has (`studio audio`, `studio hero`, voiceover synthesis), so that later steps know up front which fallbacks apply;
- whether the studio has `rules/`. When it does not, the first creative stage creates it (`rules-loop`);
- for a new video: the topic, verified to exist under `topics/`; the idea; audience; platform; primary language; a duration target; and whether the task pre-approves the plan;
- for a revision: the project and base revision, verified present as `revisions/v<base>/` with the v2 files committed in the project; each feedback item with its scope under `revision-routing`; and the run's scope, which is the highest of them;
- the task's claims the video rests on, checked under `upstream-decisions`.

## Boundaries

- A revision whose base revision is missing from the clone stops here with that reason. Rebuilding the project from the base run's result text would silently throw away the base revision's files; the fix is to merge the base revision's pull request, or to name its branch as the base in the task.
- `doctor` failing on tools, or a missing v2 command, is an environment finding to report with its diagnosis, not a question.
