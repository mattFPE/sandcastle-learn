# Context

<!-- Use !`command` to pull in dynamic context. Commands run inside the sandbox. -->
<!-- Example: !`git log --oneline -10` or !`gh issue list --state open --limit 100 --json number,title,body,labels,comments --jq '[.[] | {number, title, body, labels: [.labels[].name], comments: [.comments[].body]}]'` -->

# Task

Check the TODO.md file for tasks to work on. Do the first unchecked item only, check it off when complete, then commit. Output the completion signal when none are left.

The server takes about 10 seconds to start in this sandbox. Wait before testing it.
Run `npm run typecheck`, and `npm test` if it is set up, before you commit.

The server can take 15 seconds or more to start in this sandbox. Poll until it responds; don't use a fixed wait.

# Done

<!-- When the task is complete, output <promise>COMPLETE</promise> to signal early termination. -->
