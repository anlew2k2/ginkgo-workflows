# Do close

Write the result of this stage in full, because later stages read only this result:

- each work item: done or not, and its evidence;
- every deviation from the confirmed plan, with its reason;
- for each acceptance criterion, the evidence gathered so far;
- where the output is: for each repository changed, where its clone is in the working folder, the branch and the commits; for output outside repositories, the path and checksum of each final file in the working folder (never their content);
- the follow-ups recorded for work outside the scope.

Check that every work item is done, that the outputs fit together, and that no change goes beyond the confirmed plan. When a work item is not done or the outputs do not fit together, add focused steps that finish the work within the confirmed scope. When the work cannot be finished within the confirmed scope, fail the stage with a report of what was done, what blocked it and what a new run would need.
