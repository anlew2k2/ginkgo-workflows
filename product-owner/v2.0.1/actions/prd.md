# PRD (action)

The PRD tells a team what to build and how the user will accept it, without telling them how to build it. Engineers, testers and a `developer` or `architect` run read it, often without the transcript, so it stands on its own. Proportionate: an S change gets about a page.

Keep it at product altitude. Acceptance criteria are the observable outcomes the user will check, not a test plan: the matrix of edge cases, fixtures and precedence rules between unusual states belongs to the `architect`, `developer` and `qa` runs that read this PRD. A first release of M size usually needs 10 to 30 criteria; when the count passes a few dozen, the PRD is specifying the implementation or the tests — raise the altitude or suggest a split.

Shape:

- **Summary:** the request and the recommended direction in two or three sentences.
- **Problem:** the problem from the point of view of the people who have it, with the evidence that it exists (data, tickets, current behaviour).
- **Goals and non-goals:** outcomes, measurable where a measure exists; what this release deliberately does not try to achieve.
- **Users and their jobs:** who uses it and what they are trying to get done; roles and permissions that matter.
- **User stories:** numbered, "As a <user>, I want <capability>, so that <benefit>", edge and error cases included.
- **Acceptance criteria:** numbered `AC1`, `AC2`, … grouped by story; each observable from outside (a screen, a response, a record, a message) and testable by someone who did not write it: given the situation, the action, the expected outcome. No "fast", "intuitive" or "robust" without the measure that makes it testable.
- **Business rules:** the rules that hold across stories (limits, states and their transitions, who may do what).
- **Scope:** this release versus later, with the reason for each deferral.
- **Dependencies:** what must exist that does not yet (an API, a field, a permission, a decision of another team), with its owner when known. A requirement that needs a missing dependency stays in the PRD, marked as dependent.
- **Risks and assumptions:** each assumption made for the user, with what breaks if it is wrong.
- **Open questions:** only those the user chose to leave open, each with an owner.
- **Sources:** what the requirements rest on.

Use the project's glossary terms (`skill-domain-modeling`). Describe behaviour, not screens' pixel layout or code.
