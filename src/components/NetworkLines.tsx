import React, { useMemo } from 'react';
import { AbsoluteFill, useCurrentFrame, random, interpolate } from 'remotion';

interface Props {
  nodeCount?: number;
  opacity?: number;
  color?: string;
  seed?: string;
  animateIn?: boolean;
}

export const NetworkLines: React.FC<Props> = ({
  nodeCount = 14,
  opacity = 1,
  color = '#2563EB',
  seed = 'net',
  animateIn = true,
}) => {
  const frame = useCurrentFrame();

  const nodes = useMemo(() =>
    Array.from({ length: nodeCount }, (_, i) => ({
      x:     10 + random(`${seed}-nx-${i}`) * 80,
      y:     10 + random(`${seed}-ny-${i}`) * 80,
      size:  random(`${seed}-ns-${i}`) * 2.5 + 1.5,
      delay: i * 4,
    })),
  [nodeCount, seed]);

  const connections = useMemo(() => {
    const result: { from: number; to: number; delay: number }[] = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        if (Math.sqrt(dx * dx + dy * dy) < 28) {
          result.push({ from: i, to: j, delay: (i + j) * 3 });
        }
      }
    }
    return result;
  }, [nodes]);

  return (
    <AbsoluteFill style={{ opacity }}>
      <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <filter id={`glow-n-${seed}`}>
            <feGaussianBlur stdDeviation="0.4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {connections.map((c, i) => {
          const lineP = animateIn
            ? interpolate(frame, [c.delay, c.delay + 22], [0, 1], {
                extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
              })
            : 1;
          const n1 = nodes[c.from];
          const n2 = nodes[c.to];
          const pulseOp = 0.15 + Math.sin(frame * 0.05 + i * 0.7) * 0.08;
          return (
            <line
              key={`c-${i}`}
              x1={n1.x}
              y1={n1.y}
              x2={n1.x + (n2.x - n1.x) * lineP}
              y2={n1.y + (n2.y - n1.y) * lineP}
              stroke={color}
              strokeWidth="0.12"
              opacity={pulseOp * lineP}
            />
          );
        })}

        {nodes.map((node, i) => {
          const nodeP = animateIn
            ? interpolate(frame, [node.delay, node.delay + 15], [0, 1], {
                extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
              })
            : 1;
          const pulse = node.size * (1 + Math.sin(frame * 0.08 + i) * 0.18);
          return (
            <g key={`n-${i}`}>
              <circle cx={node.x} cy={node.y} r={pulse * 0.55 * nodeP} fill="none" stroke={color} strokeWidth="0.08" opacity={0.25 * nodeP} />
              <circle cx={node.x} cy={node.y} r={node.size * 0.14 * nodeP} fill={color} opacity={0.8 * nodeP} filter={`url(#glow-n-${seed})`} />
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
