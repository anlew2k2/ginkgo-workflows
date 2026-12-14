# Do

Build the confirmed plan slice by slice, test-first, in the run's clone of the repository, then have the whole change reviewed independently for correctness and stability, maintainability and tests, and fix what the reviews block.

Do not ask the user anything, except when the confirmed scope must change. Work that does not trace to an acceptance criterion is not done; record it as a follow-up. When an earlier stage concluded that the task is not needed or must be split, every step of this stage returns NO_OP with that reason.
