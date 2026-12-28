# Revision routing

A run never goes back to an earlier stage, so a revision is a new task that depends on the task of its base revision. Its scope is the earliest stage the feedback reaches; earlier stages carry the base artifacts forward and close `NO_OP`.

| Feedback reaches | Examples | Scope | Rebuilt | Approval |
| --- | --- | --- | --- | --- |
| Message, audience, story, structure, duration target, scenario | "make it about pricing", "cut to 30 s vertical" | `define` | brief, plan, every scene whose hash changes | yes |
| Scenes, order, assets, layout, on-screen text, per-scene pacing | "swap the icon in scene 3", "more time on the demo" | `plan` | changed plan entries and their scenes | only when scene count, order or message change |
| Look within the approved plan: easing, colour, alignment, flicker, a bug | "title too close to the edge" | `do` | the named scenes | no |

The highest scope among the feedback items wins. Untouched scenes keep their code and hash; the final render still covers the whole video, because transitions and audio cross scene boundaries. A change of format, kit version or catalog version changes every scene's hash: say so rather than promise reuse.
