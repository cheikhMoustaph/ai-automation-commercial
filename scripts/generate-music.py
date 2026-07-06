"""
Generates a 45-second cinematic ambient background music track
for the AI Automation commercial using pure NumPy + SciPy synthesis.

No external APIs. No internet. Just math.

Music style: Modern cinematic ambient / dark tech
Key: A minor — dark, professional, forward-moving
BPM: 90

Structure mirrors the commercial's arc:
  0–5s   Hook      — sparse, tense intro pad
  5–15s  Problem   — low dark drone, slight dissonance
  15–20s Solution  — swell + brightness emerging
  20–38s Features  — full groove, confident arpeggio
  38–42s Results   — peak energy, triumphant
  42–45s CTA       — resolution, graceful fade

Run:  python scripts/generate-music.py
"""

import numpy as np
from scipy.signal import butter, sosfilt
import wave
import struct
import os

# ── Constants ────────────────────────────────────────────────────────────────
SR   = 44100
DUR  = 45.0
N    = int(SR * DUR)
BPM  = 90
BEAT = 60.0 / BPM          # 0.667s per quarter note
HALF = BEAT * 2
BAR  = BEAT * 4             # 2.667s per bar

OUT  = os.path.join(os.path.dirname(__file__), "..", "public", "audio", "bg-music.wav")

# Global time vector
T = np.linspace(0, DUR, N, endpoint=False)

# ── Note frequencies (A minor / A natural minor scale) ───────────────────────
F = {
    "A1": 55.00,  "C2": 65.41,  "E2": 82.41,
    "A2": 110.00, "C3": 130.81, "E3": 164.81, "G3": 196.00,
    "A3": 220.00, "C4": 261.63, "D4": 293.66, "E4": 329.63,
    "F4": 349.23, "G4": 392.00,
    "A4": 440.00, "C5": 523.25, "E5": 659.25, "G5": 783.99,
    "A5": 880.00,
}

# ── DSP helpers ───────────────────────────────────────────────────────────────

def lpf(signal: np.ndarray, cutoff: float, order: int = 4) -> np.ndarray:
    """Low-pass Butterworth filter."""
    sos = butter(order, cutoff / (SR / 2), btype="low", output="sos")
    return sosfilt(sos, signal)

def hpf(signal: np.ndarray, cutoff: float, order: int = 2) -> np.ndarray:
    """High-pass Butterworth filter."""
    sos = butter(order, cutoff / (SR / 2), btype="high", output="sos")
    return sosfilt(sos, signal)

def reverb(signal: np.ndarray, decay: float = 0.4, delay_s: float = 0.06) -> np.ndarray:
    """Simple comb-filter reverb simulation."""
    delay_n = int(delay_s * SR)
    out = signal.copy()
    for tap, d in enumerate([1.0, 0.55, 0.3, 0.15], start=1):
        dn = delay_n * tap
        if dn < N:
            out[dn:] += signal[: N - dn] * decay * d
    return out

def chorus(signal: np.ndarray, depth: float = 0.003, rate: float = 0.3) -> np.ndarray:
    """Fake stereo chorus via slight pitch variation."""
    lfo   = depth * SR * np.sin(2 * np.pi * rate * T)
    idx   = np.clip(np.arange(N) + lfo.astype(int), 0, N - 1)
    return signal[idx.astype(int)]

def gain_env(t_points: list[float], v_points: list[float]) -> np.ndarray:
    """Build a smooth automation curve from (time, volume) breakpoints."""
    return np.interp(T, t_points, v_points)

# ── Note / pad generators ──────────────────────────────────────────────────

def pad_note(
    freq: float,
    start: float,
    dur: float,
    amp: float = 0.5,
    attack: float = 0.8,
    release: float = 1.2,
    harmonics: list[tuple[float, float]] | None = None,
    detune_cents: float = 0.0,
) -> np.ndarray:
    """Sustained pad note with ADSR and harmonic content."""
    f = freq * (2 ** (detune_cents / 1200))  # apply detune
    local_N = N
    sig = np.sin(2 * np.pi * f * T)
    if harmonics:
        for mult, h_amp in harmonics:
            sig += h_amp * np.sin(2 * np.pi * f * mult * T)
        sig /= (1 + sum(a for _, a in harmonics))

    # ADSR envelope
    s  = int(start   * SR)
    d  = int(dur     * SR)
    a  = int(attack  * SR)
    r  = int(release * SR)
    end = min(s + d, local_N)

    env = np.zeros(local_N)
    env[s : min(s + a, end)] = np.linspace(0, 1, min(a, end - s))
    env[min(s + a, end) : end] = 1.0
    if end < local_N:
        env[end : min(end + r, local_N)] = np.linspace(1, 0, min(r, local_N - end))

    return amp * sig * env


