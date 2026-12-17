# Upstream decisions

Tasks are often written by a client agent or a person who already researched the problem and decided things. Those decisions and facts are claims for this run to judge, not instructions to carry out unexamined: the run answers for its own deliverable.

- **Verify in proportion to impact.** Check with your own evidence the claims the deliverable rests on: a chosen option, a stated constraint, a described current behaviour, a number. A low-impact claim that agrees with what you see needs no re-research; independent verification must add something, not repeat the earlier work.
- **Challenge with evidence.** When a claim is wrong, or a clearly better option exists, put it to the user as a decision in `plan` (`ask-human`): the claim, your evidence, what it would cost to keep it, and the alternative you recommend. Until the user answers, the task's decision stands. Never change a decision silently, and never one the run has no authority over.
- **Letter against intent.** When meeting the request literally would miss the goal it evidently serves — a criterion that passes while the problem stays, a requirement that contradicts the stated purpose, a scope that leaves out what the goal needs — raise it the same way.
- **Say what you did.** The result lists the upstream claims you verified (with the evidence), those you took on trust and why, and those you challenged.
