import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';

export type BgVariant = 'hook' | 'problem' | 'solution' | 'feature' | 'results' | 'cta';

interface Props {
  variant?: BgVariant;
  opacity?: number;
}

export const GradientBackground: React.FC<Props> = ({ variant = 'hook', opacity = 1 }) => {
  const frame = useCurrentFrame();
  const breathe = Math.sin(frame * 0.03) * 0.5 + 0.5;
  const slow    = Math.sin(frame * 0.015) * 0.5 + 0.5;

  const gradients: Record<BgVariant, string> = {
    hook: `
      radial-gradient(ellipse 80% 60% at 50% 110%, rgba(239,68,68,0.07) 0%, transparent 60%),
      radial-gradient(ellipse 100% 70% at 50% -20%, rgba(37,99,235,0.05) 0%, transparent 60%),
      linear-gradient(180deg, #070810 0%, #040508 100%)
    `,
    problem: `
      radial-gradient(ellipse 130% 60% at ${38 + breathe * 24}% 50%, rgba(239,68,68,${0.06 + breathe * 0.05}) 0%, transparent 50%),
      radial-gradient(ellipse 60% 40% at ${65 + slow * 10}% 80%, rgba(245,158,11,0.05) 0%, transparent 50%),
      linear-gradient(180deg, #0A080F 0%, #060408 100%)
    `,
    solution: `
      radial-gradient(ellipse 110% 110% at 50% 50%, rgba(37,99,235,${0.14 + breathe * 0.09}) 0%, transparent 55%),
      radial-gradient(ellipse 60% 60% at 50% 50%, rgba(6,182,212,${0.07 + slow * 0.05}) 0%, transparent 50%),
      linear-gradient(180deg, #060A14 0%, #040508 100%)
    `,
    feature: `
      radial-gradient(ellipse 80% 100% at 50% 100%, rgba(37,99,235,${0.1 + breathe * 0.06}) 0%, transparent 60%),
      radial-gradient(ellipse 50% 50% at 82% 20%, rgba(6,182,212,${0.05 + slow * 0.03}) 0%, transparent 50%),
      radial-gradient(ellipse 40% 40% at 18% 80%, rgba(124,58,237,0.04) 0%, transparent 50%),
      linear-gradient(135deg, #07090F 0%, #040508 100%)
    `,
    results: `
      radial-gradient(ellipse 110% 80% at 50% 50%, rgba(16,185,129,0.06) 0%, transparent 60%),
      radial-gradient(ellipse 90% 110% at 50% 100%, rgba(37,99,235,${0.12 + breathe * 0.07}) 0%, transparent 60%),
      linear-gradient(180deg, #060A12 0%, #040508 100%)
    `,
    cta: `
      radial-gradient(ellipse 110% 110% at 50% 50%, rgba(37,99,235,${0.1 + slow * 0.05}) 0%, transparent 65%),
      radial-gradient(ellipse 60% 60% at 50% 50%, rgba(6,182,212,0.04) 0%, transparent 50%),
      linear-gradient(180deg, #060A12 0%, #040508 100%)
    `,
  };

  return (
    <AbsoluteFill style={{ background: gradients[variant], opacity }} />
  );
};
