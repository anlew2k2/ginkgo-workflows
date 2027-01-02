# Render

Render the final video and check it by machine.

## Input

The result of `do`, the approved files, and `rules/render.md`.

## Output

- When the clone is missing, the clone rebuilt first, by the rebuild rule in `video-contract`. The project's changes are committed on the work branch before the render: `render --final` refuses a dirty tree, so the render record names the commit that was rendered.
- `render --final` and `inspect --final` JSON, the render record, and the video's path and sha256. A degraded ffmpeg fails the final inspection; a missing tool is reported, not skipped.
- The final video passes every one of these, each reported with its measurement:
  - `render.log` contains no `Shader Error` and no `error` (case-insensitive). Exit 0 alone proves nothing;
  - `ffprobe` shows the frame count of `04-beats.json`;
  - no `freezedetect` stretch over 0.7 s;
  - no `blackdetect` stretch over 0.1 s that the beats do not intend;
  - no flat blank scene of any colour (F-01);
  - `ebur128` loudness at -16 ± 2 LUFS, with a true peak of at most -1.0 dBTP.
- The final overview sheet and burst strips, with their paths and sha256.
- A failure traced to one creative stage is reported with its owner, under the table in `creative-rubric`, for the gate.
