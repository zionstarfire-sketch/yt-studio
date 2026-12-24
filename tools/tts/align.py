"""Turn the owner's own recording into the main video's voiceover (owner's choice, 21 Dec 2026).

    python3 tools/tts/align.py videos/<folder> [--only 4] [--keep-gaps] [--model large-v3-turbo]

Set up a fresh container once with: bash tools/tts/setup_align.sh  (faster-whisper, Whisper model, denoise model)

Put the raw recordings in videos/<folder>/voice/raw/ in any audio format a phone makes (m4a, mp3, wav, ogg, aac):
  - one file per section: vo01.m4a, vo02.m4a, ...           (best), or
  - one or more long takes: take1.m4a, take2.m4a, ... read straight through the script in order.
  - or one file per LINE from the teleprompter page (web/): voice/raw/lines/voNN-LL.webm (.m4a .mp4 .ogg .wav),
    LL = the line's number among that section's spoken lines (from 1), plus an optional manifest.json. Each file is
    used for its own line directly (silence trimmed, then tidied with its own transcription); lines with no file
    fall back to fix files, section files and long takes. If a line has several files, the newest wins.
Retakes are fine: if a line is said twice, the LAST good take is kept. Stumbles, "uhm" and long pauses are cut.

What it does: transcribes with Whisper (faster-whisper, --model, word timestamps), finds every script line in the
transcript in order, cuts each line out of the recording, then joins the lines with natural pauses (the same
gap rules as the AI voice) and polishes the sound (rumble filter, speech-trained noise removal (RNNoise), de-ess, gentle
compression, loudness -16 LUFS). It writes voice/voNN.mp3 + voice/voNN.json in exactly the format the edit uses,
so scenes.js cues (K.c / K.w) work unchanged. *(pause N seconds)* and *(beat)* directions become silence.
Transcriptions are cached in voice/raw/.whisper/ (per file and model), so re-runs after fix files are quick.

voice/align-report.md lists lines it could not find (re-record just those, as voice/raw/fix-voNN.m4a: it is
searched before everything else) and lines that only partly matched (check them by ear).
A file named fix-voNN-L.m4a (L = the line's number among that section's spoken lines, from 1) is used whole for
that one line, with no matching: for a line Whisper keeps mishearing. A line that is still not found keeps a short
silence in its place (marked "missing" in the json), so the edit's cues stay on the right lines. Before giving up on
a line in a long take, the stretch after the last cut is transcribed again on its own ("found on a second listen").
"""
import argparse, json, re, subprocess, sys, tempfile
from difflib import SequenceMatcher
from pathlib import Path
import numpy as np, soundfile as sf

sys.path.insert(0, str(Path(__file__).resolve().parent))
from voice import sections, clean, load_pronounce, gap_after  # noqa: E402

SR = 24000
HERE = Path(__file__).resolve().parent
# Whisper model (24 Dec 2026). Measured on two 2.5-min excerpts of the owner's take1 (video phys-01-08-09-11),
# word error rate against the script (retakes count as errors, so it is pessimistic), int8 on 4 cores;
# seconds of wall time per minute of audio with the container idle (CPU seconds in brackets):
#   small.en          17 s/min (28)   WER 17% / 29%   (the old default)
#   distil-large-v3   25 s/min (50)   WER 14% / 25%   (English-only distillation: weaker on the owner's accent)
#   large-v3-turbo    25 s/min (47)   WER 10% / 20%   <- default: large-v3 accuracy at half its time (22-min take ~10 min)
#   medium.en         not timed idle (74 CPU s/min busy)  WER 11%  (first excerpt only)
#   large-v3          52 s/min (92)   WER 10% / 20%
MODEL = "large-v3-turbo"
RESNAP_MODEL = "small.en"     # resnap only needs where each line's first two words land: the small model is enough
# Noise removal: RNNoise (speech-trained recurrent network, ffmpeg arnndn) with model "bd" (beguiling-drafter: voice
# + recording noise), then a gentle FFT pass for the steady hiss left. Model file from tools/tts/setup_align.sh.
DENOISE_MODEL = HERE / "models" / "rnnoise-bd.rnnn"
DENOISE_RNN = "arnndn=m={m},afftdn=nr=6:nf=-50,"
DENOISE_OLD = "afftdn=nr=10:nf=-45,"            # fallback when the RNNoise model file is missing
POLISH_TAIL = ("deesser=i=0.35,"
               "equalizer=f=250:t=q:w=1:g=-1.5,equalizer=f=4000:t=q:w=1.2:g=1.2,"
               "acompressor=threshold=-21dB:ratio=2.5:attack=8:release=150,")


