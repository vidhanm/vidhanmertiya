import * as THREE from 'three';

const canvas = (w, h = w) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const TAU = Math.PI * 2;

export function toTexture(c, { srgb = true, aniso = 16 } = {}) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.anisotropy = aniso; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter;
  return t;
}

// Text on an arc, centred on `angle` (0 = 12 o'clock, clockwise). `flip` reads from outside at 6 o'clock. Returns half of the angle that the text takes.
export function arcText(g, text, r, angle, size, { spacing = 0.1, weight = 600, family = 'Jost', flip = false } = {}) {
  g.font = `${weight} ${size}px ${family}`; g.textAlign = 'center'; g.textBaseline = 'middle';
  const widths = [...text].map((ch) => g.measureText(ch).width + size * spacing);
  const total = widths.reduce((a, b) => a + b, 0) - size * spacing;
  let run = -total / 2;
  [...text].forEach((ch, i) => {
    const w = widths[i] - size * spacing;
    const a = (run + w / 2) / r; run += widths[i];
    g.save();
    g.rotate(flip ? angle - a : angle + a);
    g.translate(0, -r); if (flip) g.rotate(Math.PI);
    g.fillText(ch, 0, size * 0.04); g.restore();
  });
  return total / 2 / r;
}

function spaced(g, text, x, y, size, spacing, font) {
  g.font = font; g.textAlign = 'left'; g.textBaseline = 'middle';
  const total = [...text].reduce((s, ch) => s + g.measureText(ch).width + size * spacing, -size * spacing);
  let cx = x - total / 2;
  for (const ch of text) { g.fillText(ch, cx, y); cx += g.measureText(ch).width + size * spacing; }
}

export const DIAL_HALF = 1.5;
export function dialPrint(px) {
  const c = canvas(px), g = c.getContext('2d'), u = px / (2 * DIAL_HALF);
  g.translate(px / 2, px / 2);
  const white = '#f1efe6', red = '#e2331f';
  g.fillStyle = white;
  for (let i = 0; i < 300; i++) {
    const major = i % 25 === 0, minute = i % 5 === 0;
    g.save(); g.rotate((i / 300) * TAU);
    const w = (major ? 0.016 : minute ? 0.0085 : 0.004) * u, h = (major ? 0.075 : minute ? 0.06 : 0.032) * u;
    g.globalAlpha = minute ? 1 : 0.6;
    g.fillRect(-w / 2, -1.485 * u, w, h); g.restore();
  }
  g.globalAlpha = 1;
  // Odd hours of the 24-hour scale sit between the applied markers. The red hand shows the time in India.
  g.fillStyle = red;
  for (let h = 1; h < 24; h += 2) arcText(g, String(h), 1.262 * u, (h / 24) * TAU, 0.074 * u, { spacing: 0.02, weight: 600 });
  g.fillStyle = white;
  spaced(g, 'VIDHAN', 0, -0.812 * u, 0.135 * u, 0.2, `500 ${0.135 * u}px Jost`);
  spaced(g, 'MERTIYA', 0, -0.700 * u, 0.064 * u, 0.42, `400 ${0.064 * u}px Jost`);
  g.fillStyle = red;
  g.font = `italic 500 ${0.140 * u}px "Bodoni Moda"`; g.textAlign = 'center'; g.fillText('Jack of all trades', 0, -0.520 * u);
  g.fillStyle = white;
  spaced(g, 'PROFESSIONAL', 0, -0.395 * u, 0.062 * u, 0.18, `500 ${0.062 * u}px Jost`);
  for (const [t, a] of [['INDIA', 0.118], ['MADE', -0.118]]) arcText(g, t, 1.385 * u, Math.PI + a, 0.046 * u, { flip: true, spacing: 0.14, weight: 500 });

  // The small dials. Every tick of the year counter is a month.
  const at = (x, y, draw) => { g.save(); g.translate(x * u, y * u); draw(); g.restore(); };
  const ticks = (n, r, size) => { for (let i = 0; i < n; i++) { const [h, w] = size(i); if (!h) continue; g.save(); g.rotate((i / n) * TAU); g.fillRect((-w / 2) * u, -r * u, w * u, h * u); g.restore(); } };
  const upright = (text, r, a, size, weight = 500) => { g.font = `${weight} ${size * u}px Jost`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, Math.sin(a) * r * u, (size * 0.045 - Math.cos(a) * r) * u); };
  at(0.745, 0, () => {
    ticks(50, 0.374, (i) => (i % 5 ? [0.018, 0.0045] : [0.036, 0.0095]));
    for (let i = 1; i <= 10; i++) upright(String(i), 0.272, (i / 10) * TAU, 0.088);
  });
  at(-0.745, 0, () => {
    ticks(72, 0.374, (i) => (i % 12 === 0 ? [0.036, 0.0095] : i % 3 === 0 ? [0.022, 0.0045] : [0.014, 0.0035]));
    for (let i = 0; i < 6; i++) upright(String(21 + i), 0.268, (i / 6) * TAU, 0.088);
  });
  // The sun shows the hour from 6 to 6 by day, and the moon shows it by night.
  at(0, 0.745, () => {
    [6, 9, 12, 3, 6].forEach((h, i) => upright(String(h), 0.334, ((i - 2) / 8) * TAU, 0.060));
    ticks(24, 0.345, (i) => ((i < 6 || i > 18) && i % 3 ? [0.020, 0.0045] : [0, 0]));
  });
  return toTexture(c);
}

