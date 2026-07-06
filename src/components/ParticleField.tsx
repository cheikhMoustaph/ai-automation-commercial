import React from 'react';
import { AbsoluteFill, useCurrentFrame, random } from 'remotion';

interface Props {
  count?: number;
  color?: string;
  opacity?: number;
  seed?: string;
  speed?: number;
}

export const ParticleField: React.FC<Props> = ({
  count = 40,
  color = '#3B82F6',
  opacity = 0.7,
  seed = 'p',
  speed = 1,
}) => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ opacity }}>
      <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <filter id={`glow-p-${seed}`}>
            <feGaussianBlur stdDeviation="0.4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {Array.from({ length: count }, (_, i) => {
          const baseX    = random(`${seed}-x-${i}`) * 100;
          const baseY    = random(`${seed}-y-${i}`) * 100;
          const size     = random(`${seed}-s-${i}`) * 0.7 + 0.2;
          const spd      = (random(`${seed}-sp-${i}`) * 0.4 + 0.1) * speed;
          const baseOp   = random(`${seed}-o-${i}`) * 0.5 + 0.15;
          const phase    = random(`${seed}-ph-${i}`) * Math.PI * 2;

          const t = frame * spd + phase;
          const x = baseX + Math.sin(t * 0.7 + phase) * 3;
          const rawY = baseY - (frame * spd * 8) % 120 + Math.cos(t * 0.5) * 2;
          const y = ((rawY % 110) + 110) % 110 - 5;
          const pulseOp = baseOp * (0.4 + Math.sin(t + phase) * 0.6);

          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={size}
              fill={color}
              opacity={Math.max(0, pulseOp)}
              filter={`url(#glow-p-${seed})`}
            />
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
