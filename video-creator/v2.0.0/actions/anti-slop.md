# Anti-slop

What keeps a generated video from looking generated. Each rule names the failure it prevents. The studio's kit and agent instructions implement them, and its ADRs on kinetic motion and the single timing source come first.

- **Compose, do not invent:** scenes use the kit, the art direction tokens of `02-style.json` and the safe areas. Free-form CSS per video is where overflow, misalignment and drifting style came from.
- **Kinetic, but settled:** overshoot (scale briefly above 1), clip reveals and container or camera moves in 3D are allowed. Every text box sits fully inside the safe area once the frame has settled. Check the frames between camera angles too, because overlaps there are brief and evenly spaced stills miss them.
- **One visual family:** one rendering tier and one asset family for the whole video, because mixing them reads as two videos spliced together.
- **Glow hierarchy:** only the main character, status lights and the single most important object glow. Text barely glows, because blown-out text was the most common Style defect.
- **Text fits by measurement:** at most two lines per section, kept within the kit's budget after fonts load. Rewrite a long line, never shrink it.
- **Frame-driven only:** animation derives from the current frame through interpolation or springs. No CSS transitions or animations, no unseeded randomness and no network at render time, because frames render in parallel and out of order.
- **Timing from the beats file:** every impact, cut and hush comes from `04-beats.json`. A frame number typed into scene or audio code drifts the moment a beat moves.
- **Assets by id:** only catalog ids or assets named in `03-assets.json`, each with its source and licence.
- **Fonts cover the language:** fonts that pass the studio's glyph check. Vietnamese needs line-height of at least 1.3 and room above uppercase diacritics.
- **Look before you claim:** a scene is done when its frames have been seen, not when the code compiles.
