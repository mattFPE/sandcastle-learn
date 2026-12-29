# Task

Merge these branches into the current branch, one at a time:

{{BRANCHES}}

For each branch:

1. Run `git merge <branch> --no-edit`.
2. If there are conflicts, read both sides and keep both features. Then commit the merge.
3. Run `npm run typecheck` and `npm test`. Fix any failure before the next branch.

Do not delete the branches.

When every branch is merged, check off these items in TODO.md and commit:

{{TASKS}}