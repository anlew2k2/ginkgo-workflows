# Revision routing

A run never goes back to an earlier stage, so a revision is a new task that depends on the task of its base revision. Its scope is the earliest stage the feedback reaches. Steps the feedback does not reach close `NO_OP` and carry the base files forward unchanged, because rebuilding a good file is how regressions entered past videos.

| Feedback reaches | Examples | Scope | Re-run | Carried | Approval |
| --- | --- | --- | --- | --- | --- |
| One idea, audience, six-part structure, duration, language, rendering tier | "make it about pricing", "cut to 20 s" | `define` | every creative stage downstream | nothing | yes |
| Style: preset or tokens in `02-style.json` | "warmer colours", "less glow" | `plan` (style; assets only when fonts change) | motion, render | story, beats, audio | only when the preset changes |
| Assets, voiceover, music or SFX choice | "another hero", "new voice" | `plan` (assets; beat when the voiceover timing changes) | motion; audio when the voiceover, music or SFX change; render | story, style | only when the asset family or tier changes |
| Timing of a beat in `04-beats.json` | "hold the proof longer" | `plan` (beat) | motion and audio together, render | story, style, assets | no |
| One scene's look, or a bug in it | "counter overlaps the server at the turn" | `do` (motion, that scene) | the changed frame range, joined with `-c copy`, then muxed with the existing `audio-mix.wav` | everything else | no |
| The mix only | "music too loud under the voice" | `do` (audio) | audio, render | everything else | no |

The highest scope among the feedback items wins. A change of format, kit version or catalog version changes every scene: say so rather than promise reuse.
