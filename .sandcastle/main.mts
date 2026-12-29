import { run, claudeCode } from "@ai-hero/sandcastle";
import { docker } from "@ai-hero/sandcastle/sandboxes/docker";

const tasks = [
  {
    name: "goodbye",
    task: 'Add GET /goodbye/:name. It responds with "Goodbye [Name]!", capitalising the name as /hello/:name does.',
  },
  {
    name: "time",
    task: 'Add GET /time. It responds with JSON {"now": "<the current time as an ISO 8601 string>"}.',
  },
  {
    name: "echo",
    task: 'Add GET /echo. With ?msg=hi it responds with JSON {"msg":"hi"}. Without msg it responds with status 400.',
  },
];

const hooks = {
  sandbox: { onSandboxReady: [{ command: "npm ci", timeoutMs: 600_000 }] },
};

const timeouts = { commitCollectionMs: 120_000, worktreeCreationMs: 120_000 };

const settled = await Promise.allSettled(
  tasks.map(({ name, task }) =>
    run({
      name,
      agent: claudeCode("sonnet"),
      sandbox: docker(),
      branchStrategy: { type: "branch", branch: `agent/${name}` },
      hooks,
      timeouts,
      promptFile: "./.sandcastle/implement-prompt.md",
      promptArgs: { TASK: task },
    }),
  ),
);

const done: string[] = [];

settled.forEach((outcome, i) => {
  const branch = `agent/${tasks[i]!.name}`;
  if (outcome.status === "rejected") {
    console.error(`FAILED ${branch}: ${outcome.reason}`);
  } else if (outcome.value.commits.length === 0) {
    console.log(`NO COMMITS ${branch}`);
  } else {
    console.log(`OK ${branch}: ${outcome.value.commits.length} commits`);
    done.push(branch);
  }
});

if (done.length > 0) {
  const merge = await run({
    name: "merge",
    agent: claudeCode("opus"),
    sandbox: docker(),
    branchStrategy: { type: "merge-to-head" },
    hooks,
    timeouts: { ...timeouts, mergeToHostMs: 120_000 },
    promptFile: "./.sandcastle/merge-prompt.md",
    promptArgs: { BRANCHES: done.map((b) => `- ${b}`).join("\n") },
    logging: { type: "file", path: ".sandcastle/logs/merge.log" },
  });

  console.log(`merge: ${merge.commits.length} commits on ${merge.branch}`);
}