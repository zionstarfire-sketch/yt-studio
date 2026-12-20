#!/bin/bash
# One-time setup for the owner's cloned voice (voice E). Needs huggingface.co + us.aws.cdn.hf.co in the
# environment's network (the "yt-studio" cloud environment has them).
set -e
python3 -m venv /home/user/.venvs/clone
/home/user/.venvs/clone/bin/pip install -q --upgrade pip
/home/user/.venvs/clone/bin/pip install -q chatterbox-tts "setuptools<81"
# Reference voice: 14 s of the owner's Recording_1.m4a (Drive, thumbnail folder), 18 s–32 s, 24 kHz mono.
# It is not committed (biometric data). Recreate it with:
#   ffmpeg -ss 18 -t 14 -i Recording_1.m4a -ar 24000 -ac 1 tools/tts/ref/owner.wav
test -f "$(dirname "$0")/ref/owner.wav" || echo "MISSING tools/tts/ref/owner.wav: see the comment above"
HF_HUB_DISABLE_XET=1 /home/user/.venvs/clone/bin/python -c "from chatterbox.tts import ChatterboxTTS; ChatterboxTTS.from_pretrained(device='cpu')"
echo "clone voice ready"
