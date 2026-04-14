---
name: publish
description: Build the prototype for distribution/GitHub Pages. Invoke when the user wants to publish to GitHub Pages or prepare a production build.
allowed-tools: Bash, Read, Edit, Glob, Grep, AskUserQuestion
---

# Publish Skill

Build the project for GitHub Pages or other static hosting.

## Step 1: Run the build

Run `npm run build` from the repo root:

```bash
npm run build
```

Tell the user: "Building for distribution..."

## Step 2: Handle the result

**If the build succeeds (exit code 0):**

Tell the user the build completed successfully, then ask:

> Build succeeded. Would you like to commit the build output?

**If the build fails with TypeScript/typecheck errors:**

- Read the error output carefully.
- Fix the type errors in the relevant source files under `src/`.
- Re-run `npm run build` after fixing.
- Repeat until the build passes.
- Do not give up after one fix attempt — keep iterating until the build is clean.

**If the build fails for other reasons (e.g. missing deps, config errors):**

- Report the error to the user and suggest next steps.

## Step 3: Check what changed and commit

After a successful build, run `git status` to see what files changed.

**If the only changes are in `docs/` (the build output directory):**

- Automatically stage and commit without asking:

```bash
git add docs/
git commit -m "<message>"
```

Tell the user the build output was committed automatically.

**If there are changes outside `docs/` (e.g. source fixes from type errors, or other modified files):**

Ask the user:

> Build succeeded. There are changes outside `docs/` — would you like to commit everything together, or just the build output?

- If they want everything: `git add -A && git commit -m "<message>"`
- If just the build output: `git add docs/ && git commit -m "<message>"`
- If they decline: skip the commit step.

Follow the repo's existing commit message style (check `git log` first).

After committing, ask the user:

> Changes committed. Would you like to push to the remote as well?

## Step 4: Push (if user says yes)

```bash
git push
```

Confirm success and report the branch/remote that was pushed to.

## Important notes

- `npm run build` runs TypeScript type checking as part of the build — fix all type errors before declaring success.
- Auto-commit only happens when the sole changes are build output in `docs/`. All other cases require user confirmation.
- Only push when the user explicitly confirms.
- Build output is in the `docs/` directory.
