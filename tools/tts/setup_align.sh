#!/usr/bin/env bash
# One command to make a fresh container ready for tools/tts/align.py (the owner's recorded voice). Safe to re-run.
#   bash tools/tts/setup_align.sh
# Installs faster-whisper (+ soundfile, and kokoro-onnx because align.py shares text rules with voice.py),
# downloads the Whisper models align.py uses (huggingface.co) and the RNNoise denoise model (raw.githubusercontent.com).
set -e
cd "$(dirname "$0")"
python3 -c "import faster_whisper, soundfile, kokoro_onnx, av; assert int(av.__version__.split(chr(46))[0]) < 16" 2>/dev/null || pip install -q faster-whisper "av<16" soundfile kokoro-onnx  # newer av breaks faster-whisper 1.2

# Whisper models: the default (MODEL in align.py) and the small one used for the boundary re-check (RESNAP_MODEL).
model=$(sed -n 's/^MODEL = "\(.*\)".*/\1/p' align.py)
resnap=$(sed -n 's/^RESNAP_MODEL = "\(.*\)".*/\1/p' align.py)
HF_HUB_DISABLE_XET=1 python3 -c "
import sys
from faster_whisper.utils import download_model
for m in sys.argv[1:]:
    print('whisper model', m, '->', download_model(m))" "$model" "$resnap"

# RNNoise model "bd" (beguiling-drafter: trained for voice over recording noise) from GregorR/rnnoise-models
# (the repo states the models are not subject to copyright).
mkdir -p models
if [ ! -s models/rnnoise-bd.rnnn ]; then
  curl -sSfL -o models/rnnoise-bd.rnnn.part \
    https://raw.githubusercontent.com/GregorR/rnnoise-models/master/beguiling-drafter-2018-08-30/bd.rnnn
  head -c 30 models/rnnoise-bd.rnnn.part | grep -q "rnnoise-nu model file" && mv models/rnnoise-bd.rnnn.part models/rnnoise-bd.rnnn
fi
test -s models/rnnoise-bd.rnnn || { echo "RNNoise model download failed (align.py will fall back to afftdn)"; exit 1; }
ffmpeg -hide_banner -filters 2>/dev/null | grep -q arnndn || echo "WARNING: this ffmpeg has no arnndn filter (align.py falls back to afftdn)"
echo "align.py ready: whisper $model (+ $resnap for resnap), denoise tools/tts/models/rnnoise-bd.rnnn"
