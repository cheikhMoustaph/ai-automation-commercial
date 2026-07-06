export const FPS = 30;
export const VIDEO_WIDTH = 1920;
export const VIDEO_HEIGHT = 1080;
export const TOTAL_FRAMES = 45 * FPS; // 1350

export const SCENES = {
  HOOK:     { from: 0,    duration: 5  * FPS }, // 0–150
  PROBLEM:  { from: 150,  duration: 10 * FPS }, // 150–450
  SOLUTION: { from: 450,  duration: 5  * FPS }, // 450–600
  FEATURES: { from: 600,  duration: 18 * FPS }, // 600–1140
  RESULTS:  { from: 1140, duration: 4  * FPS }, // 1140–1260
  CTA:      { from: 1260, duration: 3  * FPS }, // 1260–1350
} as const;

export const SPRING = {
  GENTLE: { damping: 20, stiffness: 80,  mass: 1 },
  NORMAL: { damping: 18, stiffness: 120, mass: 1 },
  SNAPPY: { damping: 22, stiffness: 200, mass: 1 },
  BOUNCY: { damping: 8,  stiffness: 150, mass: 1 },
  SLOW:   { damping: 30, stiffness: 50,  mass: 1.5 },
} as const;

export const FONT = '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", Roboto, sans-serif';
