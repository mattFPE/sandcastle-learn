import { run, claudeCode } from "@ai-hero/sandcastle";
import { docker } from "@ai-hero/sandcastle/sandboxes/docker";

// Blank template: customize this to build your own orchestration.
// Run this with: npx tsx .sandcastle/main.mts
// Or add to package.json scripts: "sandcastle": "npx tsx .sandcastle/main.mts"

const branchStrategy = { type: 'branch' as const, branch: 'agent/health' }

const hooks = {
  sandbox: {
    onSandboxReady: [
      { command: 'npm ci', timeoutMs: 300_000}
    ]
  }
}

const build = await run({
  name: 'build',
  agent: claudeCode('opus'),
  sandbox: docker(),
  branchStrategy,
  hooks,
  promptFile: './.sandcastle/prompt.md',
  maxIterations: 5,
  logging: { type: 'file', path: '.sandcastle/logs/build.log'},
  timeouts: { commitCollectionMs: 120_000 }
})

console.log(`buil: ${build.iterations.length} iterations, ${build.commits.length} commits`)

if (build.commits.length === 0) {
  console.log('Nothing to Review')
} else {
  const review = await run({
    name: 'review',
    agent: claudeCode('opus'),
    sandbox: docker(),
    branchStrategy,
    hooks,
    promptFile: './.sandcastle/review-prompt.md',
    logging: { type: 'file', path: '.sandcastle/logs/review.log'},
    timeouts: { commitCollectionMs: 120_000 }
  })

  console.log(`review: ${review.iterations.length} iterations, ${review.commits.length} commits`)
}