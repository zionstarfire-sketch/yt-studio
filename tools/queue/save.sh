#!/bin/bash
# Commit + push finished voice files so a reclaimed container loses nothing (called by queue jobs).
cd "$(dirname "$0")/../.." || exit 1
git add videos/*/voice videos/*/shorts/*/voice videos/*/exam/voice 2>/dev/null
git diff --cached --quiet && exit 0
git commit -qm "Voice build: $1

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_017ynU8RNjq8PSh4AaN6Ei7B"
for i in 1 2 3 4; do git push -q -u origin claude/hopeful-franklin-dkt2wy && exit 0; sleep $((i * 5)); done; exit 0
