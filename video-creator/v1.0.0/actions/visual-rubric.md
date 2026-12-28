# Visual rubric

What a reviewer checks on every contact-sheet frame, on top of the scenario's own rubric. Each item is pass or fail per scene, with the frame it was seen on.

- **Legible:** every text fully visible, inside the safe area, sufficient contrast, diacritics intact, no overlap with other layers.
- **Faithful:** the scene shows what its `02-plan.json` entry says — layout, text, assets, order.
- **Alive:** no blank, black or frozen frame where the plan has content; motion where the beat needs it.
- **Consistent:** theme, type scale and spacing the same across scenes; one transition kind.
- **Paced:** durations match the plan and the scenario window; the hook lands within the scenario's limit.

Severity follows `review-protocol`: a failed Legible or Faithful item is an `S1` (the approved storyboard is not met); a Consistent or Paced deviation within the scenario's limits is `S2` at most.