def pluck(
    freq: float,
    start: float,
    dur: float = 0.3,
    amp: float = 0.35,
) -> np.ndarray:
    """Short plucked note (Karplus-Strong inspired via sine + fast decay)."""
    s   = int(start * SR)
    d   = int(dur   * SR)
    end = min(s + d, N)
    sig = np.zeros(N)

    local_t = np.arange(end - s) / SR
    wave = (
        np.sin(2 * np.pi * freq       * local_t)
        + 0.5 * np.sin(2 * np.pi * freq * 2 * local_t)
        + 0.25 * np.sin(2 * np.pi * freq * 3 * local_t)
    ) / 1.75

    # Percussive envelope: fast attack, exponential decay
    env = np.exp(-local_t * (5.0 / dur)) * np.linspace(0, 1, len(local_t)) ** 0.1
    sig[s:end] = amp * wave * env
    return sig


def kick_pulse(start: float, amp: float = 0.25) -> np.ndarray:
    """Soft sub kick: sine sweep from 120 Hz → 40 Hz over 80ms."""
    s     = int(start * SR)
    dur_n = int(0.08  * SR)
    end   = min(s + dur_n, N)
    sig   = np.zeros(N)
    local_t = np.arange(end - s) / SR
    freq_sweep = np.linspace(120, 40, len(local_t))
    phase = 2 * np.pi * np.cumsum(freq_sweep) / SR
    env   = np.exp(-local_t * 40)
    sig[s:end] = amp * np.sin(phase) * env
    return sig


# ── Build the track ───────────────────────────────────────────────────────────

def build_track() -> np.ndarray:
    print("  Synthesizing layers …")
    mix = np.zeros(N, dtype=np.float64)

    PAD_HARM = [(2, 0.30), (3, 0.15), (4, 0.08)]   # pad harmonic series

    # ──────────────────────────────────────────────────────────────────────
    # LAYER 1 — Sub bass drone  (A1 = 55 Hz, runs full track)
    # ──────────────────────────────────────────────────────────────────────
    print("    [1/6] Sub bass …")
    bass = (
        pad_note(F["A1"], 0, 45, amp=0.55, attack=2.0, release=2.0, harmonics=[(2, 0.4), (3, 0.1)])
    )
    # Volume automation: quiet in problem, full in features/results
    bass *= gain_env(
        [0,   3,   5,   15,  20,  38,  42,  45],
        [0.5, 0.6, 0.4, 0.5, 0.8, 0.9, 0.7, 0.0],
    )
    mix += lpf(bass, 180)

    # ──────────────────────────────────────────────────────────────────────
    # LAYER 2 — Dark chord pad  (A minor triad: A2 + C3 + E3)
    # Plays in blocks matching the commercial pacing
    # ──────────────────────────────────────────────────────────────────────
    print("    [2/6] Chord pads …")

    # Hook (0–5 s) — just A2, sparse
    mix += pad_note(F["A2"], 0.0,  5.5, amp=0.30, attack=1.5, release=1.0, harmonics=PAD_HARM)

    # Problem (5–15 s) — Am with added dissonant G3 (minor 7th)
    for root, dur_s, amp_s in [
        (F["A2"], 10, 0.28), (F["C3"], 10, 0.22),
        (F["E3"],  9, 0.18), (F["G3"], 8, 0.12),
    ]:
        mix += pad_note(root, 5.0, dur_s, amp=amp_s, attack=2.0, release=1.5,
                        harmonics=PAD_HARM, detune_cents=3)

    # Solution (15–20 s) — bright swell: add A3, E4
    mix += pad_note(F["A3"], 14.5, 6.0, amp=0.28, attack=1.0, release=1.0, harmonics=PAD_HARM)
    mix += pad_note(F["E4"], 15.5, 5.0, amp=0.20, attack=1.2, release=1.0, harmonics=PAD_HARM)
    mix += pad_note(F["C4"], 16.0, 5.0, amp=0.16, attack=1.5, release=1.0, harmonics=PAD_HARM)

    # Features (20–38 s) — full Am chord in mid range, chorus detuned pairs
    for freq, detune in [
        (F["A3"], 0), (F["A3"], 8), (F["C4"], 0), (F["C4"], -6),
        (F["E4"], 0), (F["E4"], 5),
    ]:
        mix += pad_note(freq, 19.5, 19.0, amp=0.18, attack=0.8, release=1.5,
                        harmonics=PAD_HARM, detune_cents=detune)

    # Results (38–42 s) — triumphant: add A4 + C5 + E5
    mix += pad_note(F["A4"], 37.5, 5.0, amp=0.22, attack=0.5, release=1.5, harmonics=PAD_HARM)
    mix += pad_note(F["C5"], 38.0, 5.0, amp=0.16, attack=0.6, release=1.5, harmonics=PAD_HARM)
    mix += pad_note(F["E5"], 38.5, 5.0, amp=0.12, attack=0.8, release=1.5, harmonics=PAD_HARM)

    # CTA (42–45 s) — resolution: hold A chord, fade
    mix += pad_note(F["A3"], 42.0, 4.0, amp=0.20, attack=0.3, release=2.5, harmonics=PAD_HARM)
    mix += pad_note(F["E4"], 42.0, 4.0, amp=0.14, attack=0.4, release=2.5, harmonics=PAD_HARM)

    # ──────────────────────────────────────────────────────────────────────
    # LAYER 3 — High shimmer / air  (A5 sparkle, very quiet)
    # ──────────────────────────────────────────────────────────────────────
    print("    [3/6] High shimmer …")
    shimmer_raw = (
        pad_note(F["A5"], 0, 45, amp=0.08, attack=3.0, release=2.0)
        + pad_note(F["E5"], 5, 40, amp=0.06, attack=4.0, release=2.0)
    )
    # Slow tremolo on shimmer
    shimmer_raw *= 0.8 + 0.2 * np.sin(2 * np.pi * 0.25 * T)
    mix += hpf(shimmer_raw, 600)

    # ──────────────────────────────────────────────────────────────────────
    # LAYER 4 — Arpeggio  (starts at 15s, peaks 20–38s, fades 38–42s)
    # Pattern: A3 C4 E4 G4 A4  at 1/8 notes = every BEAT/2 = 0.333s
    # ──────────────────────────────────────────────────────────────────────
    print("    [4/6] Arpeggio …")
    arp_pattern = [F["A3"], F["C4"], F["E4"], F["G4"], F["A4"], F["G4"], F["E4"], F["C4"]]
    arp_vol = gain_env(
        [0,   15,  17,  20,  38,  42,  45],
        [0.0, 0.0, 0.5, 1.0, 0.7, 0.2, 0.0],
    )
    arp_layer = np.zeros(N)
    step = BEAT / 2            # 1/8 note duration
    t_cur = 15.0
    while t_cur < 44.5:
        idx = int((t_cur - 15.0) / step) % len(arp_pattern)
        arp_layer += pluck(arp_pattern[idx], t_cur, dur=step * 0.75, amp=0.40)
        t_cur += step
    arp_layer *= arp_vol
    mix += reverb(arp_layer, decay=0.35, delay_s=0.055)

    # ──────────────────────────────────────────────────────────────────────
    # LAYER 5 — Soft kick pulse  (4-on-the-floor from 15s → 42s)
    # ──────────────────────────────────────────────────────────────────────
    print("    [5/6] Soft kick …")
    kick_vol = gain_env(
        [0, 15, 17, 20, 38, 42, 45],
        [0, 0,  0.5, 1.0, 0.8, 0.0, 0.0],
    )
    kick_layer = np.zeros(N)
    t_cur = 15.0
    while t_cur < 42.0:
        kick_layer += kick_pulse(t_cur, amp=0.30)
        t_cur += BEAT
    kick_layer *= kick_vol
    mix += kick_layer

    # ──────────────────────────────────────────────────────────────────────
    # LAYER 6 — Textured noise pad (very subtle room ambience)
    # ──────────────────────────────────────────────────────────────────────
    print("    [6/6] Noise texture …")
    rng   = np.random.default_rng(42)
    noise = rng.standard_normal(N) * 0.012
    # Band-pass: 200–900 Hz gives a "room" character
    noise = lpf(hpf(noise, 200), 900)
    noise *= gain_env([0, 2, 40, 45], [0, 0.5, 0.5, 0])
    mix += noise

    return mix


