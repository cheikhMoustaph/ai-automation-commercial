import { spring, useCurrentFrame, useVideoConfig } from 'remotion';

export interface StaggerItem {
  opacity: number;
  y: number;
  x: number;
  scale: number;
}

export const useStagger = (
  count: number,
  delay = 0,
  staggerFrames = 8,
  direction: 'up' | 'down' | 'left' | 'right' = 'up',
  config = { damping: 18, stiffness: 120 },
): StaggerItem[] => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dist = 60;

  return Array.from({ length: count }, (_, i) => {
    const f = Math.max(0, frame - delay - i * staggerFrames);
    const p = spring({ frame: f, fps, config });
    const dx = direction === 'right' ? dist : direction === 'left' ? -dist : 0;
    const dy = direction === 'down' ? -dist : direction === 'up' ? dist : 0;
    return { opacity: p, y: (1 - p) * dy, x: (1 - p) * dx, scale: 0.7 + p * 0.3 };
  });
};
