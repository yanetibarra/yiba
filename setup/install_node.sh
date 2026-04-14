#!/usr/bin/env bash

set -euo pipefail

if command -v node >/dev/null 2>&1 && command -v npm >/dev/null 2>&1; then
  echo "Node.js is already installed: $(node -v)"
  echo "npm is already installed: $(npm -v)"
  echo 'Current shell setup: run `source "$HOME/.nvm/nvm.sh"` if `npm` is not available in this terminal yet.'
  exit 0
fi

# Download and install nvm.
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.4/install.sh | bash

# In lieu of restarting the shell, load nvm into the current session.
\. "$HOME/.nvm/nvm.sh"

# Download and install Node.js.
nvm install 24

# Verify the installed versions.
node -v
npm -v

echo 'Installation complete.'
echo 'For this current terminal session, run:'
echo 'source "$HOME/.nvm/nvm.sh"'