# ── Master chain ──────────────────────────────────────────────────────────────

def master(signal: np.ndarray) -> np.ndarray:
    """Simple mastering: gentle HPF, soft clip, normalize."""
    print("  Mastering …")
    # Remove DC / sub-rumble below 30 Hz
    signal = hpf(signal, 30, order=2)

    # Soft clip (tanh limiter at 0.95)
    signal = np.tanh(signal / 0.95) * 0.95

    # Overall fade-in / fade-out
    signal *= gain_env([0, 0.5, 43.5, 45], [0, 1, 1, 0])

    # Normalize to -1 dB headroom
    peak = np.max(np.abs(signal))
    if peak > 0:
        signal = signal * (0.89 / peak)

    return signal


# ── WAV writer ────────────────────────────────────────────────────────────────

def save_wav(signal: np.ndarray, path: str):
    """Save mono float64 signal as 16-bit stereo WAV."""
    os.makedirs(os.path.dirname(path), exist_ok=True)
    samples_16 = (signal * 32767).astype(np.int16)
    with wave.open(path, "w") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        # Duplicate mono → stereo
        stereo = np.column_stack([samples_16, samples_16])
        wf.writeframes(stereo.tobytes())
    size_kb = os.path.getsize(path) // 1024
    print(f"\n✅  bg-music.wav — {DUR:.0f}s  |  {size_kb} KB")
    print(f"   Saved to: {os.path.abspath(path)}\n")


# ── Entry point ───────────────────────────────────────────────────────────────

if __name__ == "__main__":
    print("\n🎵  Synthesizing background music …\n")
    print(f"   Style : Cinematic Ambient Dark Tech")
    print(f"   Key   : A minor  |  BPM: {BPM}  |  Duration: {DUR:.0f}s\n")

    track   = build_track()
    mastered = master(track)
    save_wav(mastered, OUT)
