import React from 'react';
import { Audio, Sequence, staticFile, useCurrentFrame, interpolate } from 'remotion';
import {
  VOICEOVER_SRC,
  VOICEOVER_ENVELOPE,
  BG_MUSIC_SRC,
  BG_MUSIC_ENVELOPE,
  SFX_EVENTS,
} from '../audio/config';

/** Evaluates a multi-stop volume envelope at a given global frame */
function evalEnvelope(frame: number, envelope: [number, number][]): number {
  if (frame <= envelope[0][0]) return envelope[0][1];
  if (frame >= envelope[envelope.length - 1][0]) return envelope[envelope.length - 1][1];
  for (let i = 0; i < envelope.length - 1; i++) {
    const [f0, v0] = envelope[i];
    const [f1, v1] = envelope[i + 1];
    if (frame >= f0 && frame <= f1) {
      return interpolate(frame, [f0, f1], [v0, v1]);
    }
  }
  return 0;
}

export const AudioLayer: React.FC = () => {
  const frame = useCurrentFrame();

  const voiceVol = evalEnvelope(frame, VOICEOVER_ENVELOPE);
  const bgVol    = evalEnvelope(frame, BG_MUSIC_ENVELOPE);

  return (
    <>
      {/* ── Background music ───────────────────────────────────────────── */}
      <Audio
        src={BG_MUSIC_SRC}
        volume={bgVol}
        loop
      />

      {/* ── Voiceover narration ────────────────────────────────────────── */}
      <Audio
        src={VOICEOVER_SRC}
        volume={voiceVol}
      />

      {/* ── Frame-accurate sound effects ───────────────────────────────── */}
      {SFX_EVENTS.map((sfx, i) => (
        <Sequence
          key={`sfx-${i}`}
          from={sfx.frame}
          durationInFrames={sfx.durationFrames}
        >
          <Audio
            src={staticFile(`audio/sfx/${sfx.file}`)}
            volume={sfx.volume}
          />
        </Sequence>
      ))}
    </>
  );
};
