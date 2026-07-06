import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate, Sequence } from 'remotion';
import { GradientBackground } from '../components/GradientBackground';
import { NetworkLines } from '../components/NetworkLines';
import { ParticleField } from '../components/ParticleField';
import { GlassCard } from '../components/GlassCard';
import { C } from '../constants/colors';
import { FONT } from '../constants/config';

// ── Mini chart for Dashboard ────────────────────────────────────────────────
const MiniLineChart: React.FC<{ progress: number }> = ({ progress }) => {
  const pts = [0, 22, 10, 38, 25, 55, 40, 35, 58, 70, 72, 52, 85, 80, 100];
  const points = pts
    .reduce<Array<[number, number]>>((acc, v, i) => {
      if (i % 2 === 0) acc.push([v, pts[i + 1] ?? 0]);
      return acc;
    }, [])
    .map(([x, y]) => [x * 3.4, 100 - y])
    .filter(([x]) => x <= progress * 340);

  const pathD = points.length > 1
    ? `M ${points.map(([x, y]) => `${x},${y}`).join(' L ')}`
    : '';

  const fillD = pathD
    ? `${pathD} L ${points[points.length - 1][0]},100 L 0,100 Z`
    : '';

  return (
    <svg width="340" height="100" viewBox="0 0 340 100">
      <defs>
        <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={C.teal} stopOpacity="0.3" />
          <stop offset="100%" stopColor={C.teal} stopOpacity="0" />
        </linearGradient>
      </defs>
      {fillD && <path d={fillD} fill="url(#chartFill)" />}
      {pathD && <path d={pathD} stroke={C.teal} strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />}
      {points.length > 0 && (
        <circle
          cx={points[points.length - 1][0]}
          cy={points[points.length - 1][1]}
          r="4"
          fill={C.teal}
          style={{ filter: `drop-shadow(0 0 6px ${C.teal})` }}
        />
      )}
    </svg>
  );
};

// ── Mini stat card ───────────────────────────────────────────────────────────
const StatCard: React.FC<{ label: string; value: string; color: string; delay: number }> = ({
  label, value, color, delay,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: Math.max(0, frame - delay), fps, config: { damping: 18, stiffness: 120 } });
  return (
    <div
      style={{
        opacity: p,
        transform: `translateY(${(1 - p) * 20}px)`,
        background: C.glass,
        border: `1px solid ${C.border}`,
        borderRadius: 12,
        padding: '12px 20px',
        minWidth: 130,
      }}
    >
      <div style={{ fontFamily: FONT, fontSize: 11, color: C.textMuted, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>{label}</div>
      <div style={{ fontFamily: FONT, fontSize: 26, fontWeight: 700, color, letterSpacing: '-0.02em' }}>{value}</div>
    </div>
  );
};

// ── Chat bubble ──────────────────────────────────────────────────────────────
const ChatBubble: React.FC<{
  text: string;
  isBot: boolean;
  delay: number;
}> = ({ text, isBot, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: Math.max(0, frame - delay), fps, config: { damping: 18, stiffness: 140 } });
  return (
    <div
      style={{
        opacity: p,
        transform: `translateX(${(1 - p) * (isBot ? -30 : 30)}px)`,
        display: 'flex',
        justifyContent: isBot ? 'flex-start' : 'flex-end',
        marginBottom: 10,
      }}
    >
      <div
        style={{
          maxWidth: '80%',
          padding: '10px 16px',
          borderRadius: isBot ? '4px 16px 16px 16px' : '16px 4px 16px 16px',
          background: isBot ? C.glassMid : C.blue,
          border: `1px solid ${isBot ? C.border : C.blueLight + '40'}`,
          fontFamily: FONT,
          fontSize: 14,
          color: C.textPrimary,
          lineHeight: 1.4,
        }}
      >
        {isBot && (
          <span style={{ fontSize: 10, color: C.teal, display: 'block', marginBottom: 2, fontWeight: 600, letterSpacing: '0.05em' }}>AI BOT</span>
        )}
        {text}
      </div>
    </div>
  );
};