def polish_chain(denoise="rnnoise"):
    """The ffmpeg filter chain before loudnorm. denoise: rnnoise (falls back to afftdn if its model file or ffmpeg's
    arnndn filter is missing), afftdn (the chain before 24 Dec 2026) or off."""
    if denoise == "off": return "highpass=f=80," + POLISH_TAIL
    if denoise == "afftdn": return "highpass=f=80," + DENOISE_OLD + POLISH_TAIL
    has_rnn = "arnndn" in subprocess.run(["ffmpeg", "-hide_banner", "-filters"], capture_output=True, text=True).stdout
    if DENOISE_MODEL.exists() and has_rnn:
        m = str(DENOISE_MODEL)
        if re.search(r"[^\w/.\-]", m):                      # ffmpeg filter syntax: keep the path plain
            import shutil
            m = str(Path(tempfile.gettempdir()) / "rnnoise-bd.rnnn"); shutil.copyfile(DENOISE_MODEL, m)
        return "highpass=f=80," + DENOISE_RNN.format(m=m) + POLISH_TAIL
    print(f"WARNING: {'no arnndn in ffmpeg' if not has_rnn else str(DENOISE_MODEL) + ' missing'}, using the old "
          "afftdn noise reduction (run bash tools/tts/setup_align.sh)", file=sys.stderr)
    return "highpass=f=80," + DENOISE_OLD + POLISH_TAIL


POLISH = "highpass=f=80," + DENOISE_OLD + POLISH_TAIL     # old chain, kept for anything that imports it
AUDIO = (".m4a", ".mp3", ".wav", ".ogg", ".aac", ".flac", ".opus", ".webm", ".mp4")
LINE_FILE = re.compile(r"vo(\d+)-(\d+)")
ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
TENS = "_ _ twenty thirty forty fifty sixty seventy eighty ninety".split()


