# Breakdown criteria

These criteria shape a suggestion; the user decides whether to split or to keep one run. One run delivers one coherent result; work that must change more than one repository is always split by repository.

**Size.** Classify from the top down and never size down while a criterion of a larger size holds.

- **XL:** at least 2 repositories or independent systems to change, or at least 2 independently accepted L-sized parts. Splitting is suggested, into 2–8 L tasks.
- **L:** at least 2 independent deliveries, or more than 7 work items. Splitting is suggested, into 2–6 (at most 8) M or S tasks.
- **M:** one coherent deliverable, 1–7 work items, at most one high-risk area. Not split.
- **S:** a light, low-risk change or a short deliverable, at most 2 work items. Not split.

**Split rules.** One level at a time (XL into L, L into M or S); siblings have the same size; dependencies name siblings only and form no cycle, with a shared foundation first and independent children not depending on each other; split along independent deliveries, never to defer risk. Each child brief stands alone: goal, where it is delivered, acceptance criteria, and what it takes from its dependencies. A child that needs a sibling's repository change starts only after that sibling's pull request is merged.

**Split block.** The approved breakdown ends with a section titled **Split** holding one fenced `json` block, for the client that creates the child tasks:

```json
{"split": {"parent_size": "L", "children": [{"id": "foundation", "title": "Build the shared foundation", "size": "M", "depends_on": []}, {"id": "part-a", "title": "Part A on the foundation", "size": "M", "depends_on": ["foundation"]}]}}
```

`parent_size` is `L` or `XL`; each child has a short unique `id` (lowercase letters, digits and hyphens), a `title`, its `size` (the same for every child), and `depends_on` naming only sibling ids.
