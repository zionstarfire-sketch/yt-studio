#!/bin/bash
# Production queue: runs tools/queue/jobs.txt top to bottom, one job at a time, fully detached.
# A job is "<id> | <command>". A finished job leaves renders/state/<id>.done, so after a container
# restart (session cut) `bash tools/queue/run.sh` simply carries on with the first unfinished job.
# Jobs must be resumable (voice.py caches lines, render chunks keep finished frames).
#   bash tools/queue/run.sh          start in the background (no-op if already running)
#   bash tools/queue/run.sh status   show done / pending jobs and the live log tail
cd "$(dirname "$0")/../.." || exit 1
ST=renders/state; LOG=renders/logs/queue.log; mkdir -p $ST renders/logs
jobs_list() { grep -v '^\s*#' tools/queue/jobs.txt | grep '|'; }
if [ "$1" = status ]; then
  pgrep -f "queue/run.sh child" >/dev/null && echo "queue: RUNNING" || echo "queue: stopped"
  jobs_list | while IFS='|' read -r id cmd; do id=$(echo $id); [ -f $ST/$id.done ] && echo "  done     $id" || { [ -f $ST/$id.failed ] && echo "  FAILED   $id" || echo "  pending  $id"; }; done
  tail -c 400 $LOG | tr '\r' '\n' | tail -2; exit 0; fi
if [ "$1" != child ]; then
  pgrep -f "queue/run.sh child" >/dev/null && { echo "queue already running"; exit 0; }
  setsid nohup bash "$0" child >> $LOG 2>&1 < /dev/null & echo "queue started; log: $LOG"; exit 0; fi
while true; do
  next=$(jobs_list | while IFS='|' read -r id cmd; do id=$(echo $id); [ -f $ST/$id.done ] || [ -f $ST/$id.failed ] || { echo "$id|$cmd"; break; }; done)
  [ -z "$next" ] && { echo "$(date -u +%FT%TZ) queue empty"; exit 0; }
  id=${next%%|*}; cmd=${next#*|}
  for try in 1 2 3; do
    echo "$(date -u +%FT%TZ) START $id (try $try): $cmd"
    if bash -c "$cmd"; then touch $ST/$id.done; echo "$(date -u +%FT%TZ) DONE $id"; break; fi
    echo "$(date -u +%FT%TZ) $id failed (try $try)"; sleep 20
    [ $try = 3 ] && touch $ST/$id.failed
  done
done
