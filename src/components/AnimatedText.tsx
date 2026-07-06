import React, { CSSProperties } from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';

interface Props {
  text: string;
  delay?: number;
  staggerFrames?: number;
  style?: CSSProperties;
  revealMode?: 'chars' | 'words' | 'slide';
  direction?: 'up' | 'down';
  color?: string;
  springConfig?: { damping: number; stiffness: number };
}

export const AnimatedText: React.FC<Props> = ({
  text,
  delay = 0,
  staggerFrames = 2,
  style = {},
  revealMode = 'chars',
  direction = 'up',
  color,
  springConfig = { damping: 22, stiffness: 160 },
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dy = direction === 'up' ? 50 : -50;

  if (revealMode === 'slide') {
    const p = spring({ frame: Math.max(0, frame - delay), fps, config: springConfig });
    return (
      <div style={{ overflow: 'hidden', display: 'inline-block' }}>
        <span
          style={{
            display: 'inline-block',
            opacity: p,
            transform: `translateY(${(1 - p) * dy}px)`,
            color,
            ...style,
          }}
        >
          {text}
        </span>
      </div>
    );
  }

  const units = revealMode === 'words' ? text.split(' ') : text.split('');
  const sep   = revealMode === 'words' ? ' ' : '';

  return (
    <span style={{ display: 'inline', ...style }}>
      {units.map((unit, i) => {
        const p = spring({
          frame: Math.max(0, frame - delay - i * staggerFrames),
          fps,
          config: springConfig,
        });
        return (
          <React.Fragment key={i}>
            <span
              style={{
                display: 'inline-block',
                opacity: p,
                transform: `translateY(${(1 - p) * dy}px) scale(${0.82 + p * 0.18})`,
                filter: `blur(${(1 - p) * 5}px)`,
                color,
              }}
            >
              {unit === ' ' ? '\u00A0' : unit}
            </span>
            {i < units.length - 1 && sep}
          </React.Fragment>
        );
      })}
    </span>
  );
};
