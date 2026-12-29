import { run, claudeCode, Output } from "@ai-hero/sandcastle";
import { docker } from "@ai-hero/sandcastle/sandboxes/docker";
import { z } from "zod";

const planSchema = z.object({
  tasks: z.array(
    z.object({
      name: z.string().regex(/^[a-z0-9-]+$/),
      item: z.string(),
      task: z.string(),
    }),
  ),
});

const reportSchema = z.object({
  summary: z.string(),
  testsPass: z.boolean(),
  decisions: z.array(z.string()),
});

const hooks = {
  sandbox: { onSandboxReady: [{ command: "npm ci", timeoutMs: 600_000 }] },
};

const timeouts = { commitCollectionMs: 120_000, worktreeCreationMs: 120_000 };

// 1. Plan
const plan = await run({
  name: "plan",
  agent: claudeCode("opus"),
  sandbox: docker(),
  promptFile: "./.sandcastle/plan-prompt.md",
  output: Output.object({ tag: "plan", schema: planSchema, maxRetries: 1 }),
  logging: { type: "file", path: ".sandcastle/logs/plan.log" },
});

const tasks = plan.output.tasks;

if (tasks.length === 0) {
  console.log("Nothing to do.");
  process.exit(0);
}

for (const t of tasks) {
  console.log(`PLAN ${t.name}: ${t.task}`);
}

// 2. Implement in parallel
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
      output: Output.object({ tag: "report", schema: reportSchema, maxRetries: 1 }),
    }),
  ),
);

const ready: typeof tasks = [];

settled.forEach((outcome, i) => {
  const t = tasks[i]!;
  if (outcome.status === "rejected") {
    console.error(`FAILED ${t.name}: ${outcome.reason}`);
    return;
  }
  const { output, commits } = outcome.value;
  console.log(`${output.testsPass ? "OK" : "TESTS FAIL"} ${t.name}: ${output.summary}`);
  for (const d of output.decisions) {
    console.log(`  decided: ${d}`);
  }
  if (output.testsPass && commits.length > 0) {
    ready.push(t);
  }
});

// 3. Merge only the branches that reported passing tests
if (ready.length > 0) {
  const merge = await run({
    name: "merge",
    agent: claudeCode("opus"),
    sandbox: docker(),
    branchStrategy: { type: "merge-to-head" },
    hooks,
    timeouts: { ...timeouts, mergeToHostMs: 120_000 },
    promptFile: "./.sandcastle/merge-prompt.md",
    promptArgs: {
      BRANCHES: ready.map((t) => `- agent/${t.name}`).join("\n"),
      TASKS: ready.map((t) => `- ${t.item}`).join("\n"),
    },
    logging: { type: "file", path: ".sandcastle/logs/merge.log" },
  });

  console.log(`merge: ${merge.commits.length} commits on ${merge.branch}`);
}