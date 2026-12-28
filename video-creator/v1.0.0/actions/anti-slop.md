# Anti-slop

What keeps generated video from looking generated. Each rule names the failure it prevents; the studio's kit and agent instructions implement them.

- **Compose, do not invent:** scenes use kit layouts, theme tokens and safe areas; bespoke code is the exception, because free-form CSS per video is where overflow, misalignment and drifting style came from.
- **Text fits by measurement:** on-screen text stays within the scenario budget in `02-plan.json`, and the kit fits it after fonts load and fails the render below the layout's minimum size; rewrite a long line, never shrink it.
- **Frame-driven only:** animation derives from the current frame through interpolation or springs; no CSS transitions or animations, no unseeded randomness, no network at render time, because frames render in parallel and out of order.
- **Assets by id:** only catalog ids or the project's own assets; an unknown id fails `validate-plan` before anything is built.
- **Fonts cover the language:** kit fonts only, loaded before anything is measured; Vietnamese needs line-height of at least 1.3 and room above uppercase diacritics.
- **Pacing from the plan:** durations come from beats and words within the scenario's limits; nothing holds without motion or new information longer than the scenario allows.
- **Look before you claim:** a scene is done when its still has been seen, not when the code compiles.
