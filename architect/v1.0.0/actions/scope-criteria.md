# Scope criteria

One run designs one thing that can be decided and reviewed as a whole. These criteria shape a suggestion; the user decides whether to split or keep one run.

**Size.** Classify from the top down — XL, then L, then M, then S — and never size down while a criterion of a larger size holds.

- **XL:** a system or platform with several subsystems that can each be designed on their own once their contracts are fixed. Splitting is suggested, into 2–8 L tasks.
- **L:** a design spanning several components or repositories through shared contracts, or several independent significant decisions. Splitting is suggested, into 2–6 M or S tasks, the shared contract first.
- **M:** one component, service or feature design within one system, with its contracts and data. Not split.
- **S:** one significant decision within an existing design — an ADR-sized choice. Not split.

**Split rules.** Split along designs that can be decided on their own once their contracts are fixed; the contract or shared seam is a child of its own that the others depend on. Never split to defer the hard decision. Each child brief stands alone: the scope, the requirements and quality attributes it must meet, the contracts it owns or consumes, and its dependencies.

**Split block.** An approved split ends with a section titled **Split** holding one fenced `json` block for the client that creates the child tasks:

```json
{"split": {"parent_size": "L", "children": [{"id": "shared-contract", "title": "Event contract between A and B", "size": "M", "depends_on": []}, {"id": "service-a", "title": "Service A design", "size": "M", "depends_on": ["shared-contract"]}]}}
```

`parent_size` is `L` or `XL`; children share one size; `depends_on` names sibling ids only, with no cycle.
