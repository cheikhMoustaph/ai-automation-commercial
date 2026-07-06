import { spring, useCurrentFrame, useVideoConfig } from 'remotion';

export interface CharReveal {
  opacity: number;
  y: number;
  blur: number;
  scale: number;
}

export const useTextReveal = (
  text: string,
  delay = 0,
  staggerFrames = 2,
  direction: 'up' | 'down' = 'up',
): CharReveal[] => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dy = direction === 'up' ? 40 : -40;

  return text.split('').map((_, i) => {
    const f = Math.max(0, frame - delay - i * staggerFrames);
    const p = spring({ frame: f, fps, config: { damping: 22, stiffness: 160 } });
    return {
      opacity: p,
      y: (1 - p) * dy,
      blur: (1 - p) * 6,
      scale: 0.85 + p * 0.15,
    };
  });
};
