# Scope criteria

One run answers one research question — or a few that serve one decision — well enough for someone to act on. These criteria shape a suggestion; the user decides whether to split or keep one run.

**Size.** Classify from the top down — XL, then L, then M, then S — and never size down while a criterion of a larger size holds.

- **XL:** a research programme: several decisions, each needing its own L-sized study. Splitting is suggested, into 2–8 L tasks.
- **L:** several questions that can be answered independently, or one question needing several experiments across systems. Splitting is suggested, into 2–6 M or S tasks.
- **M:** one decision-sized question needing several sources, the code of more than one area, or one small experiment. Not split.
- **S:** one question answerable from the code, documents or a few known sources, without an experiment. Not split.

**Split rules.** Split along questions that can be answered on their own. A question whose answer frames the others (the constraints, the candidate options) comes first and the others depend on it. Never split to avoid an uncomfortable question. Each child brief stands alone: the question, the decision it serves, what is already known, and its dependencies.

**Split block.** An approved split ends with a section titled **Split** holding one fenced `json` block for the client that creates the child tasks:

```json
{"split": {"parent_size": "L", "children": [{"id": "constraints", "title": "Constraints and candidate options", "size": "M", "depends_on": []}, {"id": "option-a-spike", "title": "Feasibility of option A", "size": "M", "depends_on": ["constraints"]}]}}
```

`parent_size` is `L` or `XL`; children share one size; `depends_on` names sibling ids only, with no cycle.