// ── Pipeline column ──────────────────────────────────────────────────────────
const PipelineCol: React.FC<{ title: string; count: number; color: string; delay: number }> = ({
  title, count, color, delay,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: Math.max(0, frame - delay), fps, config: { damping: 18, stiffness: 110 } });
  return (
    <div style={{ opacity: p, transform: `translateY(${(1 - p) * 30}px)`, flex: 1 }}>
      <div style={{
        fontFamily: FONT, fontSize: 11, fontWeight: 600, color, letterSpacing: '0.08em',
        textTransform: 'uppercase', marginBottom: 10,
        borderBottom: `2px solid ${color}40`, paddingBottom: 6,
      }}>
        {title}
      </div>
      {Array.from({ length: count }, (_, i) => (
        <div key={i} style={{
          background: C.glass, border: `1px solid ${C.border}`, borderRadius: 8,
          padding: '8px 10px', marginBottom: 6, fontFamily: FONT, fontSize: 12, color: C.textSecondary,
        }}>
          Client {String.fromCharCode(65 + Math.floor(Math.random() * 0)  + i)}{' '}#{100 + i * 7}
        </div>
      ))}
    </div>
  );
};

// ── Bar chart ────────────────────────────────────────────────────────────────
const BarChart: React.FC<{ progress: number }> = ({ progress }) => {
  const bars = [
    { label: 'Mon', value: 65, color: C.blue },
    { label: 'Tue', value: 82, color: C.blueLight },
    { label: 'Wed', value: 58, color: C.blue },
    { label: 'Thu', value: 91, color: C.teal },
    { label: 'Fri', value: 74, color: C.blueLight },
    { label: 'Sat', value: 48, color: C.blue },
    { label: 'Sun', value: 83, color: C.teal },
  ];
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, height: 120 }}>
      {bars.map((b, i) => {
        const barDelay = i * 0.12;
        const barProgress = Math.max(0, Math.min(1, (progress - barDelay) / (1 - barDelay)));
        return (
          <div key={b.label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
            <div
              style={{
                width: 34,
                height: b.value * 1.2 * barProgress,
                background: b.color,
                borderRadius: '4px 4px 2px 2px',
                boxShadow: `0 0 12px ${b.color}60`,
                transition: 'none',
              }}
            />
            <span style={{ fontFamily: FONT, fontSize: 10, color: C.textMuted }}>{b.label}</span>
          </div>
        );
      })}
    </div>
  );
};

// ── Feature layouts ──────────────────────────────────────────────────────────
interface FeatureProps { localFrame: number }

const DashboardFeature: React.FC<FeatureProps> = ({ localFrame }) => {
  const { fps } = useVideoConfig();
  const chartProgress = interpolate(localFrame, [20, 65], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const p = spring({ frame: Math.max(0, localFrame - 5), fps, config: { damping: 18, stiffness: 100 } });
  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', gap: 60, padding: '0 80px' }}>
      {/* Left info */}
      <div style={{ flex: 1, opacity: p, transform: `translateX(${(1 - p) * -50}px)` }}>
        <div style={{ fontFamily: FONT, fontSize: 16, color: C.teal, letterSpacing: '0.15em', textTransform: 'uppercase', fontWeight: 600, marginBottom: 16 }}>
          Dashboard
        </div>
        <div style={{ fontFamily: FONT, fontSize: 56, fontWeight: 800, color: C.textPrimary, letterSpacing: '-0.04em', lineHeight: 1.05, marginBottom: 20 }}>
          Smart<br />Dashboard
        </div>
        <div style={{ fontFamily: FONT, fontSize: 20, color: C.textSecondary, lineHeight: 1.6, maxWidth: 400 }}>
          Real-time visibility across all your operations — from one unified view.
        </div>
      </div>

      {/* Right visual */}
      <div style={{ flex: 1.2, display: 'flex', flexDirection: 'column', gap: 16 }}>
        <GlassCard style={{ padding: 24 }} glow glowColor={C.teal}>
          <div style={{ fontFamily: FONT, fontSize: 12, color: C.textMuted, marginBottom: 12, letterSpacing: '0.05em' }}>REVENUE THIS MONTH</div>
          <MiniLineChart progress={chartProgress} />
        </GlassCard>
        <div style={{ display: 'flex', gap: 12 }}>
          <StatCard label="Customers" value="2,847" color={C.blueLight} delay={30} />
          <StatCard label="Revenue" value="$94K" color={C.green} delay={38} />
          <StatCard label="Growth" value="+34%" color={C.teal} delay={46} />
        </div>
      </div>
    </div>
  );
};