export const BEZEL_HALF = 1.95;
export function bezelPrint(px) {
  const c = canvas(px), g = c.getContext('2d'), u = px / (2 * BEZEL_HALF);
  g.translate(px / 2, px / 2); g.fillStyle = '#fff';
  // A dive timer. The glowing dot of the model sits at 1 o'clock, so the whole scale starts there, and the bezel rests turned back by 30 degrees.
  g.rotate(TAU / 12); const R = 1.770;
  g.beginPath(); g.moveTo(-0.185 * u, -(R + 0.128) * u); g.lineTo(0.185 * u, -(R + 0.128) * u); g.lineTo(0, -(R - 0.142) * u); g.closePath(); g.fill();
  for (let m = 1; m < 60; m++) {
    const a = m / 60 * TAU;
    if (m % 10 === 0) { arcText(g, String(m), R * u, a, 0.262 * u, { spacing: 0.02, weight: 600 }); continue; }
    if ([1, 9].includes(m % 10)) continue; // room for the numerals and the triangle
    g.save(); g.rotate(a);
    if (m % 5 === 0) g.fillRect(-0.026 * u, -(R + 0.095) * u, 0.052 * u, 0.19 * u);
    else if (m < 15) g.fillRect(-0.012 * u, -(R + 0.055) * u, 0.024 * u, 0.11 * u);
    else { g.beginPath(); g.arc(0, -R * u, 0.018 * u, 0, TAU); g.fill(); }
    g.restore();
  }
  return toTexture(c, { srgb: false });
}

// The day and night disc for the cheap generations. The real one is drawn by its material.
export function skyTexture(px) {
  const c = canvas(px), g = c.getContext('2d'), day = g.createLinearGradient(0, 0, 0, px / 2);
  g.fillStyle = '#060d2c'; g.fillRect(0, 0, px, px);
  day.addColorStop(0, '#4f86ad'); day.addColorStop(0.8, '#a9c6d4'); day.addColorStop(1, '#d9a878'); g.fillStyle = day; g.fillRect(0, 0, px, px / 2);
  g.fillStyle = '#ffd98c'; for (const [x, y] of [[0.18, 0.62], [0.27, 0.7], [0.34, 0.86], [0.68, 0.6], [0.78, 0.68], [0.83, 0.78], [0.6, 0.9]]) g.fillRect(x * px, y * px, px / 40, px / 40);
  return c;
}

export const BACK_HALF = 1.75;
export function backPrint(px) {
  const c = canvas(px), g = c.getContext('2d'), u = px / (2 * BACK_HALF);
  g.translate(px / 2, px / 2); g.fillStyle = '#fff';
  arcText(g, 'VIDHAN MERTIYA', 1.415 * u, 0, 0.15 * u, { spacing: 0.22, weight: 500 });
  arcText(g, 'ETHICS FIRST', 1.415 * u, Math.PI, 0.15 * u, { spacing: 0.22, weight: 500, flip: true });
  for (const s of [-1, 1]) { g.save(); g.rotate(s * TAU / 4); g.beginPath(); g.arc(0, -1.415 * u, 0.026 * u, 0, TAU); g.fill(); g.restore(); }
  return toTexture(c, { srgb: false });
}

export function wheelLabel(text, gear, px = 512) {
  const c = canvas(px), g = c.getContext('2d'), half = gear.root, u = px / (2 * half);
  g.translate(px / 2, px / 2); g.fillStyle = '#fff';
  const size = 0.040 * u, r = (gear.root - 0.0275) * u;
  const fit = Math.max(1, Math.floor((TAU * r) / (size * 0.78 * (text.length + 4))));
  for (let i = 0; i < fit; i++) arcText(g, text.toUpperCase(), r, (i / fit) * TAU, size, { spacing: 0.14, weight: 600 });
  return toTexture(c, { srgb: false, aniso: 8 });
}

// One tile of the engraving on the inner wall. It goes round the dial eight times.
export function wallPrint() {
  const c = canvas(1024, 128), g = c.getContext('2d'); g.fillStyle = '#fff';
  spaced(g, 'VIDHAN MERTIYA', 440, 66, 82, 0.16, '500 82px Jost'); g.lineWidth = 8; g.strokeStyle = '#fff'; for (const p of [[934, 96, 934, 36, 968, 88, 1002, 36, 1002, 96], [950, 32, 968, 60, 986, 32]]) { g.beginPath(); for (let i = 0; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.stroke(); }
  const t = toTexture(c, { srgb: false }); t.wrapS = THREE.RepeatWrapping; return t;
}
