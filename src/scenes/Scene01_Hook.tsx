import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { GradientBackground } from '../components/GradientBackground';
import { ParticleField } from '../components/ParticleField';
import { C } from '../constants/colors';
import { FONT } from '../constants/config';

const ClockSVG: React.FC<{ frame: number }> = ({ frame }) => {
  const angle = (frame / 30) * 6; // 6 deg/sec
  const minAngle = angle;
  const hourAngle = angle / 12;
  const r2d = (deg: number) => deg * (Math.PI / 180);
  const handX = (deg: number, len: number) => 50 + len * Math.sin(r2d(deg));
  const handY = (deg: number, len: number) => 50 - len * Math.cos(r2d(deg));

  return (
    <svg width="100%" height="100%" viewBox="0 0 100 100">
      <circle cx="50" cy="50" r="42" stroke={C.red} strokeWidth="0.4" fill="none" opacity="0.12" />
      <circle cx="50" cy="50" r="35" stroke={C.red} strokeWidth="0.2" fill="none" opacity="0.06" />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i * 30) * (Math.PI / 180);
        return (
          <line
            key={i}
            x1={50 + 38 * Math.sin(a)} y1={50 - 38 * Math.cos(a)}
            x2={50 + 42 * Math.sin(a)} y2={50 - 42 * Math.cos(a)}
            stroke={C.red} strokeWidth="0.4" opacity="0.2"
          />
        );
      })}
      {/* minute hand */}
      <line x1="50" y1="50" x2={handX(minAngle, 28)} y2={handY(minAngle, 28)} stroke={C.red} strokeWidth="0.5" strokeLinecap="round" opacity="0.25" />
      {/* hour hand */}
      <line x1="50" y1="50" x2={handX(hourAngle, 18)} y2={handY(hourAngle, 18)} stroke={C.red} strokeWidth="0.8" strokeLinecap="round" opacity="0.2" />
      <circle cx="50" cy="50" r="1.5" fill={C.red} opacity="0.3" />
    </svg>
  );
};

export const Scene01_Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const sceneIn  = interpolate(frame, [0, 18], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const sceneOut = interpolate(frame, [132, 150], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const sceneOp  = Math.min(sceneIn, sceneOut);

  const clockOp  = interpolate(frame, [8, 30], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const line1P = spring({ frame: Math.max(0, frame - 14), fps, config: { damping: 20, stiffness: 110 } });
  const line2P = spring({ frame: Math.max(0, frame - 38), fps, config: { damping: 18, stiffness: 130 } });
  const line3P = spring({ frame: Math.max(0, frame - 58), fps, config: { damping: 20, stiffness: 110 } });

  const redPulse = 0.5 + Math.sin(frame * 0.12) * 0.5;

  return (
    <AbsoluteFill style={{ opacity: sceneOp }}>
      <GradientBackground variant="hook" />
      <ParticleField count={25} color={C.red} opacity={0.35} seed="hook-red" speed={0.6} />
      <ParticleField count={15} color={C.blueLight} opacity={0.2} seed="hook-blue" speed={0.4} />

      {/* Background clock texture */}
      <AbsoluteFill
        style={{
          opacity: clockOp * 0.07,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <div style={{ width: 900, height: 900 }}>
          <ClockSVG frame={frame} />
        </div>
      </AbsoluteFill>

      {/* Red glow pulse at bottom */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 60% 30% at 50% 100%, rgba(239,68,68,${0.06 * redPulse}) 0%, transparent 70%)`,
          pointerEvents: 'none',
        }}
      />

      {/* Main text content */}
      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 0,
          padding: '0 120px',
        }}
      >
        {/* Line 1 */}
        <div style={{ overflow: 'hidden', marginBottom: 8 }}>
          <div
            style={{
              fontFamily: FONT,
              fontSize: 52,
              fontWeight: 400,
              color: C.textSecondary,
              letterSpacing: '-0.02em',
              transform: `translateY(${(1 - line1P) * 60}px)`,
              opacity: line1P,
            }}
          >
            Your business is
          </div>
        </div>

        {/* Line 2 — "losing time" with red accent */}
        <div style={{ overflow: 'hidden', marginBottom: 8 }}>
          <div
            style={{
              fontFamily: FONT,
              fontSize: 110,
              fontWeight: 800,
              color: C.red,
              letterSpacing: '-0.05em',
              lineHeight: 0.95,
              transform: `translateY(${(1 - line2P) * 80}px)`,
              opacity: line2P,
              textShadow: `0 0 60px ${C.redGlow}, 0 0 120px rgba(239,68,68,0.2)`,
            }}
          >
            losing time
          </div>
        </div>

        {/* Line 3 */}
        <div style={{ overflow: 'hidden' }}>
          <div
            style={{
              fontFamily: FONT,
              fontSize: 90,
              fontWeight: 700,
              color: C.textPrimary,
              letterSpacing: '-0.04em',
              lineHeight: 1,
              transform: `translateY(${(1 - line3P) * 70}px)`,
              opacity: line3P,
            }}
          >
            every day.
          </div>
        </div>

        {/* Underline accent */}
        <div
          style={{
            marginTop: 32,
            height: 3,
            width: `${line3P * 280}px`,
            background: `linear-gradient(90deg, ${C.red}, ${C.orange})`,
            borderRadius: 2,
            opacity: line3P,
            boxShadow: `0 0 20px ${C.redGlow}`,
          }}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