const WhatsAppFeature: React.FC<FeatureProps> = ({ localFrame }) => {
  const { fps } = useVideoConfig();
  const p = spring({ frame: Math.max(0, localFrame - 5), fps, config: { damping: 18, stiffness: 100 } });
  const msgs = [
    { text: "Hello! I need to know about your pricing.", isBot: false, delay: 15 },
    { text: "Hi! Our plans start at $299/mo. Want a demo?", isBot: true, delay: 28 },
    { text: "Yes please! When are you available?", isBot: false, delay: 42 },
    { text: "I've scheduled a slot for tomorrow at 3pm. Check your email!", isBot: true, delay: 56 },
    { text: "Perfect, thank you!", isBot: false, delay: 68 },
  ];
  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', gap: 60, padding: '0 80px' }}>
      <div style={{ flex: 1, opacity: p, transform: `translateX(${(1 - p) * -50}px)` }}>
        <div style={{ fontFamily: FONT, fontSize: 16, color: C.green, letterSpacing: '0.15em', textTransform: 'uppercase', fontWeight: 600, marginBottom: 16 }}>
          WhatsApp
        </div>
        <div style={{ fontFamily: FONT, fontSize: 56, fontWeight: 800, color: C.textPrimary, letterSpacing: '-0.04em', lineHeight: 1.05, marginBottom: 20 }}>
          WhatsApp<br />Automation
        </div>
        <div style={{ fontFamily: FONT, fontSize: 20, color: C.textSecondary, lineHeight: 1.6, maxWidth: 400 }}>
          Engage customers 24/7 with AI-powered conversations. Never miss a lead.
        </div>
      </div>
      <div style={{ flex: 1.2 }}>
        <GlassCard style={{ padding: 24, height: 320 }} glow glowColor={C.green}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16, borderBottom: `1px solid ${C.border}`, paddingBottom: 12 }}>
            <div style={{ width: 36, height: 36, borderRadius: '50%', background: C.green, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="white">
                <path d="M10 2C5.6 2 2 5.6 2 10C2 11.8 2.6 13.5 3.6 14.9L2 18L5.2 16.4C6.5 17.4 8.2 18 10 18C14.4 18 18 14.4 18 10C18 5.6 14.4 2 10 2Z" />
              </svg>
            </div>
            <div>
              <div style={{ fontFamily: FONT, fontSize: 13, color: C.textPrimary, fontWeight: 600 }}>AI Sales Bot</div>
              <div style={{ fontFamily: FONT, fontSize: 11, color: C.green }}>● Online</div>
            </div>
          </div>
          <div style={{ overflow: 'hidden' }}>
            {msgs.map((m, i) => (
              <ChatBubble key={i} text={m.text} isBot={m.isBot} delay={m.delay} />
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
};

const CRMFeature: React.FC<FeatureProps> = ({ localFrame }) => {
  const { fps } = useVideoConfig();
  const p = spring({ frame: Math.max(0, localFrame - 5), fps, config: { damping: 18, stiffness: 100 } });
  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', gap: 60, padding: '0 80px' }}>
      <div style={{ flex: 1, opacity: p, transform: `translateX(${(1 - p) * -50}px)` }}>
        <div style={{ fontFamily: FONT, fontSize: 16, color: C.purpleLight, letterSpacing: '0.15em', textTransform: 'uppercase', fontWeight: 600, marginBottom: 16 }}>
          CRM
        </div>
        <div style={{ fontFamily: FONT, fontSize: 56, fontWeight: 800, color: C.textPrimary, letterSpacing: '-0.04em', lineHeight: 1.05, marginBottom: 20 }}>
          Intelligent<br />CRM
        </div>
        <div style={{ fontFamily: FONT, fontSize: 20, color: C.textSecondary, lineHeight: 1.6, maxWidth: 400 }}>
          Manage clients automatically. Track deals, follow-ups, and revenue — hands-free.
        </div>
      </div>
      <div style={{ flex: 1.2 }}>
        <GlassCard style={{ padding: 24, height: 320 }} glow glowColor={C.purple}>
          <div style={{ fontFamily: FONT, fontSize: 12, color: C.textMuted, marginBottom: 16, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            Sales Pipeline
          </div>
          <div style={{ display: 'flex', gap: 12, height: 240 }}>
            {[
              { title: 'Lead', count: 3, color: C.textSecondary },
              { title: 'Qualified', count: 2, color: C.blueLight },
              { title: 'Proposal', count: 2, color: C.purple },
              { title: 'Closed', count: 1, color: C.green },
            ].map((col, i) => (
              <PipelineCol key={col.title} title={col.title} count={col.count} color={col.color} delay={i * 10 + 18} />
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
};

const InvoiceFeature: React.FC<FeatureProps> = ({ localFrame }) => {
  const { fps } = useVideoConfig();
  const p = spring({ frame: Math.max(0, localFrame - 5), fps, config: { damping: 18, stiffness: 100 } });
  const amount = Math.round(interpolate(localFrame, [25, 65], [0, 12750], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', gap: 60, padding: '0 80px' }}>
      <div style={{ flex: 1, opacity: p, transform: `translateX(${(1 - p) * -50}px)` }}>
        <div style={{ fontFamily: FONT, fontSize: 16, color: C.yellow, letterSpacing: '0.15em', textTransform: 'uppercase', fontWeight: 600, marginBottom: 16 }}>
          Invoices
        </div>
        <div style={{ fontFamily: FONT, fontSize: 56, fontWeight: 800, color: C.textPrimary, letterSpacing: '-0.04em', lineHeight: 1.05, marginBottom: 20 }}>
          Auto<br />Invoicing
        </div>
        <div style={{ fontFamily: FONT, fontSize: 20, color: C.textSecondary, lineHeight: 1.6, maxWidth: 400 }}>
          Generate, send, and track invoices automatically. Zero manual effort.
        </div>
      </div>
      <div style={{ flex: 1.2 }}>
        <GlassCard style={{ padding: 28 }} glow glowColor={C.yellow}>
          {/* Invoice mockup */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
            <div>
              <div style={{ fontFamily: FONT, fontSize: 20, fontWeight: 700, color: C.textPrimary }}>INVOICE</div>
              <div style={{ fontFamily: FONT, fontSize: 12, color: C.textMuted }}>#INV-2024-0847</div>
            </div>
            <div style={{ background: C.green + '25', border: `1px solid ${C.green}40`, borderRadius: 8, padding: '4px 12px' }}>
              <span style={{ fontFamily: FONT, fontSize: 12, color: C.green, fontWeight: 600 }}>SENT ✓</span>
            </div>
          </div>
          <div style={{ borderTop: `1px solid ${C.border}`, borderBottom: `1px solid ${C.border}`, padding: '16px 0', marginBottom: 16 }}>
            {[
              { desc: 'AI Automation Setup', qty: 1, price: 4500 },
              { desc: 'Monthly Subscription', qty: 3, price: 2750 },
              { desc: 'Support & Maintenance', qty: 1, price: 1000 },
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span style={{ fontFamily: FONT, fontSize: 13, color: C.textSecondary }}>{item.desc}</span>
                <span style={{ fontFamily: FONT, fontSize: 13, color: C.textPrimary, fontWeight: 600 }}>
                  ${(item.qty * (item.price / 3)).toFixed(0)}
                </span>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: FONT, fontSize: 14, color: C.textMuted }}>TOTAL DUE</span>
            <span style={{
              fontFamily: FONT, fontSize: 36, fontWeight: 800, color: C.yellow,
              letterSpacing: '-0.02em', textShadow: `0 0 20px ${C.yellow}60`,
            }}>
              ${amount.toLocaleString()}
            </span>
          </div>
        </GlassCard>
      </div>
    </div>
  );
};

const ReportFeature: React.FC<FeatureProps> = ({ localFrame }) => {
  const { fps } = useVideoConfig();
  const p = spring({ frame: Math.max(0, localFrame - 5), fps, config: { damping: 18, stiffness: 100 } });
  const chartProgress = interpolate(localFrame, [18, 70], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', gap: 60, padding: '0 80px' }}>
      <div style={{ flex: 1, opacity: p, transform: `translateX(${(1 - p) * -50}px)` }}>
        <div style={{ fontFamily: FONT, fontSize: 16, color: C.blueLight, letterSpacing: '0.15em', textTransform: 'uppercase', fontWeight: 600, marginBottom: 16 }}>
          Reports
        </div>
        <div style={{ fontFamily: FONT, fontSize: 56, fontWeight: 800, color: C.textPrimary, letterSpacing: '-0.04em', lineHeight: 1.05, marginBottom: 20 }}>
          Smart<br />Reports
        </div>
        <div style={{ fontFamily: FONT, fontSize: 20, color: C.textSecondary, lineHeight: 1.6, maxWidth: 400 }}>
          AI-generated insights delivered every morning. Make data-driven decisions effortlessly.
        </div>
      </div>
      <div style={{ flex: 1.2 }}>
        <GlassCard style={{ padding: 28 }} glow glowColor={C.blueLight}>
          <div style={{ fontFamily: FONT, fontSize: 12, color: C.textMuted, marginBottom: 20, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            Weekly Performance
          </div>
          <BarChart progress={chartProgress} />
          <div style={{ display: 'flex', gap: 20, marginTop: 20 }}>
            {[
              { label: 'Avg. Revenue', value: '+28%', color: C.green },
              { label: 'Leads', value: '1,234', color: C.blueLight },
              { label: 'Conversion', value: '14.2%', color: C.teal },
            ].map((m, i) => {
              const mp = spring({ frame: Math.max(0, localFrame - 40 - i * 8), fps, config: { damping: 18, stiffness: 120 } });
              return (
                <div key={i} style={{ opacity: mp, transform: `translateY(${(1 - mp) * 15}px)`, textAlign: 'center' }}>
                  <div style={{ fontFamily: FONT, fontSize: 20, fontWeight: 700, color: m.color }}>{m.value}</div>
                  <div style={{ fontFamily: FONT, fontSize: 11, color: C.textMuted, marginTop: 2 }}>{m.label}</div>
                </div>
              );
            })}
          </div>
        </GlassCard>
      </div>
    </div>
  );
};

const SupportFeature: React.FC<FeatureProps> = ({ localFrame }) => {
  const { fps } = useVideoConfig();
  const p = spring({ frame: Math.max(0, localFrame - 5), fps, config: { damping: 18, stiffness: 100 } });
  const tickets = [
    { id: '#4821', issue: 'Login not working', status: 'Resolved', color: C.green, delay: 18 },
    { id: '#4822', issue: 'Payment declined', status: 'Resolved', color: C.green, delay: 30 },
    { id: '#4823', issue: 'Account upgrade', status: 'In Progress', color: C.yellow, delay: 42 },
    { id: '#4824', issue: 'API integration help', status: 'Resolved', color: C.green, delay: 54 },
  ];
  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', gap: 60, padding: '0 80px' }}>
      <div style={{ flex: 1, opacity: p, transform: `translateX(${(1 - p) * -50}px)` }}>
        <div style={{ fontFamily: FONT, fontSize: 16, color: C.tealLight, letterSpacing: '0.15em', textTransform: 'uppercase', fontWeight: 600, marginBottom: 16 }}>
          Support
        </div>
        <div style={{ fontFamily: FONT, fontSize: 56, fontWeight: 800, color: C.textPrimary, letterSpacing: '-0.04em', lineHeight: 1.05, marginBottom: 20 }}>
          AI Support<br />Agent
        </div>
        <div style={{ fontFamily: FONT, fontSize: 20, color: C.textSecondary, lineHeight: 1.6, maxWidth: 400 }}>
          Handle customer queries instantly — 24/7, in any language, with zero wait time.
        </div>
      </div>
      <div style={{ flex: 1.2 }}>
        <GlassCard style={{ padding: 24 }} glow glowColor={C.teal}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <div style={{ fontFamily: FONT, fontSize: 12, color: C.textMuted, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Support Tickets</div>
            <div style={{ fontFamily: FONT, fontSize: 12, color: C.teal, fontWeight: 600 }}>
              AI Response: &lt;2s
            </div>
          </div>
          {tickets.map((t, i) => {
            const tp = spring({ frame: Math.max(0, localFrame - t.delay), fps, config: { damping: 18, stiffness: 130 } });
            return (
              <div
                key={i}
                style={{
                  opacity: tp,
                  transform: `translateX(${(1 - tp) * 20}px)`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '10px 14px',
                  background: C.glass,
                  border: `1px solid ${C.border}`,
                  borderRadius: 10,
                  marginBottom: 8,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ fontFamily: FONT, fontSize: 12, color: C.textMuted }}>{t.id}</span>
                  <span style={{ fontFamily: FONT, fontSize: 13, color: C.textPrimary }}>{t.issue}</span>
                </div>
                <span style={{ fontFamily: FONT, fontSize: 11, color: t.color, fontWeight: 600 }}>
                  {t.status === 'Resolved' ? '✓ ' : '⟳ '}{t.status}
                </span>
              </div>
            );
          })}
        </GlassCard>
      </div>
    </div>
  );
};

// ── Feature wrapper with animated entrance/exit ─────────────────────────────
interface FeatureCardProps {
  children: React.ReactNode;
  localFrame: number;
  totalDuration: number;
  accentColor: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ children, localFrame, totalDuration, accentColor }) => {
  const { fps } = useVideoConfig();
  const enterP = spring({ frame: Math.max(0, localFrame - 2), fps, config: { damping: 20, stiffness: 90 } });
  const exitP  = interpolate(localFrame, [totalDuration - 18, totalDuration], [1, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const op = Math.min(enterP, exitP);

  return (
    <AbsoluteFill
      style={{
        opacity: op,
        transform: `scale(${0.92 + enterP * 0.08}) translateX(${(1 - enterP) * 60}px)`,
      }}
    >
      {/* Top accent bar */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 3,
          background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)`,
          opacity: enterP,
        }}
      />
      {children}
    </AbsoluteFill>
  );
};

// ── Scene 04 ─────────────────────────────────────────────────────────────────
const FEATURE_DURATION = 90; // 3s per feature

export const Scene04_Features: React.FC = () => {
  const frame = useCurrentFrame();

  const sceneIn  = interpolate(frame, [0, 15], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const sceneOut = interpolate(frame, [522, 540], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const sceneOp  = Math.min(sceneIn, sceneOut);

  const features = [
    { Component: DashboardFeature, color: C.teal,        start: 0   },
    { Component: WhatsAppFeature,  color: C.green,       start: 90  },
    { Component: CRMFeature,       color: C.purple,      start: 180 },
    { Component: InvoiceFeature,   color: C.yellow,      start: 270 },
    { Component: ReportFeature,    color: C.blueLight,   start: 360 },
    { Component: SupportFeature,   color: C.teal,        start: 450 },
  ];

  return (
    <AbsoluteFill style={{ opacity: sceneOp }}>
      <GradientBackground variant="feature" />
      <NetworkLines nodeCount={16} color={C.blue} seed="feat" animateIn={false} opacity={0.5} />
      <ParticleField count={25} color={C.blueLight} opacity={0.3} seed="feat-blue" speed={0.5} />

      {features.map(({ Component, color, start }) => (
        <Sequence key={start} from={start} durationInFrames={FEATURE_DURATION}>
          <FeatureCard localFrame={frame - start} totalDuration={FEATURE_DURATION} accentColor={color}>
            <Component localFrame={frame - start} />
          </FeatureCard>
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
