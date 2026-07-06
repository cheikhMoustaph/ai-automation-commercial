import { staticFile } from 'remotion';

/** Frame-accurate SFX event */
export interface SfxEvent {
  /** Global frame to start playback */
  frame: number;
  /** File inside public/audio/sfx/ */
  file: string;
  /** 0–1 master volume for this effect */
  volume: number;
  /** How many frames to keep the Sequence alive (>= clip length) */
  durationFrames: number;
}

// ── Narration ────────────────────────────────────────────────────────────────
export const VOICEOVER_SRC = staticFile('audio/voiceover.wav');

/**
 * Per-scene voiceover volume envelope [globalFrame, volume].
 * Keeps narration audible but not clashing with SFX peaks.
 */
export const VOICEOVER_ENVELOPE: [number, number][] = [
  [0,    0  ],
  [8,    1  ],
  [1340, 1  ],
  [1350, 0  ],
];

// ── Background music ─────────────────────────────────────────────────────────
export const BG_MUSIC_SRC = staticFile('audio/bg-music.wav');

/**
 * Background music volume envelope.
 * Ducks under voiceover, swells at results/CTA.
 */
export const BG_MUSIC_ENVELOPE: [number, number][] = [
  [0,    0    ],
  [20,   0.14 ],   // fade in
  [145,  0.10 ],   // duck slightly at scene cuts
  [155,  0.14 ],
  [445,  0.10 ],
  [460,  0.16 ],   // swell for Solution reveal
  [595,  0.12 ],
  [600,  0.13 ],
  [1135, 0.10 ],
  [1140, 0.18 ],   // swell for Results
  [1255, 0.15 ],
  [1260, 0.20 ],   // peak for CTA
  [1340, 0.20 ],
  [1350, 0    ],   // fade out
];

// ── Sound Effects ─────────────────────────────────────────────────────────────
// All frame values are global (composition timeline).
export const SFX_EVENTS: SfxEvent[] = [
  // Hook — "losing time" impact
  { frame: 38,   file: 'impact.wav',       volume: 0.55, durationFrames: 45 },

  // Scene 1 → 2 transition
  { frame: 142,  file: 'whoosh-out.wav',   volume: 0.45, durationFrames: 27 },
  { frame: 150,  file: 'whoosh-in.wav',    volume: 0.40, durationFrames: 36 },

  // Problem — chaos sting
  { frame: 162,  file: 'chaos.wav',        volume: 0.35, durationFrames: 60 },

  // Problem — task icons appear
  { frame: 175,  file: 'notification.wav', volume: 0.30, durationFrames: 15 },
  { frame: 195,  file: 'notification.wav', volume: 0.25, durationFrames: 15 },
  { frame: 215,  file: 'notification.wav', volume: 0.20, durationFrames: 15 },

  // Scene 2 → 3 transition
  { frame: 442,  file: 'whoosh-out.wav',   volume: 0.40, durationFrames: 27 },
  { frame: 450,  file: 'whoosh-in.wav',    volume: 0.40, durationFrames: 36 },

  // Solution — AI reveal
  { frame: 495,  file: 'reveal.wav',       volume: 0.65, durationFrames: 75 },

  // Scene 3 → 4 transition
  { frame: 592,  file: 'whoosh-out.wav',   volume: 0.35, durationFrames: 27 },
  { frame: 600,  file: 'whoosh-in.wav',    volume: 0.35, durationFrames: 36 },

  // Feature 1 — Dashboard slide-in
  { frame: 603,  file: 'ui-slide.wav',     volume: 0.40, durationFrames: 18 },

  // Feature 2 — WhatsApp
  { frame: 692,  file: 'ui-slide.wav',     volume: 0.40, durationFrames: 18 },
  { frame: 710,  file: 'notification.wav', volume: 0.45, durationFrames: 15 },

  // Feature 3 — CRM
  { frame: 782,  file: 'ui-slide.wav',     volume: 0.40, durationFrames: 18 },
  { frame: 800,  file: 'notification.wav', volume: 0.35, durationFrames: 15 },

  // Feature 4 — Invoices
  { frame: 872,  file: 'ui-slide.wav',     volume: 0.40, durationFrames: 18 },
  { frame: 895,  file: 'invoice.wav',      volume: 0.55, durationFrames: 21 },

  // Feature 5 — Reports
  { frame: 962,  file: 'ui-slide.wav',     volume: 0.40, durationFrames: 18 },
  { frame: 978,  file: 'chart-draw.wav',   volume: 0.45, durationFrames: 30 },

  // Feature 6 — Support
  { frame: 1052, file: 'ui-slide.wav',     volume: 0.40, durationFrames: 18 },
  { frame: 1068, file: 'notification.wav', volume: 0.40, durationFrames: 15 },

  // Scene 4 → 5 transition
  { frame: 1132, file: 'whoosh-out.wav',   volume: 0.40, durationFrames: 27 },
  { frame: 1140, file: 'whoosh-in.wav',    volume: 0.40, durationFrames: 36 },

  // Results — chime on reveal
  { frame: 1150, file: 'chime.wav',        volume: 0.60, durationFrames: 66 },

  // Scene 5 → 6 transition
  { frame: 1252, file: 'whoosh-out.wav',   volume: 0.38, durationFrames: 27 },
  { frame: 1260, file: 'whoosh-in.wav',    volume: 0.38, durationFrames: 36 },

  // CTA — button glow pulse
  { frame: 1308, file: 'button-glow.wav',  volume: 0.55, durationFrames: 24 },
  { frame: 1325, file: 'chime.wav',        volume: 0.45, durationFrames: 66 },
];
