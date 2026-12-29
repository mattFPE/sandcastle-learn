# Task

You are on branch {{SOURCE_BRANCH}}. Implement this one feature, and nothing else:

{{TASK}}

Add the route to `src/app.ts` and its tests to `src/app.test.ts`.
Run `npm run typecheck` and `npm test`. Commit when both pass.

Use the tests to check your work. Don't start the server; it is slow in this sandbox.

# Report

After you commit, print a report as JSON inside <report> tags:

<report>
{"summary": "one sentence", "testsPass": true, "decisions": ["each choice you made that the task did not specify"]}
</report>