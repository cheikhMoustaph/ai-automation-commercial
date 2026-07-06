import { interpolate } from 'remotion';
import { easeInOutCubic, easeOutCubic, easeOutExpo, easeInOutQuart } from './easings';

/** Clamps a frame value to [0,1] within a window */
export const frameProgress = (
  frame: number,
  startFrame: number,
  endFrame: number,
): number =>
  interpolate(frame, [startFrame, endFrame], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

/** Smooth in-out progress */
export const smoothProgress = (frame: number, start: number, end: number): number =>
  easeInOutCubic(frameProgress(frame, start, end));

/** Ease-out (decelerate) progress */
export const easeOutProgress = (frame: number, start: number, end: number): number =>
  easeOutCubic(frameProgress(frame, start, end));

/** Expo ease-out */
export const expoOutProgress = (frame: number, start: number, end: number): number =>
  easeOutExpo(frameProgress(frame, start, end));

/** Quart ease-in-out */
export const quartProgress = (frame: number, start: number, end: number): number =>
  easeInOutQuart(frameProgress(frame, start, end));

/** Fade value that fades in at start and out at end */
export const fadeBlink = (
  frame: number,
  start: number,
  end: number,
  fadeFrames = 12,
): number => {
  const fadeIn  = frameProgress(frame, start, start + fadeFrames);
  const fadeOut = 1 - frameProgress(frame, end - fadeFrames, end);
  return Math.min(fadeIn, fadeOut);
};

/** Oscillates between 0 and 1 with a sine wave */
export const oscillate = (frame: number, period: number, phase = 0): number =>
  Math.sin((frame / period) * 2 * Math.PI + phase) * 0.5 + 0.5;
