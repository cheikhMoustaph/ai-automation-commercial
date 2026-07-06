import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SPRING } from '../constants/config';

type SpringPreset = keyof typeof SPRING;

interface Options {
  delay?: number;
  preset?: SpringPreset;
  config?: { damping?: number; stiffness?: number; mass?: number };
  from?: number;
  to?: number;
}

export const useSpringValue = ({
  delay = 0,
  preset = 'NORMAL',
  config,
  from = 0,
  to = 1,
}: Options = {}): number => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cfg = config ?? SPRING[preset];
  const progress = spring({ frame: Math.max(0, frame - delay), fps, config: cfg });
  return from + progress * (to - from);
};
