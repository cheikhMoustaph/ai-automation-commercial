import React, { CSSProperties } from 'react';
import { C } from '../constants/colors';

interface Props {
  children: React.ReactNode;
  style?: CSSProperties;
  glowColor?: string;
  intensity?: 'low' | 'medium' | 'high';
  glow?: boolean;
}

export const GlassCard: React.FC<Props> = ({
  children,
  style = {},
  glowColor = C.blue,
  intensity = 'medium',
  glow = false,
}) => {
  const bg  = { low: C.glass, medium: C.glassMid, high: C.glassHi }[intensity];
  const blur = { low: 12, medium: 20, high: 32 }[intensity];

  return (
    <div
      style={{
        background: bg,
        backdropFilter: `blur(${blur}px)`,
        WebkitBackdropFilter: `blur(${blur}px)`,
        border: `1px solid ${glow ? glowColor + '30' : C.border}`,
        borderRadius: 20,
        boxShadow: glow
          ? `0 0 40px ${glowColor}25, 0 8px 40px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.08)`
          : `0 8px 40px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.06)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};
