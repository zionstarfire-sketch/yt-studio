"""Turn the owner's own recording into the main video's voiceover (owner's choice, 21 Dec 2026).

    python3 tools/tts/align.py videos/<folder> [--only 4] [--keep-gaps]

Put the raw recordings in videos/<folder>/voice/raw/ in any audio format a phone makes (m4a, mp3, wav, ogg, aac):
  - one file per section: vo01.m4a, vo02.m4a, ...           (best), or
  - one or more long takes: take1.m4a, take2.m4a, ... read straight through the script in order.
Retakes are fine: if a line is said twice, the LAST good take is kept. Stumbles, "uhm" and long pauses are cut.

What it does: transcribes with Whisper (faster-whisper small.en, word timestamps), finds every script line in the
transcript in order, cuts each line out of the recording, then joins the lines with natural pauses (the same
gap rules as the AI voice) and polishes the sound (rumble filter, light noise reduction, de-ess, gentle
compression, loudness -16 LUFS). It writes voice/voNN.mp3 + voice/voNN.json in exactly the format the edit uses,
so scenes.js cues (K.c / K.w) work unchanged. *(pause N seconds)* and *(beat)* directions become silence.

voice/align-report.md lists lines it could not find (re-record just those, as voice/raw/fix-voNN.m4a: it is
searched before everything else) and lines that only partly matched (check them by ear).
A file named fix-voNN-L.m4a (L = the line's number among that section's spoken lines, from 1) is used whole for
that one line, with no matching: for a line Whisper keeps mishearing. A line that is still not found keeps a short
silence in its place (marked "missing" in the json), so the edit's cues stay on the right lines.
"""
import argparse, json, re, subprocess, sys, tempfile
from difflib import SequenceMatcher
from pathlib import Path
import numpy as np, soundfile as sf

sys.path.insert(0, str(Path(__file__).resolve().parent))
from voice import sections, clean, load_pronounce, gap_after  # noqa: E402

SR = 24000
POLISH = ("highpass=f=80,afftdn=nr=10:nf=-45,deesser=i=0.35,"
          "equalizer=f=250:t=q:w=1:g=-1.5,equalizer=f=4000:t=q:w=1.2:g=1.2,"
          "acompressor=threshold=-21dB:ratio=2.5:attack=8:release=150,")
AUDIO = (".m4a", ".mp3", ".wav", ".ogg", ".aac", ".flac", ".opus", ".webm", ".mp4")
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


_model = None
def transcribe(audio):
    global _model
    if _model is None:
        from faster_whisper import WhisperModel
        _model = WhisperModel("small.en", device="cpu", compute_type="int8", cpu_threads=4)
    a16 = subprocess.run(["ffmpeg", "-nostdin", "-loglevel", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1",
                          "-i", "-", "-f", "f32le", "-ar", "16000", "-"], input=audio.tobytes(),
                         capture_output=True, check=True).stdout
    segs, _ = _model.transcribe(np.frombuffer(a16, np.float32), word_timestamps=True, language="en",
                                vad_filter=True, condition_on_previous_text=False)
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


