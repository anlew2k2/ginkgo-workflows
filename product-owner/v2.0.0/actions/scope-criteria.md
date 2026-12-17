# Scope criteria

One run writes one PRD that a team can build and accept as one coherent product increment. These criteria shape a suggestion; the user decides whether to split or keep one run.

**Size.** Classify from the top down — XL, then L, then M, then S — and never size down while a criterion of a larger size holds.

- **XL:** several products, surfaces or releases, each with its own goals. Splitting is suggested, into 2–8 L PRDs.
- **L:** several features or user groups that could ship and be accepted independently, or a product area with its own goals and more than about 15 user stories. Splitting is suggested, into 2–6 M or S PRDs.
- **M:** one feature or capability for one product surface, delivered and accepted together. Not split.
- **S:** a change to the behaviour of one existing feature for one user group; about a page of requirements. Not split.

**Split rules.** Split along increments that are valuable on their own, never to defer a hard decision. Decisions every child shares (terms, business rules, roles) are settled before the split or named as a first child the others depend on. Each child brief stands alone: goal, users, scope, the shared decisions it inherits, and its dependencies on siblings.

**Split block.** An approved split ends with a section titled **Split** holding one fenced `json` block for the client that creates the child tasks, in the format the client expects:

```json
{"split": {"parent_size": "L", "children": [{"id": "shared-rules", "title": "Roles and business rules", "size": "M", "depends_on": []}, {"id": "feature-a", "title": "Feature A", "size": "M", "depends_on": ["shared-rules"]}]}}
```

`parent_size` is `L` or `XL`; children share one size; `depends_on` names sibling ids only, with no cycle.
