---
name: prototype
description: Start and monitor the prototype in this repo. Use when the user invokes /proto-hub or wants to run the project locally.
allowed-tools: Bash, Read, Glob, TaskOutput, AskUserQuestion
disable-model-invocation: true
---

# Prototype Skill

Start the prototype dev server from the repo root and monitor its build output.

## Step 1: Ensure npm is installed

Before starting, invoke the `install-npm` skill to ensure nvm, Node.js, and npm are available:

```
Skill: install-npm
```

## Step 2: Start the prototype in the background

Run `npm start` from the repo root as a background process:

```bash
cd $REPO_ROOT && npm start
```

Use `run_in_background: true` on the Bash tool call. Save the task ID returned.

Tell the user: "Starting prototype — reading build output..."

## Step 3: Read the build output

Use `TaskOutput` with `block=false` and a `timeout` of 60000ms to read output so far without waiting forever. Repeat every ~10 seconds (up to 3 times) until you see one of:

- A local server URL (e.g. `http://localhost:5173`) — success, tell the user the URL
- An error message — report the error to the user
- The output stops growing — show what's been captured so far

If the dev server URL is found, tell the user:

> Prototype is running at <URL>. The process is still running in the background (task ID: <id>). You can read more output with TaskOutput at any time.

## Step 4: Load the build-ui skill

After the dev server URL is confirmed, immediately invoke the `build-ui` skill so it is ready for any UI changes the user may request:

```
Skill: build-ui
```

This ensures `/build-ui` is already loaded and the user does not need to invoke it manually before making UI changes.

## Important notes

- `npm start` runs `reset` (clean + `npm ci`) → `generate-scss` → `vite dev` — full startup can take 30–60 seconds.
- Do not kill the background process unless the user asks. It stays running so the dev server keeps serving.
- If the user asks to stop the prototype, use `TaskStop` with the saved task ID.
- If the user asks to see more output, use `TaskOutput` again with the same task ID.
- All UI changes should be scoped to `src/` in the repo root.