def tidy(audio, isl, a0, a1, wl):
    """Clean INSIDE one line (owner's request, 24 Dec 2026): pauses longer than 0.3 s are shortened, sounds with
    no word in them (uh, um, breaths, clicks) are dropped, and a word said twice in a row keeps only the second.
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
    cutpts, j = [], 0
    while j < len(wl) - 1:                                 # "the the" / "glucose reabsorption glucose reabsorption"
        hit = 0
        for m in (4, 3, 2, 1):
            a_, b_ = [w[0] for w in wl[j:j + m]], [w[0] for w in wl[j + m:j + 2 * m]]
            if len(b_) == m and a_ == b_ and wl[j + m][1] - wl[j][1] < 4.0: hit = m; break
        if not hit: j += 1; continue
        c0, c1 = wl[j][1], wl[j + hit][1]; out = []
        for x, y in keep:
            if y <= c0 or x >= c1: out.append([x, y]); continue
            if x < c0: out.append([x, c0])
            if y > c1: out.append([c1, y])
        keep = [sp for sp in out if sp[1] - sp[0] > 0.04]; n["repeat"] += 1; cutpts.append(c0); j += hit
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
    ws = transcribe(decode(mp3)); toks = [w[0] for w in ws]; moved = 0
    lines = [x for x in timing if "text" in x and not x.get("missing")]
    for a_, b_ in zip(lines, lines[1:]):
        first = tokens(clean(re.sub(r"^\[\w+\]\s*", "", b_["text"]), rules))[:2]
        if len(first) < 2: continue
        hits = [ws[i][1] for i in range(len(ws) - 1) if toks[i:i + 2] == first
                and b_["start"] - 6 < ws[i][1] < b_["start"] + 3 and ws[i][1] > a_["start"] + 0.5]
        if not hits: continue
        ts = min(hits, key=lambda x: abs(x - b_["start"]))
        if abs(ts - b_["start"]) > 0.4:
            a_["end"] = round(max(a_["start"] + 0.3, ts - 0.05), 3); b_["start"] = round(ts, 3); moved += 1
    return moved


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("video")
    ap.add_argument("--only", type=int)
    ap.add_argument("--keep-gaps", action="store_true", help="keep the owner's own pauses (up to 1.2 s) instead of house gaps")
    ap.add_argument("--no-tidy", action="store_true", help="don't clean inside lines (pauses, uh/um, repeated words)")
    a = ap.parse_args()
    video = Path(a.video)
    raw_dir = video / "voice" / "raw"
    files = sorted(f for f in raw_dir.iterdir() if f.suffix.lower() in AUDIO) if raw_dir.exists() else []
    if not files:
        sys.exit(f"no recordings in {raw_dir}")
    rules = load_pronounce()
    secs = sections((video / "script.md").read_text())

    # Each source = (audio, words). Fixes first, then per-section files, then long takes in name order.
    cache = {}
    def source(f):
        if f not in cache:
            audio = decode(f); print("transcribing", f.name, f"{len(audio)/SR:.0f}s", flush=True)
            cache[f] = (audio, transcribe(audio))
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
    report = []; checks = []; tidied = {"pause": 0, "filler": 0, "repeat": 0}; (video / "voice").mkdir(exist_ok=True)

    for name, lines in secs:
        if a.only and int(name[2:]) != a.only:
            # still advance the long-take pointer past this section so later sections line up
            if not per_sec.get(name) and long_words:
                for line in lines:
                    if line.startswith("*("): continue
                    sc, i0, i1 = find_line(tokens(clean(line, rules)), long_words, lp, 40 + 4 * len(line.split()))
                    if i1 and sc >= 0.6: lp = i1
            continue
        srcs = []
        if name in fixes: srcs.append(("fix", *source(fixes[name])))
        if name in per_sec: srcs.append(("sec", *source(per_sec[name])))
        if long_words: srcs.append(("long", long_audio, long_words))
        ptr = {k: 0 for k, *_ in srcs}; ptr["long"] = lp
        ends = {k: 0.0 for k, *_ in srcs}; ends["long"] = lend; isl = {}
        if "long" in dict((k, 1) for k, *_ in srcs): isl["long"] = long_isl
        parts, t, timing, k = [], 0.0, [], 0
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
            if (name, k) in exact:                          # whole file = this line
                au = decode(exact[(name, k)]); isx = islands(au)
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
            if best is None or best[0] < 0.5:
                report.append(f"- **{name}: NOT FOUND**: {spoken}")
                d = max(1.0, len(want) / 3.0)               # keep the line's slot (silent) so cues stay in place
                parts.append(np.zeros(int(SR * (d + 0.3)), np.float32))
                timing.append({"text": line, "who": None, "start": round(t, 3), "end": round(t + d, 3), "missing": True})
                t += d + 0.3; continue
            sc, i0, i1, audio, kind, words = best
            if kind != "fix" and (name, k + 1) in exact and k < len(spoken_lines):
                # the next line comes from its own fix file: don't let this line swallow the take's copy of it
                nw = tokens(clean(spoken_lines[k], rules))
                _, j0, _ = find_line(nw, words, i0 + 1, 40 + 4 * len(nw))
                if j0 is not None and i0 < j0 < i1: i1 = j0
            if kind != "fix": ptr[kind] = i1
            if kind == "long": lp = i1
            ws, we = words[i0][1], words[i1 - 1][2]
            lo = ends[kind] if kind != "fix" else 0.0                   # never reuse sound given to the previous line
            nxt = [w[1] for w in words[i1:i1 + 1]]
            hi = (nxt[0] - 0.02) if nxt else len(audio) / SR
            if kind not in isl: isl[kind] = islands(audio)
            a0, a1 = snap(isl[kind], ws, we, lo, max(hi, we))
            a1 = min(a1, len(audio) / SR)
            if kind != "fix": ends[kind] = a1
            wl = [w for w in words[i0:i1]]
            if a.no_tidy: clip = audio[int(a0 * SR):int(a1 * SR)].copy()
            else:
                clip, nt = tidy(audio, isl[kind], a0, a1, wl)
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
                            POLISH + "loudnorm=I=-16:TP=-1.5", "-c:a", "libmp3lame", "-b:a", "160k", str(out)], check=True)
        if not a.no_tidy:
            mv = resnap(out, timing, rules)
            if mv: report.append(f"- {name}: {mv} line start(s) moved to where the words are heard")
        (video / "voice" / f"{name}.json").write_text(json.dumps(timing, indent=1, ensure_ascii=False))
        print("made", out, f"{t:.1f}s", flush=True)

    rep = video / "voice" / "align-report.md"
    (video / "voice" / "PLACEHOLDER").unlink(missing_ok=True)
    rep.write_text("# Recording check\n\n" + ("\n".join(report) if report else "All lines found.") + "\n\n"
                   + f"## Cleaned inside lines\n{tidied['pause']} long pauses shortened, {tidied['filler']} uh/um/breath sounds cut, "
                   + f"{tidied['repeat']} repeated words cut.\n\n## Listen to these words (possible mispronunciation or mumble)\n"
                   + "Re-record a line only if it sounds wrong: save it as voice/raw/fix-voNN-L.m4a (L = line number).\n\n"
                   + ("\n".join(checks) if checks else "None.") + "\n")
    print(rep.read_text())


if __name__ == "__main__":
    main()
