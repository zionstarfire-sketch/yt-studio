#!/usr/bin/env bash
# Installs the free Kokoro voice (Apache-2.0, allowed for commercial use) and downloads its model files (~350 MB, not committed).
set -e
cd "$(dirname "$0")"
pip install -q kokoro-onnx soundfile faster-whisper   # faster-whisper: align.py (owner-recorded voice)
base=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0
for f in kokoro-v1.0.onnx voices-v1.0.bin; do
  [ -f "models/$f" ] || { mkdir -p models; curl -sSL -o "models/$f" "$base/$f"; }
done
echo "Kokoro ready in tools/tts/models"
