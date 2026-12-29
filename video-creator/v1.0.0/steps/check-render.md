# Final render

Render the final video and inspect it against the scenario.

## Input

The result of `do`, the plan, the scenario thresholds.

## Output

When the clone is missing, the clone rebuilt first by the rebuild rule in `video-contract`. The project's changes committed on the work branch before the render: `render --final` refuses a dirty tree, so `render.json` records the commit that was rendered.

`render --final` and `inspect --final` JSON (a degraded ffmpeg fails the final inspection, so a missing tool is reported, not skipped), `render.json`, the final contact sheet, and the video's path and sha256.
