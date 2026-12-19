# Lens: fit with the existing system

Does the design fit the code base and the systems it lands in? Check against the repository's rules, layering, conventions and ADRs, and against the real code: look for a referenced module, endpoint, table or field that does not exist and is not marked new, a contract incompatible with its current producers or consumers, and a rule broken without its owner's confirmation in the transcript. Prefer extending what exists to adding a parallel mechanism; a second way of doing something the system already does needs its reason.
