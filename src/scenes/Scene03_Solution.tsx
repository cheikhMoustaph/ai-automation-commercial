import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { GradientBackground } from '../components/GradientBackground';
import { NetworkLines } from '../components/NetworkLines';
import { ParticleField } from '../components/ParticleField';
import { C } from '../constants/colors';
import { FONT } from '../constants/config';

const AIBurst: React.FC<{ progress: number }> = ({ progress }) => {
  const rings = [1, 1.8, 2.8, 4];
  return (
    <svg width="900" height="900" viewBox="0 0 900 900" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}>
      <defs>
        <radialGradient id="burstGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={C.blueLight} stopOpacity={0.6 * progress} />
          <stop offset="40%" stopColor={C.blue} stopOpacity={0.15 * progress} />
          <stop offset="100%" stopColor={C.blue} stopOpacity={0} />
        </radialGradient>
        <radialGradient id="coreGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={C.tealBright} stopOpacity={0.9 * progress} />
          <stop offset="60%" stopColor={C.teal} stopOpacity={0.4 * progress} />
          <stop offset="100%" stopColor={C.blue} stopOpacity={0} />
        </radialGradient>
      </defs>
      <circle cx="450" cy="450" r={450 * progress} fill="url(#burstGrad)" />
      {rings.map((r, i) => (
        <circle
          key={i}
          cx="450"
          cy="450"
          r={r * 60 * progress}
          fill="none"
          stroke={C.blueLight}
          strokeWidth={2 - i * 0.3}
          opacity={(0.4 - i * 0.08) * progress}
        />
      ))}
      <circle cx="450" cy="450" r={80 * progress} fill="url(#coreGrad)" />
      {/* AI hex pattern */}
      {Array.from({ length: 6 }, (_, i) => {
        const angle = (i * 60 - 90) * (Math.PI / 180);
        const r2 = 120 * progress;
        return (
          <line
            key={i}
            x1="450" y1="450"
            x2={450 + r2 * Math.cos(angle)}
            y2={450 + r2 * Math.sin(angle)}
            stroke={C.tealLight}
            strokeWidth="1.5"
            opacity={0.5 * progress}
          />
        );
      })}
    </svg>
  );
};

export const Scene03_Solution: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const sceneIn  = interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const sceneOut = interpolate(frame, [132, 150], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const sceneOp  = Math.min(sceneIn, sceneOut);

  const burstP = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 25, stiffness: 60 } });

  const introP = spring({ frame: Math.max(0, frame - 28), fps, config: { damping: 22, stiffness: 100 } });

  // "AI Automation" - word by word reveal
  const words = ['AI', 'Automation'];
  const wordDelays = [48, 60];

  const taglineP = spring({ frame: Math.max(0, frame - 100), fps, config: { damping: 22, stiffness: 90 } });

  const bluePulse = Math.sin(frame * 0.1) * 0.5 + 0.5;

  return (
    <AbsoluteFill style={{ opacity: sceneOp }}>
      <GradientBackground variant="solution" />
      <NetworkLines nodeCount={18} color={C.blue} seed="sol" animateIn opacity={0.7} />
      <ParticleField count={30} color={C.teal} opacity={0.5} seed="sol-teal" speed={0.7} />
      <ParticleField count={20} color={C.blueLight} opacity={0.35} seed="sol-blue" speed={0.4} />

      {/* AI Burst visual */}
      <AbsoluteFill style={{ opacity: burstP }}>
        <AIBurst progress={burstP} />
      </AbsoluteFill>

      {/* Glow pulse overlay */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 50% 50% at 50% 50%, rgba(37,99,235,${0.08 + bluePulse * 0.04}) 0%, transparent 60%)`,
          pointerEvents: 'none',
        }}
      />

      {/* Main content */}
      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 0,
        }}
      >
        {/* "INTRODUCING" label */}
        <div
          style={{
            fontFamily: FONT,
            fontSize: 18,
            fontWeight: 600,
            color: C.teal,
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
            marginBottom: 28,
            opacity: introP,
            transform: `translateY(${(1 - introP) * 30}px)`,
          }}
        >
          Introducing
        </div>

        {/* Main title: "AI Automation" */}
        <div
          style={{
            display: 'flex',
            gap: 32,
            alignItems: 'baseline',
          }}
        >
          {words.map((word, wi) => {
            const wP = spring({ frame: Math.max(0, frame - wordDelays[wi]), fps, config: { damping: 18, stiffness: 120 } });
            return (
              <div key={wi} style={{ overflow: 'hidden' }}>
                <div
                  style={{
                    fontFamily: FONT,
                    fontSize: 130,
                    fontWeight: 900,
                    letterSpacing: '-0.05em',
                    lineHeight: 0.9,
                    transform: `translateY(${(1 - wP) * 100}px)`,
                    opacity: wP,
                    color: wi === 0 ? C.textPrimary : C.blueLight,
                    textShadow: wi === 0
                      ? 'none'
                      : `0 0 60px ${C.blueGlow}, 0 0 120px rgba(59,130,246,0.2)`,
                  }}
                >
                  {word}
                </div>
              </div>
            );
          })}
        </div>

        {/* Tagline */}
        <div
          style={{
            marginTop: 40,
            fontFamily: FONT,
            fontSize: 28,
            fontWeight: 400,
            color: C.textSecondary,
            letterSpacing: '0.05em',
            opacity: taglineP,
            transform: `translateY(${(1 - taglineP) * 30}px)`,
          }}
        >
          Intelligent.{'  '}
          <span style={{ color: C.tealLight }}>Seamless.</span>
          {'  '}Powerful.
        </div>

        {/* Accent line */}
        <div
          style={{
            marginTop: 36,
            height: 2,
            width: `${taglineP * 320}px`,
            background: `linear-gradient(90deg, transparent, ${C.teal}, ${C.blueLight}, transparent)`,
            opacity: taglineP,
          }}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
