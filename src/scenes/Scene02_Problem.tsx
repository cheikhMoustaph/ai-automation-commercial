import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { GradientBackground } from '../components/GradientBackground';
import { GlassCard } from '../components/GlassCard';
import { C } from '../constants/colors';
import { FONT } from '../constants/config';

interface TaskIconProps {
  type: 'email' | 'calendar' | 'spreadsheet' | 'form' | 'chat' | 'clock' | 'report' | 'invoice';
  size?: number;
  color?: string;
}

const TaskIcon: React.FC<TaskIconProps> = ({ type, size = 36, color = C.textSecondary }) => {
  const icons: Record<string, React.ReactNode> = {
    email: (
      <svg width={size} height={size} viewBox="0 0 36 36" fill="none">
        <rect x="3" y="8" width="30" height="20" rx="3" stroke={color} strokeWidth="1.5" fill={color} fillOpacity="0.1" />
        <path d="M3 11L18 21L33 11" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    calendar: (
      <svg width={size} height={size} viewBox="0 0 36 36" fill="none">
        <rect x="3" y="7" width="30" height="25" rx="3" stroke={color} strokeWidth="1.5" fill={color} fillOpacity="0.1" />
        <line x1="3" y1="15" x2="33" y2="15" stroke={color} strokeWidth="1.2" />
        <line x1="12" y1="4" x2="12" y2="10" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
        <line x1="24" y1="4" x2="24" y2="10" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
        <rect x="9" y="19" width="6" height="5" rx="1" fill={color} opacity="0.6" />
        <rect x="21" y="19" width="6" height="5" rx="1" fill={color} opacity="0.3" />
      </svg>
    ),
    spreadsheet: (
      <svg width={size} height={size} viewBox="0 0 36 36" fill="none">
        <rect x="3" y="4" width="30" height="28" rx="3" stroke={color} strokeWidth="1.5" fill={color} fillOpacity="0.1" />
        <line x1="3" y1="12" x2="33" y2="12" stroke={color} strokeWidth="1" opacity="0.5" />
        <line x1="3" y1="20" x2="33" y2="20" stroke={color} strokeWidth="1" opacity="0.5" />
        <line x1="3" y1="28" x2="33" y2="28" stroke={color} strokeWidth="1" opacity="0.5" />
        <line x1="13" y1="4" x2="13" y2="32" stroke={color} strokeWidth="1" opacity="0.5" />
        <line x1="23" y1="4" x2="23" y2="32" stroke={color} strokeWidth="1" opacity="0.5" />
      </svg>
    ),
    form: (
      <svg width={size} height={size} viewBox="0 0 36 36" fill="none">
        <rect x="5" y="3" width="26" height="30" rx="3" stroke={color} strokeWidth="1.5" fill={color} fillOpacity="0.1" />
        <line x1="10" y1="11" x2="26" y2="11" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
        <line x1="10" y1="17" x2="22" y2="17" stroke={color} strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
        <line x1="10" y1="23" x2="24" y2="23" stroke={color} strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
      </svg>
    ),
    chat: (
      <svg width={size} height={size} viewBox="0 0 36 36" fill="none">
        <path d="M4 6C4 4.9 4.9 4 6 4H30C31.1 4 32 4.9 32 6V22C32 23.1 31.1 24 30 24H20L12 32V24H6C4.9 24 4 23.1 4 22V6Z" stroke={color} strokeWidth="1.5" fill={color} fillOpacity="0.1" />
        <line x1="10" y1="12" x2="26" y2="12" stroke={color} strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
        <line x1="10" y1="17" x2="20" y2="17" stroke={color} strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
      </svg>
    ),
    clock: (
      <svg width={size} height={size} viewBox="0 0 36 36" fill="none">
        <circle cx="18" cy="18" r="14" stroke={color} strokeWidth="1.5" fill={color} fillOpacity="0.1" />
        <line x1="18" y1="18" x2="18" y2="9" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
        <line x1="18" y1="18" x2="24" y2="21" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="18" cy="18" r="1.5" fill={color} />
      </svg>
    ),
    report: (
      <svg width={size} height={size} viewBox="0 0 36 36" fill="none">
        <rect x="4" y="3" width="28" height="30" rx="3" stroke={color} strokeWidth="1.5" fill={color} fillOpacity="0.1" />
        <line x1="9" y1="12" x2="27" y2="12" stroke={color} strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
        <line x1="9" y1="18" x2="23" y2="18" stroke={color} strokeWidth="1.2" strokeLinecap="round" opacity="0.4" />
        <rect x="9" y="22" width="4" height="8" rx="1" fill={color} opacity="0.5" />
        <rect x="16" y="18" width="4" height="12" rx="1" fill={color} opacity="0.7" />
        <rect x="23" y="14" width="4" height="16" rx="1" fill={color} opacity="0.9" />
      </svg>
    ),
    invoice: (
      <svg width={size} height={size} viewBox="0 0 36 36" fill="none">
        <rect x="5" y="3" width="26" height="30" rx="3" stroke={color} strokeWidth="1.5" fill={color} fillOpacity="0.1" />
        <line x1="10" y1="11" x2="26" y2="11" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
        <line x1="10" y1="17" x2="21" y2="17" stroke={color} strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
        <line x1="10" y1="22" x2="23" y2="22" stroke={color} strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
        <text x="18" y="30" textAnchor="middle" fill={color} fontSize="7" fontWeight="bold" fontFamily="sans-serif">$</text>
      </svg>
    ),
  };
  return <>{icons[type]}</>;
};

const TASK_ITEMS: Array<{
  type: TaskIconProps['type'];
  label: string;
  x: number;
  y: number;
  delay: number;
  jitterAmp: number;
  jitterFreq: number;
}> = [
  { type: 'email',       label: 'Reply to 47 emails',         x: 18,  y: 18,  delay: 5,  jitterAmp: 3, jitterFreq: 0.25 },
  { type: 'calendar',    label: 'Schedule 12 meetings',        x: 38,  y: 12,  delay: 12, jitterAmp: 2, jitterFreq: 0.18 },
  { type: 'spreadsheet', label: 'Update 5 spreadsheets',       x: 62,  y: 20,  delay: 8,  jitterAmp: 4, jitterFreq: 0.22 },
  { type: 'form',        label: 'Fill 8 forms manually',       x: 80,  y: 14,  delay: 16, jitterAmp: 2, jitterFreq: 0.20 },
  { type: 'chat',        label: 'Answer 93 messages',          x: 22,  y: 55,  delay: 20, jitterAmp: 3, jitterFreq: 0.27 },
  { type: 'invoice',     label: 'Create 15 invoices',          x: 52,  y: 58,  delay: 24, jitterAmp: 2, jitterFreq: 0.16 },
  { type: 'report',      label: 'Compile 6 reports',           x: 74,  y: 52,  delay: 28, jitterAmp: 4, jitterFreq: 0.24 },
  { type: 'clock',       label: 'Track 200+ hours wasted',     x: 40,  y: 72,  delay: 32, jitterAmp: 3, jitterFreq: 0.19 },
];

export const Scene02_Problem: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const sceneIn  = interpolate(frame, [0, 15], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const sceneOut = interpolate(frame, [282, 300], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const sceneOp  = Math.min(sceneIn, sceneOut);

  // Phase 1: Manual tasks (0–100)
  const phase1P = interpolate(frame, [0, 80], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Phase 2: Repeating loops (100–200)
  const phase2P = interpolate(frame, [100, 160], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const phase2Out = interpolate(frame, [185, 200], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Phase 3: Hours wasted (200–300)
  const phase3P = interpolate(frame, [200, 260], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const redOverlay = interpolate(frame, [200, 300], [0, 0.12], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Loop rotation for phase 2
  const loopRot = (frame - 100) * 3;

  // Wasted hours counter (phase 3)
  const wastedHours = Math.round(
    interpolate(frame - 200, [0, 80], [0, 247], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
  );

  return (
    <AbsoluteFill style={{ opacity: sceneOp }}>
      <GradientBackground variant="problem" />

      {/* Red danger overlay phase 3 */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 100% 100% at 50% 50%, rgba(239,68,68,${redOverlay}) 0%, transparent 70%)`,
          pointerEvents: 'none',
        }}
      />

      {/* === PHASE 1: Task Icons === */}
      <AbsoluteFill style={{ opacity: Math.min(phase1P, phase2Out) }}>
        {TASK_ITEMS.map((item, i) => {
          const cardP = spring({ frame: Math.max(0, frame - item.delay), fps, config: { damping: 10, stiffness: 130 } });
          const jitterX = Math.sin(frame * item.jitterFreq + i * 1.2) * item.jitterAmp;
          const jitterY = Math.cos(frame * item.jitterFreq * 0.8 + i * 0.9) * item.jitterAmp * 0.7;
          const jitterRot = Math.sin(frame * item.jitterFreq * 0.6 + i) * 3;

          return (
            <div
              key={item.type}
              style={{
                position: 'absolute',
                left: `${item.x}%`,
                top: `${item.y}%`,
                transform: `translate(-50%, -50%)
                  translateX(${jitterX}px)
                  translateY(${jitterY}px)
                  rotate(${jitterRot}deg)
                  scale(${0.3 + cardP * 0.7})`,
                opacity: cardP,
              }}
            >
              <GlassCard
                style={{ padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 12 }}
                glowColor={C.red}
                glow={i % 3 === 0}
              >
                <TaskIcon type={item.type} size={32} color={C.textSecondary} />
                <span style={{ fontSize: 14, color: C.textSecondary, fontFamily: FONT, whiteSpace: 'nowrap', fontWeight: 500 }}>
                  {item.label}
                </span>
              </GlassCard>
            </div>
          );
        })}

        {/* Phase 1 text */}
        <AbsoluteFill
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            alignItems: 'center',
            paddingBottom: 120,
          }}
        >
          <div style={{ overflow: 'hidden', marginBottom: 6 }}>
            <div
              style={{
                fontFamily: FONT,
                fontSize: 68,
                fontWeight: 800,
                color: C.textPrimary,
                letterSpacing: '-0.04em',
                transform: `translateY(${(1 - Math.min(interpolate(frame, [30, 55], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }), phase2Out)) * 60}px)`,
                opacity: Math.min(interpolate(frame, [30, 55], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }), phase2Out),
              }}
            >
              Manual work.{' '}
              <span style={{ color: C.red }}>Chaos.</span>
            </div>
          </div>
        </AbsoluteFill>
      </AbsoluteFill>

      {/* === PHASE 2: Repeating Loops === */}
      <AbsoluteFill
        style={{
          opacity: Math.min(phase2P, phase2Out) * (frame >= 100 && frame < 200 ? 1 : 0),
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          flexDirection: 'column',
        }}
      >
        {/* Worker loop icons */}
        <div style={{ display: 'flex', gap: 80, alignItems: 'center', marginBottom: 60 }}>
          {[0, 1, 2].map(i => {
            const iconP = spring({ frame: Math.max(0, frame - 100 - i * 12), fps, config: { damping: 15, stiffness: 100 } });
            return (
              <div
                key={i}
                style={{
                  opacity: iconP,
                  transform: `scale(${0.5 + iconP * 0.5})`,
                }}
              >
                <GlassCard style={{ padding: 28, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, width: 180 }}>
                  {/* Person icon */}
                  <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
                    <circle cx="26" cy="14" r="9" stroke={C.textSecondary} strokeWidth="1.8" fill={C.textSecondary} fillOpacity="0.15" />
                    <path d="M8 44C8 34.6 16.1 27 26 27C35.9 27 44 34.6 44 44" stroke={C.textSecondary} strokeWidth="1.8" strokeLinecap="round" fill="none" />
                  </svg>
                  {/* Circular repeat arrow */}
                  <svg width="52" height="52" viewBox="0 0 52 52" fill="none"
                    style={{ transform: `rotate(${loopRot}deg)` }}>
                    <path d="M26 8 C37.6 8 47 17.4 47 29" stroke={C.orange} strokeWidth="2.5" strokeLinecap="round" fill="none" />
                    <path d="M47 29 C47 40.6 37.6 50 26 50 C14.4 50 5 40.6 5 29 C5 17.4 14.4 8 26 8" stroke={C.orange} strokeWidth="2.5" strokeLinecap="round" strokeDasharray="4 4" fill="none" opacity="0.5" />
                    <polygon points="26,2 20,12 32,12" fill={C.orange} />
                  </svg>
                  <span style={{ fontSize: 13, color: C.textMuted, fontFamily: FONT, textAlign: 'center' }}>Repeat</span>
                </GlassCard>
              </div>
            );
          })}
        </div>

        {/* Phase 2 text */}
        <div style={{ overflow: 'hidden' }}>
          <div
            style={{
              fontFamily: FONT,
              fontSize: 62,
              fontWeight: 800,
              color: C.textPrimary,
              letterSpacing: '-0.04em',
              textAlign: 'center',
              transform: `translateY(${(1 - interpolate(frame, [118, 145], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })) * 60}px)`,
              opacity: interpolate(frame, [118, 145], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
            }}
          >
            Employees stuck in{' '}
            <span style={{ color: C.orange }}>repetitive loops.</span>
          </div>
        </div>
      </AbsoluteFill>

      {/* === PHASE 3: Hours Wasted === */}
      <AbsoluteFill
        style={{
          opacity: phase3P,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 24,
        }}
      >
        {/* Wasted hours counter */}
        <GlassCard
          style={{ padding: '32px 64px', textAlign: 'center' }}
          glowColor={C.red}
          glow
        >
          <div style={{ fontFamily: FONT, fontSize: 16, color: C.textMuted, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 12 }}>
            Hours wasted this month
          </div>
          <div style={{
            fontFamily: FONT,
            fontSize: 120,
            fontWeight: 900,
            color: C.red,
            lineHeight: 1,
            letterSpacing: '-0.05em',
            textShadow: `0 0 60px ${C.redGlow}, 0 0 120px rgba(239,68,68,0.2)`,
          }}>
            {wastedHours}
          </div>
          <div style={{ fontFamily: FONT, fontSize: 18, color: C.orange, marginTop: 12, fontWeight: 600 }}>
            and counting...
          </div>
        </GlassCard>

        <div style={{ overflow: 'hidden' }}>
          <div
            style={{
              fontFamily: FONT,
              fontSize: 58,
              fontWeight: 800,
              color: C.textPrimary,
              letterSpacing: '-0.04em',
              textAlign: 'center',
              transform: `translateY(${(1 - interpolate(frame, [220, 248], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })) * 60}px)`,
              opacity: interpolate(frame, [220, 248], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
            }}
          >
            Opportunities{' '}
            <span style={{ color: C.red }}>lost.</span>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
