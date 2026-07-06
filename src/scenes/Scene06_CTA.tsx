import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { GradientBackground } from '../components/GradientBackground';
import { NetworkLines } from '../components/NetworkLines';
import { GlassCard } from '../components/GlassCard';
import { C } from '../constants/colors';
import { FONT } from '../constants/config';

const AILogo: React.FC<{ size: number; progress: number; frame: number }> = ({ size, progress, frame }) => {
  const rot = frame * 0.8;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ opacity: progress }}>
      <defs>
        <radialGradient id="logoGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={C.tealBright} stopOpacity="1" />
          <stop offset="100%" stopColor={C.blue} stopOpacity="1" />
        </radialGradient>
        <filter id="logoGlow">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      {/* Outer rotating ring */}
      <circle
        cx="50" cy="50" r="44"
        stroke={C.blueLight} strokeWidth="0.8"
        fill="none" opacity={0.4 * progress}
        strokeDasharray="8 4"
        style={{ transformOrigin: '50px 50px', transform: `rotate(${rot}deg)` }}
      />
      {/* Middle ring */}
      <circle
        cx="50" cy="50" r="34"
        stroke={C.teal} strokeWidth="0.6"
        fill="none" opacity={0.3 * progress}
        strokeDasharray="5 8"
        style={{ transformOrigin: '50px 50px', transform: `rotate(${-rot * 0.7}deg)` }}
      />
      {/* Hex shape */}
      <polygon
        points="50,12 78,28 78,62 50,78 22,62 22,28"
        fill="url(#logoGrad)" fillOpacity={0.15 * progress}
        stroke={C.teal} strokeWidth="1"
        style={{ transformOrigin: '50px 50px', transform: `rotate(${rot * 0.2}deg)` }}
        filter="url(#logoGlow)"
      />
      {/* Core AI */}
      <circle cx="50" cy="50" r="18" fill="url(#logoGrad)" opacity={0.9 * progress} filter="url(#logoGlow)" />
      {/* Nodes */}
      {Array.from({ length: 6 }, (_, i) => {
        const a = (i * 60 + rot * 0.3) * (Math.PI / 180);
        return (
          <g key={i}>
            <line x1="50" y1="50" x2={50 + 32 * Math.cos(a)} y2={50 + 32 * Math.sin(a)} stroke={C.teal} strokeWidth="0.5" opacity={0.3 * progress} />
            <circle cx={50 + 32 * Math.cos(a)} cy={50 + 32 * Math.sin(a)} r="2.5" fill={C.tealLight} opacity={0.6 * progress} />
          </g>
        );
      })}
      <text x="50" y="55" textAnchor="middle" fill="white" fontSize="14" fontWeight="800" fontFamily={FONT} opacity={progress}>AI</text>
    </svg>
  );
};

export const Scene06_CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const sceneIn = interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const logoP  = spring({ frame: Math.max(0, frame - 5),  fps, config: { damping: 20, stiffness: 90 } });
  const line1P = spring({ frame: Math.max(0, frame - 20), fps, config: { damping: 20, stiffness: 110 } });
  const line2P = spring({ frame: Math.max(0, frame - 34), fps, config: { damping: 20, stiffness: 110 } });
  const btnP   = spring({ frame: Math.max(0, frame - 48), fps, config: { damping: 18, stiffness: 100 } });
  const urlP   = spring({ frame: Math.max(0, frame - 60), fps, config: { damping: 22, stiffness: 90 } });

  const pulseBright = 0.5 + Math.sin(frame * 0.12) * 0.5;

  return (
    <AbsoluteFill style={{ opacity: sceneIn }}>
      <GradientBackground variant="cta" />
      <NetworkLines nodeCount={12} color={C.blue} seed="cta" animateIn={false} opacity={0.4} />

      {/* Center radial glow */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 60% 60% at 50% 45%, rgba(37,99,235,${0.12 + pulseBright * 0.06}) 0%, transparent 65%)`,
          pointerEvents: 'none',
        }}
      />

      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 0,
        }}
      >
        {/* Logo */}
        <div style={{ marginBottom: 28 }}>
          <AILogo size={90} progress={logoP} frame={frame} />
        </div>

        {/* Headline */}
        <div style={{ overflow: 'hidden', marginBottom: 4 }}>
          <div
            style={{
              fontFamily: FONT,
              fontSize: 62,
              fontWeight: 800,
              color: C.textPrimary,
              letterSpacing: '-0.04em',
              textAlign: 'center',
              transform: `translateY(${(1 - line1P) * 70}px)`,
              opacity: line1P,
            }}
          >
            Book your free consultation
          </div>
        </div>
        <div style={{ overflow: 'hidden', marginBottom: 42 }}>
          <div
            style={{
              fontFamily: FONT,
              fontSize: 62,
              fontWeight: 800,
              color: C.teal,
              letterSpacing: '-0.04em',
              textAlign: 'center',
              transform: `translateY(${(1 - line2P) * 70}px)`,
              opacity: line2P,
              textShadow: `0 0 50px ${C.tealGlow}`,
            }}
          >
            today.
          </div>
        </div>

        {/* CTA Button */}
        <div
          style={{
            opacity: btnP,
            transform: `scale(${0.8 + btnP * 0.2}) translateY(${(1 - btnP) * 30}px)`,
            marginBottom: 28,
          }}
        >
          <GlassCard
            style={{
              padding: '18px 52px',
              background: `linear-gradient(135deg, ${C.blue}, ${C.teal})`,
              border: 'none',
              borderRadius: 50,
            }}
            glow
            glowColor={C.teal}
          >
            <span
              style={{
                fontFamily: FONT,
                fontSize: 22,
                fontWeight: 700,
                color: 'white',
                letterSpacing: '0.01em',
              }}
            >
              Get Started — It's Free
            </span>
          </GlassCard>
        </div>

        {/* URL */}
        <div
          style={{
            opacity: urlP,
            transform: `translateY(${(1 - urlP) * 20}px)`,
          }}
        >
          <span
            style={{
              fontFamily: FONT,
              fontSize: 20,
              color: C.textSecondary,
              letterSpacing: '0.02em',
            }}
          >
            youraiagency.com
          </span>
        </div>

        {/* Bottom accent */}
        <div
          style={{
            position: 'absolute',
            bottom: 50,
            display: 'flex',
            gap: 8,
            alignItems: 'center',
            opacity: urlP,
          }}
        >
          {[C.blue, C.teal, C.purple].map((color, i) => (
            <div
              key={i}
              style={{
                width: i === 1 ? 28 : 8,
                height: 8,
                borderRadius: 4,
                background: color,
                boxShadow: `0 0 10px ${color}`,
              }}
            />
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
