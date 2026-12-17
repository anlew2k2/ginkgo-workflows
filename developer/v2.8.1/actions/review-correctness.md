# Lens: correctness and stability

Does the code do the right thing for every input, and keep working when things go wrong? Weigh especially what the specification's edge and error cases name, and what this change makes concurrent, retried, persisted or exposed at a boundary: those are where past runs found their defects.
