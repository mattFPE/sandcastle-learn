# Contributing to sandcastle-learn

Thanks for your interest in contributing. This is a small project for learning
[Sandcastle](https://www.npmjs.com/package/@ai-hero/sandcastle), which runs
coding agents in isolated sandboxes.

## Setup

You need Git, Node.js with npm, and Docker (used to run the agent sandbox).

```sh
npm ci
```

Sandcastle's configuration lives in `.sandcastle/`. If that directory has a
`.env.example`, copy it to `.sandcastle/.env` and fill in your credentials.

## Running Sandcastle

```sh
npx tsx .sandcastle/main.mts
```

This starts an agent that follows the instructions in `.sandcastle/prompt.md`.
It can make commits, so review the prompt before running it.

## Making changes

1. Create a branch from `main`.
2. Keep the change focused on one thing.
3. If you add or change dependencies, commit `package-lock.json` together with
   `package.json`.
4. Check your change by hand. There is no automated test suite yet, and
   `npm test` is a placeholder that always fails.
5. Commit with a short message that says what changed, then open a pull request
   explaining what you changed and why.

## Secrets

Never commit `.env` files, API keys or tokens. If you expose one by accident,
revoke it straight away; removing it in a later commit is not enough.