def num_words(n):
    if n < 20: return ONES[n]
    if n < 100: return TENS[n // 10] + ("" if n % 10 == 0 else " " + ONES[n % 10])
    if n < 1000: return ONES[n // 100] + " hundred" + ("" if n % 100 == 0 else " " + num_words(n % 100))
    if 1100 <= n < 2100 and n % 100:                      # years: 1855 -> eighteen fifty five
        return num_words(n // 100) + " " + num_words(n % 100)
    if n < 1_000_000: return num_words(n // 1000) + " thousand" + ("" if n % 1000 == 0 else " " + num_words(n % 1000))
    return str(n)


def tokens(text):
    """Normalise to comparable words: lower case, digits spelt out, punctuation gone."""
    text = text.lower().replace("%", " percent").replace("&", " and ")
    text = re.sub(r"(\d),(\d)", r"\1\2", text)
    text = re.sub(r"\d+", lambda m: " " + num_words(int(m.group())) + " ", text)
    return re.findall(r"[a-z]+", text.replace("'", ""))


def decode(path):
    raw = subprocess.run(["ffmpeg", "-nostdin", "-loglevel", "error", "-i", str(path), "-f", "f32le", "-ac", "1",
                          "-ar", str(SR), "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).copy()


# Whisper is trained on cleaned-up transcripts, so the big models quietly drop restarts and repeated phrases
# ("Why does oral... Checkpoint two... Why does oral rehydration") and then smear the timing over them. A prompt
# written in that verbatim style, given to every 30-s window (faster-whisper "hotwords"), makes them write it all.
# Only for the large models: small.en with this prompt skips whole minutes (measured), and doesn't need it.
VERBATIM = "Umm, let me, let me think. So the, the pump... uh, okay. Now the, now the real thing."

_models = {}
def transcribe(audio, model=None):
    """Whisper words of `audio` (float32 mono at SR) as [(token, start_s, end_s, prob)]. model: faster-whisper name
    or path (default MODEL). Audio always goes in as numpy (this container's `av` can't decode for faster-whisper)."""
    name = model or MODEL
    if name not in _models:
        from faster_whisper import WhisperModel
        _models[name] = WhisperModel(name, device="cpu", compute_type="int8", cpu_threads=4)
    if len(audio) < int(0.2 * SR): return []
    a16 = subprocess.run(["ffmpeg", "-nostdin", "-loglevel", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1",
                          "-i", "-", "-f", "f32le", "-ar", "16000", "-"], input=audio.tobytes(),
                         capture_output=True, check=True).stdout
    segs, _ = _models[name].transcribe(np.frombuffer(a16, np.float32), word_timestamps=True, language="en",
                                       vad_filter=True, condition_on_previous_text=False,
                                       hotwords=VERBATIM if "large" in str(name) else None)
    words = []
    for s in segs:
        for w in s.words:
            for t in tokens(w.word):                       # "1855" may become 3 tokens: share its time span
                words.append((t, w.start, w.end, w.probability))
    return words


def find_line(want, words, p, look):
    """Best window of `words` (from index p, within `look` words) matching token list `want`.
    Compared letter by letter, so Whisper's splits ("stags" -> "s tags", "A" -> "e") still match.
    Returns (score, i0, i1). Among near-equal scores the LATEST start wins, so retakes replace earlier tries."""
    best = (0.0, None, None)
    ws = "".join(want)
    if not ws: return best
    n, toks, cands = len(want), [w[0] for w in words], []
    heads = set(want[:max(3, n // 3)])
    for i in range(p, min(len(words), p + look)):
        if toks[i] not in heads and not ws.startswith(toks[i]): continue
        for L in range(max(1, n - 2), n + 6):
            seg = toks[i:i + L]
            if len(seg) < L and L > n: break
            owner = [k for k, t in enumerate(seg) for _ in t]   # char -> word index in seg
            sm = SequenceMatcher(None, ws, "".join(seg), autojunk=False)
            blocks = [b for b in sm.get_matching_blocks() if b.size >= 2]
            if not blocks: continue
            score = sum(b.size for b in blocks) / len(ws)
            score -= 0.25 * max(0, len("".join(seg)) - len(ws)) / len(ws)  # don't swallow the next line
            cands.append((score, i + owner[blocks[0].b], i + owner[blocks[-1].b + blocks[-1].size - 1] + 1))
    if not cands: return best
    top = max(c[0] for c in cands)
    if top < 0.6: return max(cands, key=lambda c: c[0])
    near = [c for c in cands if c[0] >= top - 0.06]
    pick = max(near, key=lambda c: (c[0], -c[1]))          # best score, earliest start among overlapping windows
    while True:                                            # a retake = a SEPARATE, later attempt that matches as well
        later = [c for c in near if c[1] >= pick[2] - 1]
        if not later: return pick
        pick = max(later, key=lambda c: (c[0], -c[1]))


def islands(audio):
    """Stretches of sound (speech) in a recording, as [(start_s, end_s)], from its loudness.
    Gaps under 0.12 s are bridged (they're inside words)."""
    hop = int(0.01 * SR)
    n = len(audio) // hop
    rms = np.sqrt((audio[:n * hop].reshape(n, hop) ** 2).mean(1) + 1e-12)
    thr = max(np.percentile(rms, 20) * 3.0, np.percentile(rms, 95) * 0.035)
    loud = rms > thr
    out, i = [], 0
    while i < n:
        if loud[i]:
            j = i
            while j < n and loud[j]: j += 1
            if out and i - out[-1][1] < 12: out[-1][1] = j
            else: out.append([i, j])
            i = j
        else: i += 1
    return [(x / 100, y / 100) for x, y in out if y - x >= 4]


def snap(isl, ws, we, lo, hi):
    """Line cut from Whisper's [ws, we] snapped to real sound edges. lo = where the previous line's cut ended,
    hi = where Whisper thinks the next line starts (often a little early, so it only limits pulling in extra sound).
    A short sound right before/after (a letter like "A," or a last syllable) is pulled in if the gap is < 0.4 s."""
    inside = [k for k, (x, y) in enumerate(isl) if y > ws + 0.04 and x < we - 0.04 and y > lo + 0.05]
    if not inside: return max(lo, ws - 0.1), we + 0.25
    k0, k1 = inside[0], inside[-1]
    while k0 > 0 and isl[k0][0] - isl[k0 - 1][1] < 0.4 and isl[k0 - 1][0] > lo and isl[k0 - 1][0] > ws - 1.0: k0 -= 1
    while k1 + 1 < len(isl) and isl[k1 + 1][0] - isl[k1][1] < 0.4 and isl[k1 + 1][0] < hi - 0.1 and isl[k1 + 1][1] < we + 1.0: k1 += 1
    a0 = max(lo, isl[k0][0] - 0.08, isl[k0 - 1][1] + 0.02 if k0 else 0.0)
    a1 = min(isl[k1][1] + 0.12, isl[k1 + 1][0] - 0.02 if k1 + 1 < len(isl) else 1e9)
    return a0, a1


def has_seq(want, seq):
    return any(want[i:i + len(seq)] == seq for i in range(len(want) - len(seq) + 1))


def tidy(audio, isl, a0, a1, wl, want=None):
    """Clean INSIDE one line (owner's request, 24 Dec 2026): pauses longer than 0.3 s are shortened, sounds with
    no word in them (uh, um, breaths, clicks) are dropped, and a word said twice in a row keeps only the second.
    With want (the line's script tokens), a restart is cut too: "and the pump flips to this... and the pump flips
    to face" keeps only the second try (2-4 words said again after up to 3 stray words, within 6 s, and only when
    the script itself doesn't say it that way).
    wl = Whisper words of this line [(token, start, end, prob)]. Returns (clip, counts)."""
    def has_word(x, y): return any(w[1] < y - 0.03 and w[2] > x + 0.03 for w in wl)
    spans = [[max(x, a0), min(y, a1)] for x, y in isl if y > a0 and x < a1]
    n = {"pause": 0, "filler": 0, "repeat": 0}
    if not spans:
        return audio[int(a0 * SR):int(a1 * SR)].copy(), n
    spans[0][0] = a0; spans[-1][1] = a1
    keep = []
    for k, sp in enumerate(spans):
        if has_word(*sp) or sp[1] - sp[0] > 0.8 or k in (0, len(spans) - 1): keep.append(sp)
        else: n["filler"] += 1
    toks = [w[0] for w in wl]; alive = [True] * len(wl); cands = []
    def matched(): return sum(b.size for b in SequenceMatcher(None, want, [t for t, al in zip(toks, alive) if al],
                                                             autojunk=False).get_matching_blocks())
    for j in range(len(wl) - 1):
        for m in (4, 3, 2, 1):                             # "the the" / "glucose reabsorption glucose reabsorption"
            if toks[j + m:j + 2 * m] == toks[j:j + m] and len(toks[j + m:j + 2 * m]) == m and wl[j + m][1] - wl[j][1] < 4.0:
                cands.append((m, 0, j, m)); break
        if want:                                           # a restart after a few stray words
            for m in (4, 3, 2):
                hit = next((g for g in (1, 2, 3) if len(toks[j:j + m]) == m and toks[j + m + g:j + 2 * m + g] == toks[j:j + m]
                            and wl[j + m + g][1] - wl[j][1] < 6.0 and not has_seq(want, toks[j:j + 2 * m + g])), 0)
                if hit: cands.append((m, hit, j, m + hit)); break
    cuts = []
    for m, g, j, skip in sorted(cands, key=lambda c: (-c[0], c[1], c[2])):   # longest repeats first
        if not all(alive[j:j + skip]): continue
        if g:                                              # never cut words the script needs
            before = matched(); alive[j:j + skip] = [False] * skip
            if matched() < before: alive[j:j + skip] = [True] * skip; continue
        else: alive[j:j + skip] = [False] * skip
        cuts.append((wl[j][1], wl[j + skip][1]))
    cutpts = []
    for c0, c1 in sorted(cuts):
        out = []
        for x, y in keep:
            if y <= c0 or x >= c1: out.append([x, y]); continue
            if x < c0: out.append([x, c0])
            if y > c1: out.append([c1, y])
        keep = [sp for sp in out if sp[1] - sp[0] > 0.04]; n["repeat"] += 1; cutpts.append(c0)
    pieces, cont, prev_cont = [], False, False
    for k, (x, y) in enumerate(keep):
        x0 = x if (k == 0 or cont) else max(a0, x - 0.06)
        nxt = keep[k + 1][0] if k + 1 < len(keep) else None
        if nxt is None: y1, cont = y, False
        elif any(abs(y - c) < 1e-6 for c in cutpts): y1, cont = y, True     # join straight across a cut repeat
        elif nxt - y > 0.36:                               # long pause: keep 0.3 s of it (+0.06 lead-in next)
            if nxt - y > 0.45: n["pause"] += 1
            y1, cont = y + 0.3, False
        else: y1, cont = nxt, True                         # short pause or a cut repeat: keep as is
        piece = audio[int(x0 * SR):int(y1 * SR)].copy()
        f = min(len(piece) // 4, int(0.008 * SR))
        if f and k: piece[:f] *= np.linspace(0, 1, f)          # short fades at every join: no clicks
        if f and nxt is not None: piece[-f:] *= np.linspace(1, 0, f)
        prev_cont = cont
        pieces.append(piece)
    return np.concatenate(pieces) if pieces else audio[int(a0 * SR):int(a1 * SR)].copy(), n


def suspects(want, wl):
    """Script words (5+ letters) that Whisper heard as something clearly different: worth a listen, as they may be
    mispronounced or mumbled. Whisper also mishears accents and medical words, so this is a list to check by ear."""
    got = [w[0] for w in wl]; out = []
    for op, i0, i1, j0, j1 in SequenceMatcher(None, want, got, autojunk=False).get_opcodes():
        if op in ("replace", "delete"):
            a_ = "".join(want[i0:i1]); b_ = "".join(got[j0:j1])
            if b_ and len(a_) >= 5 and SequenceMatcher(None, a_, b_).ratio() < 0.5:
                t0 = wl[j0][1] if j0 < len(wl) else (wl[-1][2] if wl else 0)
                out.append((" ".join(want[i0:i1]), " ".join(got[j0:j1]) or "(not heard)", t0))
    return out


def resnap(mp3, timing, rules):
    """Line boundaries come from the cuts, and a cut can carry the first words of the next line. Transcribe the
    finished section and move each boundary to where the next line's first two words are actually heard."""
    ws = transcribe(decode(mp3), RESNAP_MODEL); toks = [w[0] for w in ws]; moved = 0
    # only lines that follow each other directly: never move a start across a *(pause)* of silence
    pairs = [(a_, b_) for a_, b_ in zip(timing, timing[1:]) if "text" in a_ and "text" in b_
             and not a_.get("missing") and not b_.get("missing")]
    for a_, b_ in pairs:
        first = tokens(clean(re.sub(r"^\[\w+\]\s*", "", b_["text"]), rules))[:2]
        if len(first) < 2: continue
        hits = [ws[i][1] for i in range(len(ws) - 1) if toks[i:i + 2] == first
                and b_["start"] - 6 < ws[i][1] < b_["start"] + 3 and ws[i][1] > a_["start"] + 0.5]
        if not hits: continue
        ts = min(hits, key=lambda x: abs(x - b_["start"]))
        if abs(ts - b_["start"]) > 0.4:
            a_["end"] = round(max(a_["start"] + 0.3, ts - 0.05), 3); b_["start"] = round(ts, 3); moved += 1
    return moved


def words_of(f, audio, model=None):
    """transcribe() with a disk cache next to the raw files (voice/raw/.whisper/, not committed), keyed by the file's
    bytes and the model: a re-run after a few fix files doesn't transcribe a 20-minute take again."""
    import hashlib
    name = model or MODEL
    h = hashlib.sha1((name + (VERBATIM if "large" in str(name) else "")).encode() + Path(f).read_bytes()).hexdigest()[:16]
    c = Path(f).parent / ".whisper" / f"{Path(f).stem}-{h}.json"
    if c.exists():
        try: return [tuple(w) for w in json.loads(c.read_text())]
        except ValueError: pass
    ws = transcribe(audio, name)
    try:
        c.parent.mkdir(exist_ok=True); c.write_text(json.dumps(ws))
    except OSError: pass
    return ws


def line_files_in(lines_dir):
    """Per-line recordings from the teleprompter: {(section number, line number): Path}, plus the manifest's
    {(section, line): text as recorded} and a list of files whose names don't fit. The newest file wins a tie."""
    found, said, odd = {}, {}, []
    if not lines_dir.is_dir(): return found, said, odd
    by_name = {}
    mf = lines_dir / "manifest.json"
    if mf.exists():
        try:
            for e in json.loads(mf.read_text()).get("lines", []):
                sm, ln = re.search(r"\d+", str(e.get("section", ""))), e.get("line")
                if sm and str(ln).isdigit():
                    key = (int(sm.group()), int(ln))
                    if e.get("file"): by_name[str(e["file"]).lower()] = key
                    if e.get("text"): said[key] = e["text"]
        except (ValueError, AttributeError) as err:
            print(f"WARNING: {mf} unreadable ({err}), using file names only", file=sys.stderr)
    for f in lines_dir.iterdir():
        if f.suffix.lower() not in AUDIO: continue
        m = LINE_FILE.fullmatch(f.stem.lower())
        key = (int(m.group(1)), int(m.group(2))) if m else by_name.get(f.name.lower())
        if key is None: odd.append(f); continue
        if key not in found or f.stat().st_mtime > found[key].stat().st_mtime: found[key] = f
    return found, said, odd


def from_line_file(f, want, no_tidy):
    """One teleprompter line file -> (clip, tidy counts, match score, words heard), or None if it is silent.
    Silence trimmed; if the owner restarted the line inside the file, the last full attempt is kept; then the
    same tidy as long takes (pauses shortened, uh/um cut, repeated words cut) with this file's own transcription."""
    au = decode(f); isx = islands(au)
    n0 = {"pause": 0, "filler": 0, "repeat": 0}
    if not isx: return None
    dur = len(au) / SR
    a0, a1 = max(0.0, isx[0][0] - 0.08), min(dur, isx[-1][1] + 0.12)
    wl = words_of(f, au)
    sc = 0.0
    if wl and want:
        sc, i0, i1 = find_line(want, wl, 0, 10**6)
        if i0 is not None and sc >= 0.75 and wl[i0][1] - a0 > 1.0:      # a restart: keep the last full attempt
            a0 = max(a0, snap(isx, wl[i0][1], wl[i1 - 1][2], 0.0, dur)[0])
    wl = [w for w in wl if w[2] > a0 + 0.02 and w[1] < a1]
    if no_tidy: return au[int(a0 * SR):int(a1 * SR)].copy(), n0, sc, wl
    clip, nt = tidy(au, isx, a0, a1, wl, want)
    return clip, nt, sc, wl


def main():
    global MODEL, RESNAP_MODEL
    ap = argparse.ArgumentParser()
    ap.add_argument("video")
    ap.add_argument("--only", type=int)
    ap.add_argument("--keep-gaps", action="store_true", help="keep the owner's own pauses (up to 1.2 s) instead of house gaps")
    ap.add_argument("--no-tidy", action="store_true", help="don't clean inside lines (pauses, uh/um, repeated words)")
    ap.add_argument("--model", default=MODEL, help=f"faster-whisper model name or path (default {MODEL}; small.en is the old, fast one)")
    ap.add_argument("--resnap-model", default=RESNAP_MODEL, help=f"model for the boundary re-check of each finished section (default {RESNAP_MODEL})")
    ap.add_argument("--denoise", choices=("rnnoise", "afftdn", "off"), default="rnnoise",
                    help="noise removal in the polish: rnnoise (default), afftdn (the old light FFT one) or off")
    a = ap.parse_args()
    MODEL, RESNAP_MODEL = a.model, a.resnap_model
    chain = polish_chain(a.denoise)
    video = Path(a.video)
    raw_dir = video / "voice" / "raw"
    files = sorted(f for f in raw_dir.iterdir() if f.suffix.lower() in AUDIO) if raw_dir.exists() else []
    line_files, said, odd = line_files_in(raw_dir / "lines")
    if not files and not line_files:
        sys.exit(f"no recordings in {raw_dir}")
    print(f"model {MODEL} (resnap {RESNAP_MODEL}); {len(line_files)} line file(s) in voice/raw/lines", flush=True)
    rules = load_pronounce()
    secs = sections((video / "script.md").read_text())

    # Each source = (audio, words). Fixes first, then per-section files, then long takes in name order.
    cache = {}
    def source(f):
        if f not in cache:
            audio = decode(f); print("transcribing", f.name, f"{len(audio)/SR:.0f}s", flush=True)
            cache[f] = (audio, words_of(f, audio))
        return cache[f]
    per_sec = {f.stem.lower(): f for f in files if re.fullmatch(r"vo\d+", f.stem.lower())}
    fixes = {f.stem.lower()[4:]: f for f in files if re.fullmatch(r"fix-vo\d+", f.stem.lower())}
    exact = {}
    for f in files:
        m = re.fullmatch(r"fix-(vo\d+)-(\d+)", f.stem.lower())
        if m: exact[(m.group(1), int(m.group(2)))] = f
    takes = [f for f in files if f not in per_sec.values() and f not in fixes.values() and f not in exact.values()]
    long_words, long_audio, offs = [], [], 0
    for f in takes:                                         # stitch long takes into one stream
        au, ws = source(f)
        long_words += [(t, s + offs / SR, e + offs / SR, *r) for t, s, e, *r in ws]
        long_audio.append(au); offs += len(au)
    long_audio = np.concatenate(long_audio) if long_audio else np.zeros(0, np.float32)
    lp, lend = 0, 0.0                                       # pointer into the long-take stream
    long_isl = islands(long_audio) if len(long_audio) else []
    n_line = 0
    report = []; checks = []; tidied = {"pause": 0, "filler": 0, "repeat": 0}; (video / "voice").mkdir(exist_ok=True)

    for name, lines in secs:
        if a.only and int(name[2:]) != a.only:
            # still advance the long-take pointer past this section so later sections line up
            if not per_sec.get(name) and long_words:
                for line in lines:
                    if line.startswith("*("): continue
                    sc, i0, i1 = find_line(tokens(clean(line, rules)), long_words, lp, 40 + 4 * len(line.split()))
                    if i1 and sc >= 0.6: lp, lend = i1, long_words[i1 - 1][2]
            continue
        srcs = []
        if name in fixes: srcs.append(("fix", *source(fixes[name])))
        if name in per_sec: srcs.append(("sec", *source(per_sec[name])))
        if long_words: srcs.append(("long", long_audio, long_words))
        ptr = {k: 0 for k, *_ in srcs}; ptr["long"] = lp
        ends = {k: 0.0 for k, *_ in srcs}; ends["long"] = lend; isl = {}
        if "long" in dict((k, 1) for k, *_ in srcs): isl["long"] = long_isl
        parts, t, timing, k = [], 0.0, [], 0
        from_file = False                                   # did the previous line come from its own file?
        spoken_lines = [re.sub(r"^\[\w+\]\s*", "", x) for x in lines if not x.startswith("*(")]
        for line in lines:
            pause = re.match(r"\*\(pause (\d+) seconds?", line)
            if pause:
                d = int(pause.group(1)); parts.append(np.zeros(SR * d, np.float32))
                timing.append({"pause": True, "start": round(t, 3), "end": round(t + d, 3)}); t += d; continue
            if line.startswith("*(beat"):
                parts.append(np.zeros(int(SR * 0.8), np.float32)); t += 0.8; continue
            if line.startswith("*("): continue
            spoken = re.sub(r"^\[\w+\]\s*", "", line)
            k += 1
            key = (int(name[2:]), k)
            lf, ex = line_files.get(key), exact.get((name, k))
            if lf and ex and ex.stat().st_mtime > lf.stat().st_mtime: lf = None      # the newer recording wins
            from_file, prev_file = bool(lf or ex), from_file
            if lf or ex:                                    # this line has its own file: step the long take past its copy
                lw = tokens(clean(spoken, rules))
                if long_words and lw:
                    s2, _, j1 = find_line(lw, long_words, ptr.get("long", lp), 40 + 4 * len(lw))
                    if j1 and s2 >= 0.75:
                        ptr["long"] = lp = j1; ends["long"] = max(ends.get("long", 0.0), long_words[j1 - 1][2])
            if lf:                                          # teleprompter file = this line, tidied with its own words
                want = tokens(clean(spoken, rules))
                got = from_line_file(lf, want, a.no_tidy)
                if got is None:
                    report.append(f"- {name} line {k}: the line file {lf.name} is silent, check by ear: {spoken}")
                else:
                    clip, nt, sc, wl = got; n_line += 1
                    for kk in tidied: tidied[kk] += nt[kk]
                    fade = min(len(clip) // 4, int(0.012 * SR))
                    if fade: clip[:fade] *= np.linspace(0, 1, fade); clip[-fade:] *= np.linspace(1, 0, fade)
                    for sw, heard, ts in suspects(want, wl):
                        checks.append(f"- {name} line {k} ({ts - wl[0][1] if wl else 0:.0f} s into the line): **{sw}** (heard: {heard}). Line: {spoken}")
                    if sc < 0.7:
                        report.append(f"- {name} line {k}: the line file only partly matches the script ({sc:.0%}), check by ear: {spoken}")
                    if key in said and SequenceMatcher(None, tokens(clean(said[key], rules)), want, autojunk=False).ratio() < 0.9:
                        report.append(f"- {name} line {k}: the script changed after this was recorded, check by ear: {spoken}")
                    g = gap_after(spoken, True)
                    parts += [clip, np.zeros(int(SR * g), np.float32)]
                    timing.append({"text": line, "who": None, "start": round(t, 3), "end": round(t + len(clip) / SR, 3)})
                    t += len(clip) / SR + g; continue
            if ex:                                          # whole file = this line
                au = decode(ex); isx = islands(au)
                a0, a1 = (max(0, isx[0][0] - 0.08), min(len(au) / SR, isx[-1][1] + 0.12)) if isx else (0, len(au) / SR)
                clip = au[int(a0 * SR):int(a1 * SR)].copy()
                fade = min(len(clip) // 4, int(0.012 * SR))
                if fade: clip[:fade] *= np.linspace(0, 1, fade); clip[-fade:] *= np.linspace(1, 0, fade)
                g = gap_after(spoken, True)
                parts += [clip, np.zeros(int(SR * g), np.float32)]
                timing.append({"text": line, "who": None, "start": round(t, 3), "end": round(t + len(clip) / SR, 3)})
                t += len(clip) / SR + g; continue
            want = tokens(clean(spoken, rules))
            best = None
            for kind, audio, words in srcs:                 # fix files win if they contain the line at all
                sc, i0, i1 = find_line(want, words, ptr[kind] if kind != "fix" else 0,
                                       10**6 if kind == "fix" else 40 + 4 * len(want))
                if i0 is not None and (best is None or sc > best[0] + (0.0 if best[4] != "fix" else 0.15)):
                    best = (sc, i0, i1, audio, kind, words)
                if kind == "fix" and sc >= 0.75: break
            if (best is None or best[0] < 0.5) and long_words and want:
                # Second listen: big Whisper models sometimes skip a short phrase ("Checkpoint two. Pause and
                # answer.") inside a long take. Transcribe just the next stretch after the last cut on its own.
                w0 = ends["long"]; w1 = min(len(long_audio) / SR, w0 + min(40.0, 10.0 + len(want) / 2))
                for m in ((MODEL, RESNAP_MODEL) if w1 - w0 > 1.0 else ()):     # the small model hears it differently
                    sub = [(tk, st + w0, en + w0, pr) for tk, st, en, pr in
                           transcribe(long_audio[int(w0 * SR):int(w1 * SR)], m)]
                    sc, i0, i1 = find_line(want, sub, 0, 10**6)
                    if i0 is not None and sc >= 0.7:
                        best = (sc, i0, i1, long_audio, "rescue", sub)
                        report.append(f"- {name}: found on a second listen ({sc:.0%}), check by ear: {spoken}"); break
            if best is None or best[0] < 0.5:
                report.append(f"- **{name}: NOT FOUND**: {spoken}")
                d = max(1.0, len(want) / 3.0)               # keep the line's slot (silent) so cues stay in place
                parts.append(np.zeros(int(SR * (d + 0.3)), np.float32))
                timing.append({"text": line, "who": None, "start": round(t, 3), "end": round(t + d, 3), "missing": True})
                t += d + 0.3; continue
            sc, i0, i1, audio, kind, words = best
            sk = "long" if kind == "rescue" else kind          # the source whose pointer/cut end this line moves
            if kind != "fix" and ((name, k + 1) in exact or (int(name[2:]), k + 1) in line_files) and k < len(spoken_lines):
                # the next line comes from its own fix/line file: don't let this line swallow the take's copy of it
                nw = tokens(clean(spoken_lines[k], rules))
                _, j0, _ = find_line(nw, words, i0 + 1, 40 + 4 * len(nw))
                if j0 is not None and i0 < j0 < i1: i1 = j0
            if kind not in ("fix", "rescue"): ptr[kind] = i1
            if kind == "long": lp = i1
            ws, we = words[i0][1], words[i1 - 1][2]
            lo = ends[sk] if kind != "fix" else 0.0                     # never reuse sound given to the previous line
            if prev_file and kind in ("long", "sec"):
                # the previous line came from its own file, so the take's copy of it (whose match can end a few
                # words early) must not leak into this line: start no earlier than just before this line's words
                lo = max(lo, ws - 0.25)
            nxt = [w[1] for w in words[i1:i1 + 1]]
            hi = (nxt[0] - 0.02) if nxt else len(audio) / SR
            if sk not in isl: isl[sk] = islands(audio)
            a0, a1 = snap(isl[sk], ws, we, lo, max(hi, we))
            a1 = min(a1, len(audio) / SR)
            if kind != "fix": ends[sk] = a1
            if kind == "rescue":                            # carry on in the long take after this line
                # the re-heard stretch replaces the take's words there (the big model's timing is off around a
                # skipped phrase), so the next lines are matched against what was really said
                wa, wb = w0, w1
                long_words[:] = [w for w in long_words if w[1] < wa] + words + [w for w in long_words if w[1] >= wb]
                lp = ptr["long"] = next((j for j in range(len(long_words)) if long_words[j][1] >= a1 - 0.05), len(long_words))
            wl = [w for w in words[i0:i1]]
            if a.no_tidy: clip = audio[int(a0 * SR):int(a1 * SR)].copy()
            else:
                clip, nt = tidy(audio, isl[sk], a0, a1, wl, want)
                for kk in tidied: tidied[kk] += nt[kk]
            fade = min(len(clip) // 4, int(0.012 * SR))
            if fade: clip[:fade] *= np.linspace(0, 1, fade); clip[-fade:] *= np.linspace(1, 0, fade)
            for sw, heard, ts in suspects(want, wl):
                checks.append(f"- {name} line {k} ({ts - wl[0][1] if wl else 0:.0f} s into the line): **{sw}** (heard: {heard}). Line: {spoken}")
            if sc < 0.85:
                report.append(f"- {name}: partial match ({sc:.0%}), check by ear: {spoken}")
            g = gap_after(spoken, True)
            if a.keep_gaps and kind != "fix" and i1 < len(words):
                g = min(1.2, max(0.35, words[i1][1] - words[i1 - 1][2]))
            parts += [clip, np.zeros(int(SR * g), np.float32)]
            timing.append({"text": line, "who": None, "start": round(t, 3), "end": round(t + len(clip) / SR, 3)})
            t += len(clip) / SR + g
        lend = ends.get("long", lend)
        if not timing:
            report.append(f"- **{name}: nothing recorded**"); continue
        with tempfile.NamedTemporaryFile(suffix=".wav") as tmp:
            sf.write(tmp.name, np.concatenate(parts), SR)
            out = video / "voice" / f"{name}.mp3"
            subprocess.run(["ffmpeg", "-nostdin", "-loglevel", "error", "-y", "-i", tmp.name, "-af",
                            chain + "loudnorm=I=-16:TP=-1.5", "-c:a", "libmp3lame", "-b:a", "160k", str(out)], check=True)
        if not a.no_tidy:
            mv = resnap(out, timing, rules)
            if mv: report.append(f"- {name}: {mv} line start(s) moved to where the words are heard")
        (video / "voice" / f"{name}.json").write_text(json.dumps(timing, indent=1, ensure_ascii=False))
        print("made", out, f"{t:.1f}s", flush=True)

    if line_files:
        names = {int(n[2:]): sum(1 for x in ls if not x.startswith("*(")) for n, ls in secs}
        for (sn, ln), f in sorted(line_files.items()):
            if (not a.only or sn == a.only) and ln > names.get(sn, 0): report.append(f"- file lines/{f.name} has no matching script line (script changed?)")
    for f in odd: report.append(f"- file lines/{f.name}: name not understood (expected voNN-LL), not used")
    rep = video / "voice" / "align-report.md"
    (video / "voice" / "PLACEHOLDER").unlink(missing_ok=True)
    how = (f"Transcribed with {MODEL}. Noise removal: "
           + ("off" if a.denoise == "off" else "RNNoise" if "arnndn" in chain else "afftdn") + "."
           + (f" {n_line} line(s) taken from teleprompter files in voice/raw/lines." if line_files else ""))
    rep.write_text("# Recording check\n\n" + how + "\n\n" + ("\n".join(report) if report else "All lines found.") + "\n\n"
                   + f"## Cleaned inside lines\n{tidied['pause']} long pauses shortened, {tidied['filler']} uh/um/breath sounds cut, "
                   + f"{tidied['repeat']} repeated words and restarts cut.\n\n## Listen to these words (possible mispronunciation or mumble)\n"
                   + "Re-record a line only if it sounds wrong: redo it on the teleprompter page, or save it as voice/raw/fix-voNN-L.m4a (L = line number).\n\n"
                   + ("\n".join(checks) if checks else "None.") + "\n")
    print(rep.read_text())


if __name__ == "__main__":
    main()
