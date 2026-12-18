#!/usr/bin/env bash
# Installs the render dependencies. Chromium/Playwright and ffmpeg come with the cloud container.
set -e
cd "$(dirname "$0")/.."
npm install --no-audit --no-fund
command -v ffmpeg >/dev/null || echo "warning: ffmpeg not found"
