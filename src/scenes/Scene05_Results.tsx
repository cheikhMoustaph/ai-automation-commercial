import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { GradientBackground } from '../components/GradientBackground';
import { ParticleField } from '../components/ParticleField';
import { MetricCounter } from '../components/MetricCounter';
import { GlassCard } from '../components/GlassCard';
import { C } from '../constants/colors';
import { FONT } from '../constants/config';

interface ResultLineProps {
  text: string;
  highlight?: string;
  delay: number;
  fontSize?: number;
  color?: string;
}

const ResultLine: React.FC<ResultLineProps> = ({ text, highlight, delay, fontSize = 80, color = C.textPrimary }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: Math.max(0, frame - delay), fps, config: { damping: 20, stiffness: 110 } });

  const parts = highlight ? text.split(highlight) : [text];

  return (
    <div style={{ overflow: 'hidden', marginBottom: 4 }}>
      <div
        style={{
          fontFamily: FONT,
          fontSize,
          fontWeight: 800,
          letterSpacing: '-0.04em',
          lineHeight: 1.05,
          transform: `translateY(${(1 - p) * 80}px)`,
          opacity: p,
          color,
        }}
      >
        {parts[0]}
        {highlight && (
          <span style={{ color: C.teal, textShadow: `0 0 40px ${C.tealGlow}` }}>
            {highlight}
          </span>
        )}
        {parts[1]}
      </div>
    </div>
  );
};

export const Scene05_Results: React.FC = () => {
  const frame = useCurrentFrame();

  const sceneIn  = interpolate(frame, [0, 18], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const sceneOut = interpolate(frame, [104, 120], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const sceneOp  = Math.min(sceneIn, sceneOut);

  const metricsP = interpolate(frame, [60, 80], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const greenPulse = Math.sin(frame * 0.1) * 0.5 + 0.5;

  return (
    <AbsoluteFill style={{ opacity: sceneOp }}>
      <GradientBackground variant="results" />
      <ParticleField count={35} color={C.teal} opacity={0.4} seed="res-teal" speed={0.6} />
      <ParticleField count={20} color={C.green} opacity={0.25} seed="res-green" speed={0.3} />

      {/* Center glow */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 70% 70% at 50% 50%, rgba(16,185,129,${0.04 + greenPulse * 0.03}) 0%, transparent 70%)`,
          pointerEvents: 'none',
        }}
      />

      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '0 120px',
          gap: 0,
        }}
      >
        {/* Main result statements */}
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <ResultLine text="Automate your " highlight="business." delay={12} fontSize={82} />
          <ResultLine text="Save " highlight="time." delay={32} fontSize={82} color={C.textSecondary} />
          <ResultLine text="Increase " highlight="profits." delay={52} fontSize={82} />
        </div>

        {/* Divider */}
        <div
          style={{
            height: 1,
            width: `${metricsP * 700}px`,
            background: `linear-gradient(90deg, transparent, ${C.border}, transparent)`,
            marginBottom: 40,
          }}
        />

        {/* Metric counters */}
        <div
          style={{
            display: 'flex',
            gap: 40,
            opacity: metricsP,
            transform: `translateY(${(1 - metricsP) * 30}px)`,
          }}
        >
          <GlassCard style={{ padding: '28px 40px' }} glow glowColor={C.teal}>
            <MetricCounter value={80} suffix="%" label="Time Saved" delay={70} color={C.teal} fontSize={60} />
          </GlassCard>
          <GlassCard style={{ padding: '28px 40px' }} glow glowColor={C.blueLight}>
            <MetricCounter value={3} suffix="x" label="Productivity Growth" delay={80} color={C.blueLight} fontSize={60} />
          </GlassCard>
          <GlassCard style={{ padding: '28px 40px' }} glow glowColor={C.green}>
            <MetricCounter value={100} suffix="%" label="Accuracy Rate" delay={90} color={C.green} fontSize={60} />
          </GlassCard>
          <GlassCard style={{ padding: '28px 40px' }} glow glowColor={C.yellow}>
            <MetricCounter value={47} suffix="%" label="Revenue Increase" delay={100} color={C.yellow} fontSize={60} />
          </GlassCard>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
