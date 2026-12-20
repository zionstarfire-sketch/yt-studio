"""Voice-clone worker (runs inside the clone venv, called by voice.py --engine clone).

    /home/user/.venvs/clone/bin/python tools/tts/clone_worker.py jobs.json

jobs.json = {"ref": "<reference wav>", "jobs": [{"text": ..., "out": "<wav path>"}]}.
Uses Chatterbox (MIT licence; it adds an inaudible AI watermark). One seed per line, so a line always comes
out the same; long lines are split at sentence ends and joined with a short breath.
"""
import json, re, sys
import numpy as np, torch, torchaudio as ta
from chatterbox.tts import ChatterboxTTS

def chunks(text, limit=240):
    if len(text) <= limit:
        return [text]
    out, cur = [], ""
    for s in re.split(r"(?<=[.!?])\s+", text):
        if cur and len(cur) + len(s) > limit:
            out.append(cur); cur = s
        else:
            cur = (cur + " " + s).strip()
    return out + ([cur] if cur else [])

job = json.load(open(sys.argv[1]))
m = ChatterboxTTS.from_pretrained(device="cpu")
for i, j in enumerate(job["jobs"]):
    parts = []
    for c in chunks(j["text"]):
        torch.manual_seed(1234)
        w = m.generate(c, audio_prompt_path=job["ref"], exaggeration=0.35, cfg_weight=0.4).squeeze(0).numpy()
        parts += [w, np.zeros(int(m.sr * 0.35), np.float32)]
    ta.save(j["out"], torch.tensor(np.concatenate(parts[:-1]))[None], m.sr)
    print(f"clone {i + 1}/{len(job['jobs'])}", flush=True)
