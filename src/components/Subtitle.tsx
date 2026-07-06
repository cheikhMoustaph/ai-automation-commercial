import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';
import { C } from '../constants/colors';
import { FONT } from '../constants/config';

const ENTRIES = [
  { from: 0,    to: 145,  text: 'Your business is losing time every day.' },
  { from: 150,  to: 238,  text: 'Manual work. Endless repetition.' },
  { from: 242,  to: 330,  text: 'Employees stuck in repetitive tasks.' },
  { from: 335,  to: 445,  text: 'Hours wasted. Opportunities lost.' },
  { from: 450,  to: 528,  text: 'Introducing AI Automation.' },
  { from: 533,  to: 596,  text: 'Intelligent. Seamless. Powerful.' },
  { from: 600,  to: 684,  text: 'Automated dashboards at your fingertips.' },
  { from: 690,  to: 774,  text: 'WhatsApp automation — 24/7 customer engagement.' },
  { from: 780,  to: 864,  text: 'CRM that works while you sleep.' },
  { from: 870,  to: 954,  text: 'Invoices generated automatically.' },
  { from: 960,  to: 1044, text: 'Real-time reports and analytics.' },
  { from: 1050, to: 1134, text: 'AI-powered customer support.' },
  { from: 1140, to: 1194, text: 'Automate your business.' },
  { from: 1200, to: 1254, text: 'Save time. Increase profits.' },
  { from: 1260, to: 1350, text: 'Book your free consultation today.' },
];

export const Subtitle: React.FC = () => {
  const frame = useCurrentFrame();
  const active = ENTRIES.find(e => frame >= e.from && frame <= e.to);
  if (!active) return null;

  const fadeIn  = interpolate(frame, [active.from, active.from + 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [active.to - 10, active.to], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const opacity = Math.min(fadeIn, fadeOut);

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'flex-end',
        alignItems: 'center',
        paddingBottom: 52,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          opacity,
          background: 'rgba(0,0,0,0.65)',
          backdropFilter: 'blur(6px)',
          WebkitBackdropFilter: 'blur(6px)',
          padding: '14px 30px',
          borderRadius: 10,
          border: `1px solid ${C.border}`,
          maxWidth: '82%',
          textAlign: 'center',
        }}
      >
        <span
          style={{
            color: C.textPrimary,
            fontSize: 22,
            fontFamily: FONT,
            fontWeight: 500,
            lineHeight: 1.5,
            letterSpacing: '0.01em',
          }}
        >
          {active.text}
        </span>
      </div>
    </AbsoluteFill>
  );
};
