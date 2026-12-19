# Breakdown criteria

These criteria shape a suggestion; the user decides whether to split or to keep one run. One run delivers one branch in one repository, so work that must change more than one repository is always split by repository; offer one run only when one repository can deliver the scope.

**Size.** Classify from the top down — XL, then L, then M, then S — and never size down while a criterion of a larger size holds.

- **XL:** at least 2 repositories to change, or one repository with at least 2 independently accepted L-sized epics (or an estimate of 9 or more M/S tasks). Splitting is suggested, into 2–8 L tasks.
- **L:** one repository with at least 2 independent delivery streams, a design seam that touches at least 2 streams, more than 7 slices, or an M with a hard seam that must be delivered separately. Splitting is suggested, into 2–6 (at most 8) M or S tasks.
- **M:** one repository, one coherent delivery, 1–7 slices, at most one high-risk area and at most one migration, beyond the limits of S. Not split. A hard seam that must be delivered separately makes it L.
- **S:** one repository, a light change to existing behaviour, at most 2 slices and about 200 production lines, low risk (no schema, migration, auth, concurrency, data-integrity or public-contract change). Not split.

**Split rules.**

1. One level at a time: XL splits into L tasks only, L into M or S tasks only. Never XL straight into M or S.
2. All children of one parent have the same size: an XL's children are all L; an L's children are all M or all S. When one child would be smaller than its siblings, merge it into a sibling or size it up with the reason (for example a public contract makes it M).
3. A single child is valid only when the task being split is itself a small L branch of an XL tree.
4. Dependencies name siblings only and form no cycle. For an L, the longest dependency chain has at most 3 children, the prefactor or shared-seam child comes first, and children that do not touch the same hot files do not depend on each other, so they can run in parallel.
5. Do not split to reduce effort or to defer risk; split along independent deliveries.

**Hand-off.**

- **XL → L:** each L child holds only its repository or epic scope, goal, the contract it owns or consumes, epic-level acceptance criteria, out of scope, and its dependencies with contracts first. Never M/S lists, slices, schemas or internal design: each L is split in its own run. L children that depend on other L children are split later, once those are done.
- **Code dependencies:** a run ends with a pull request, not a merge. A child that needs a sibling's code says so in its brief: it starts only after that sibling's pull request is merged, from the merge commit as its base. When that sibling is itself split, the dependency resolves to its leaf tasks, and the consumer waits for all of their pull requests to be merged.
- **L → M/S:** each child brief stands alone: repository, base, goal, acceptance criteria, verification tier and the artifacts it takes from its dependencies, without the parent's internal detail.

**Split block.** The approved breakdown ends with a section titled **Split** holding one fenced `json` block, for the client that creates the child tasks:

```json
{"split": {"parent_size": "L", "children": [{"id": "shared-seam", "title": "Extract the shared seam", "size": "M", "depends_on": []}, {"id": "feature-a", "title": "Feature A on the seam", "size": "M", "depends_on": ["shared-seam"]}]}}
```

`parent_size` is `L` or `XL`; each child has a short unique `id` (lowercase letters, digits and hyphens), a `title`, its `size` (the same for every child), and `depends_on` naming only sibling ids.
