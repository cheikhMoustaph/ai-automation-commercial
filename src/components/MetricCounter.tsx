import React, { CSSProperties } from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { C } from '../constants/colors';
import { FONT } from '../constants/config';

interface Props {
  value: number;
  suffix?: string;
  prefix?: string;
  label?: string;
  delay?: number;
  color?: string;
  style?: CSSProperties;
  fontSize?: number;
}

export const MetricCounter: React.FC<Props> = ({
  value,
  suffix = '',
  prefix = '',
  label,
  delay = 0,
  color = C.teal,
  style = {},
  fontSize = 72,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterP = spring({ frame: Math.max(0, frame - delay), fps, config: { damping: 20, stiffness: 100 } });
  const countP = interpolate(frame - delay, [0, 45], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const current = Math.round(countP * value);

  return (
    <div
      style={{
        opacity: enterP,
        transform: `translateY(${(1 - enterP) * 40}px)`,
        textAlign: 'center',
        ...style,
      }}
    >
      <div
        style={{
          fontSize,
          fontWeight: 800,
          color,
          lineHeight: 1,
          letterSpacing: '-0.04em',
          fontFamily: FONT,
          textShadow: `0 0 40px ${color}70`,
        }}
      >
        {prefix}{current}{suffix}
      </div>
      {label && (
        <div
          style={{
            fontSize: 15,
            color: C.textSecondary,
            marginTop: 10,
            fontWeight: 500,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            fontFamily: FONT,
          }}
        >
          {label}
        </div>
      )}
    </div>
  );
};
