---
name: install-npm
description: Run the install shell script to install nvm, Node.js, and npm, then source nvm so npm is available immediately in the session.
allowed-tools: Bash
---

# Install npm Skill

Run the install script and make npm available in the current session.

## Step 1: Run the install script

```bash
bash setup/install_node.sh
```

Tell the user: "Installing nvm, Node.js, and npm..."

## Step 2: Source nvm into the current session

After the script completes, source nvm so npm is available immediately without restarting the terminal:

```bash
source "$HOME/.nvm/nvm.sh"
```

## Step 3: Verify

Confirm npm is available:

```bash
node -v && npm -v
```

Report the installed versions to the user.
