"""
Generates a frame-accurate voiceover for the AI Automation commercial.

Uses Microsoft Edge TTS (free, no API key) via the edge-tts package.
Segments are generated per-scene, padded/trimmed to exact duration,
then concatenated into a single voiceover.wav.

Run:  python scripts/generate-voiceover.py
"""

import asyncio
import os
import subprocess
import sys
import tempfile
import shutil

# ── Config ──────────────────────────────────────────────────────────────────
FFMPEG = os.path.join(
    os.path.dirname(__file__), "..",
    "node_modules", "@remotion", "compositor-win32-x64-msvc", "ffmpeg.exe"
)
OUT_WAV   = os.path.join(os.path.dirname(__file__), "..", "public", "audio", "voiceover.wav")
VOICE     = "en-US-GuyNeural"   # Smooth, professional male — closest to EL "Callum"
RATE      = "-5%"               # Slightly slower for clarity
PITCH     = "-2Hz"              # Slightly deeper for authority

# ── Scene segments ───────────────────────────────────────────────────────────
# Each entry: (target_seconds, narration_text)
# Total must equal 45 s
SEGMENTS = [
    # Scene 1 — Hook (5 s)
    (
        5.0,
        "Your business is losing time... every day."
    ),
    # Scene 2 — Problem (10 s)
    (
        10.0,
        "Manual work. Chaos. "
        "Employees repeating the same tasks over and over. "
        "Hours wasted. "
        "Opportunities... lost."
    ),
    # Scene 3 — Solution (5 s)
    (
        5.0,
        "Introducing... AI Automation. "
        "Intelligent. Seamless. Powerful."
    ),
    # Scene 4 — Features (18 s)
    (
        18.0,
        "Automated dashboards at your fingertips. "
        "WhatsApp automation — 24/7 customer engagement. "
        "CRM that works while you sleep. "
        "Invoices generated automatically. "
        "Real-time reports and analytics. "
        "AI-powered customer support."
    ),
    # Scene 5 — Results (4 s)
    (
        4.0,
        "Automate your business. Save time. Increase profits."
    ),
    # Scene 6 — CTA (3 s)
    (
        3.0,
        "Book your free consultation today."
    ),
]


# ── Helpers ──────────────────────────────────────────────────────────────────

def ffmpeg(*args: str) -> subprocess.CompletedProcess:
    cmd = [FFMPEG, "-y", *args]
    result = subprocess.run(cmd, capture_output=True, text=True)
    if result.returncode != 0:
        print(f"  ffmpeg error:\n{result.stderr[-600:]}", file=sys.stderr)
    return result


def get_duration(path: str) -> float:
    """Return audio duration in seconds via ffprobe embedded in ffmpeg."""
    result = subprocess.run(
        [FFMPEG, "-i", path, "-hide_banner"],
        capture_output=True, text=True
    )
    for line in (result.stdout + result.stderr).splitlines():
        if "Duration:" in line:
            time_str = line.split("Duration:")[1].split(",")[0].strip()
            h, m, s = time_str.split(":")
            return float(h) * 3600 + float(m) * 60 + float(s)
    return 0.0


def fit_audio(src: str, target_seconds: float, dst: str):
    """Stretch / pad the audio at src to exactly target_seconds → dst (WAV)."""
    actual = get_duration(src)
    if actual <= 0:
        # fallback: generate silence
        ffmpeg(
            "-f", "lavfi", "-i", f"anullsrc=r=44100:cl=stereo",
            "-t", str(target_seconds),
            dst
        )
        return

    ratio = actual / target_seconds

    if 0.85 <= ratio <= 1.15:
        # Within ±15%: use atempo to speed up / slow down
        atempo = actual / target_seconds
        # atempo must be 0.5–2.0; chain if needed
        filters = _build_atempo(atempo)
        ffmpeg(
            "-i", src,
            "-af", filters + f",apad=whole_dur={target_seconds}",
            "-t", str(target_seconds),
            dst
        )
    elif ratio > 1.15:
        # Too long: trim (shouldn't happen with well-tuned text)
        ffmpeg("-i", src, "-t", str(target_seconds), dst)
    else:
        # Too short: pad end with silence
        ffmpeg(
            "-i", src,
            "-af", f"apad=whole_dur={target_seconds}",
            "-t", str(target_seconds),
            dst
        )


def _build_atempo(rate: float) -> str:
    """Build an ffmpeg atempo filter chain (each node 0.5–2.0)."""
    filters = []
    r = rate
    while r < 0.5:
        filters.append("atempo=0.5")
        r /= 0.5
    while r > 2.0:
        filters.append("atempo=2.0")
        r /= 2.0
    filters.append(f"atempo={r:.4f}")
    return ",".join(filters)


async def generate_segment(text: str, out_path: str):
    """Generate a single TTS segment via edge-tts."""
    import edge_tts
    communicate = edge_tts.Communicate(text, VOICE, rate=RATE, pitch=PITCH)
    await communicate.save(out_path)


# ── Main ─────────────────────────────────────────────────────────────────────

async def main():
    import edge_tts  # noqa — verify import early

    tmp = tempfile.mkdtemp(prefix="remotion-vo-")
    try:
        fitted_paths = []
        total_target = sum(dur for dur, _ in SEGMENTS)
        print(f"\n🎙  Generating voiceover — {len(SEGMENTS)} segments, {total_target:.0f}s total")
        print(f"   Voice : {VOICE}  |  Rate: {RATE}  |  Pitch: {PITCH}\n")

        for i, (target, text) in enumerate(SEGMENTS, start=1):
            print(f"  [{i}/{len(SEGMENTS)}] Segment {i}  ({target:.0f}s) — generating TTS …")
            raw_mp3   = os.path.join(tmp, f"seg{i}_raw.mp3")
            fitted_wav = os.path.join(tmp, f"seg{i}_fit.wav")

            await generate_segment(text, raw_mp3)

            actual = get_duration(raw_mp3)
            print(f"           TTS duration: {actual:.2f}s → fitting to {target:.1f}s …")

            fit_audio(raw_mp3, target, fitted_wav)
            fitted_paths.append(fitted_wav)
            print(f"           ✓ done")

        # ── Concatenate all segments ────────────────────────────────────────
        print(f"\n  Concatenating {len(fitted_paths)} segments …")
        concat_list = os.path.join(tmp, "concat.txt")
        with open(concat_list, "w") as f:
            for p in fitted_paths:
                f.write(f"file '{p}'\n")

        ffmpeg(
            "-f", "concat", "-safe", "0",
            "-i", concat_list,
            "-ar", "44100", "-ac", "2",
            "-sample_fmt", "s16",
            OUT_WAV
        )

        final_dur = get_duration(OUT_WAV)
        size_kb   = os.path.getsize(OUT_WAV) // 1024

        print(f"\n✅  voiceover.wav — {final_dur:.2f}s  |  {size_kb} KB")
        print(f"   Saved to: {os.path.abspath(OUT_WAV)}\n")

    finally:
        shutil.rmtree(tmp, ignore_errors=True)


if __name__ == "__main__":
    asyncio.run(main())
