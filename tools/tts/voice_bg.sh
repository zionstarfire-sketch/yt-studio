#!/bin/bash
# Build a voiceover in the background so it survives the chat session being interrupted.
#   bash tools/tts/voice_bg.sh videos/<folder> --engine clone
# Runs fully detached (setsid + nohup, no terminal), retries up to 20 times, and resumes from the per-line
# cache (voice/.clone/), so a crash or kill only loses the line being made. Log: renders/logs/<folder>-voice.log
# It cannot survive the cloud container itself being reclaimed: then run the same command again; it resumes.
cd "$(dirname "$0")/../.."
video=${1%/}; shift
mkdir -p renders/logs; log="renders/logs/$(basename "$video")-voice.log"
if [ "$VOICE_BG_CHILD" != 1 ]; then
  VOICE_BG_CHILD=1 setsid nohup bash "$0" "$video" "$@" > /dev/null 2>&1 < /dev/null &
  echo "voice build running in the background; log: $log"; exit 0
fi
echo "start $(date -u +%FT%TZ) $video $*" >> "$log"
for i in $(seq 1 20); do
  if python3 tools/tts/voice.py "$video" "$@" >> "$log" 2>&1; then echo "DONE $(date -u +%FT%TZ)" >> "$log"; exit 0; fi
  echo "attempt $i failed $(date -u +%FT%TZ), retrying in 30 s" >> "$log"; sleep 30
done
echo "GAVE UP after 20 attempts" >> "$log"; exit 1
