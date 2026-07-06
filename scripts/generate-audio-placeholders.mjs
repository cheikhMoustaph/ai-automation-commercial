/**
 * Generates silent WAV placeholder files.
 * Replace these with real audio once recorded / licensed.
 *
 * Usage:  node scripts/generate-audio-placeholders.mjs
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_AUDIO = path.join(__dirname, '..', 'public', 'audio');

/** Build a minimal silent PCM WAV buffer */
function silentWav(durationSeconds, sampleRate = 44100, channels = 2, bits = 16) {
  const numSamples = Math.ceil(sampleRate * durationSeconds);
  const byteRate   = sampleRate * channels * (bits / 8);
  const blockAlign = channels * (bits / 8);
  const dataSize   = numSamples * blockAlign;
  const buf        = Buffer.alloc(44 + dataSize, 0);

  buf.write('RIFF',                   0);
  buf.writeUInt32LE(36 + dataSize,    4);
  buf.write('WAVE',                   8);
  buf.write('fmt ',                  12);
  buf.writeUInt32LE(16,              16);  // PCM chunk size
  buf.writeUInt16LE(1,               20);  // PCM format
  buf.writeUInt16LE(channels,        22);
  buf.writeUInt32LE(sampleRate,      24);
  buf.writeUInt32LE(byteRate,        28);
  buf.writeUInt16LE(blockAlign,      32);
  buf.writeUInt16LE(bits,            34);
  buf.write('data',                  36);
  buf.writeUInt32LE(dataSize,        40);
  // remaining bytes already 0 = silence

  return buf;
}

/** Write a WAV if it does not already exist */
function write(relPath, durationSeconds) {
  const fullPath = path.join(PUBLIC_AUDIO, relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  if (!fs.existsSync(fullPath)) {
    fs.writeFileSync(fullPath, silentWav(durationSeconds));
    console.log(`  created  ${relPath}  (${durationSeconds}s)`);
  } else {
    console.log(`  exists   ${relPath} — skipped`);
  }
}

console.log('\n🎵  Generating audio placeholders in public/audio/\n');

// ── Narration (replace with real TTS / studio recording) ───────────────────
write('voiceover.wav',      47);   // full 45-second narration + 2s buffer

// ── Background music (replace with licensed track) ─────────────────────────
write('bg-music.wav',       50);   // loopable ambient

// ── Sound effects ───────────────────────────────────────────────────────────
write('sfx/whoosh-in.wav',   1.2); // scene entrance
write('sfx/whoosh-out.wav',  0.9); // scene exit
write('sfx/impact.wav',      1.5); // heavy impact (hook "losing time")
write('sfx/chaos.wav',       2.0); // problem section buzz
write('sfx/reveal.wav',      2.5); // AI Automation reveal
write('sfx/ui-slide.wav',    0.6); // feature card slides in
write('sfx/notification.wav',0.5); // WhatsApp / CRM ping
write('sfx/invoice.wav',     0.7); // invoice generated ding
write('sfx/chart-draw.wav',  1.0); // chart animating
write('sfx/chime.wav',       2.2); // results / CTA success chime
write('sfx/button-glow.wav', 0.8); // CTA button pulse

console.log('\n✅  Done!');
console.log('   Replace each WAV in public/audio/ with your real recordings.\n');
console.log('   Voiceover script:\n');
console.log('   0–5s  : "Your business is losing time every day."');
console.log('   5–9s  : "Manual work. Chaos. Employees repeating tasks."');
console.log('   9–15s : "Hours wasted. Opportunities lost."');
console.log('   15–18s: "Introducing AI Automation."');
console.log('   18–20s: "Intelligent. Seamless. Powerful."');
console.log('   20–23s: "Automated dashboards at your fingertips."');
console.log('   23–26s: "WhatsApp automation — 24/7 customer engagement."');
console.log('   26–29s: "CRM that works while you sleep."');
console.log('   29–32s: "Invoices generated automatically."');
console.log('   32–35s: "Real-time reports and analytics."');
console.log('   35–38s: "AI-powered customer support."');
console.log('   38–40s: "Automate your business."');
console.log('   40–42s: "Save time. Increase profits."');
console.log('   42–45s: "Book your free consultation today."\n');
