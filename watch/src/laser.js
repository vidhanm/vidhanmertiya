// The beam is drawn on one full-screen canvas. The plate is a steel sheet in the page that the beam cuts open.
const TAU = Math.PI * 2;

export function drawPlate(c, name, hole) {
  const w = c.width, h = c.height, g = c.getContext('2d');
  g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, w, h);
  const sh = g.createLinearGradient(0, 0, w, h); [[0, '#a5a9b0'], [0.3, '#6d7178'], [0.52, '#c3c6cc'], [0.75, '#73777e'], [1, '#494c52']].forEach(([s, k]) => sh.addColorStop(s, k));
  g.fillStyle = sh; g.fillRect(0, 0, w, h);
  for (let i = 0; i < h * 1.4; i++) { g.globalAlpha = Math.random() * 0.10; g.fillStyle = Math.random() > 0.5 ? '#fff' : '#000'; g.fillRect(Math.random() * w - w * 0.3, Math.random() * h, w * (0.3 + Math.random()), 1); }
  g.globalAlpha = 1; g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 2; g.strokeRect(1, 1, w - 2, h - 2);
  for (const [x, y] of [[0.035, 0.055], [0.965, 0.055], [0.035, 0.945], [0.965, 0.945]]) {
    const r = h * 0.022, px = x * w, py = y * h; const s = g.createRadialGradient(px - r * 0.4, py - r * 0.4, 0, px, py, r); s.addColorStop(0, '#e9ebee'); s.addColorStop(1, '#4b4e54');
    g.fillStyle = s; g.beginPath(); g.arc(px, py, r, 0, TAU); g.fill(); g.strokeStyle = '#2b2d31'; g.lineWidth = r * 0.28; const a = x * 9 + y * 5; g.beginPath(); g.moveTo(px - Math.cos(a) * r * 0.75, py - Math.sin(a) * r * 0.75); g.lineTo(px + Math.cos(a) * r * 0.75, py + Math.sin(a) * r * 0.75); g.stroke();
  }
  let size = h * 0.17; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `600 ${size}px Jost`; g.letterSpacing = `${size * 0.1}px`;
  const fit = (w * 0.76) / g.measureText(name.toUpperCase()).width; if (fit < 1) { size *= fit; g.font = `600 ${size}px Jost`; g.letterSpacing = `${size * 0.1}px`; }
  const o = size * 0.025; for (const [dx, dy, k] of [[-o, -o, 'rgba(0,0,0,.55)'], [o, o, 'rgba(255,255,255,.55)'], [0, 0, 'rgba(52,55,61,.92)']]) { g.fillStyle = k; g.fillText(name.toUpperCase(), w / 2 + dx + size * 0.05, h / 2 + dy); }
  g.letterSpacing = '0px';
  if (hole) { g.globalCompositeOperation = hole === 'keep' ? 'destination-in' : 'destination-out'; path(g, w, h); g.fillStyle = '#000'; g.fill(); g.globalCompositeOperation = 'source-over'; }
}

const INSET = 0.075;
function path(g, w, h, to = 1) {
  const x = w * INSET * 0.75, y = h * INSET * 1.15, W = w - 2 * x, H = h - 2 * y, r = h * 0.07;
  g.beginPath(); if (to >= 1) { g.roundRect(x, y, W, H, r); return; }
  for (let i = 0, n = Math.ceil(to * 160); i <= n; i++) { const p = along(Math.min(i / 160, to), w, h); i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y); }
}
function along(t, w, h) {
  const x = w * INSET * 0.75, y = h * INSET * 1.15, W = w - 2 * x, H = h - 2 * y, P = 2 * (W + H); let d = (((t + 0.0) % 1) * P);
  if (d < W) return { x: x + d, y }; d -= W; if (d < H) return { x: x + W, y: y + d }; d -= H; if (d < W) return { x: x + W - d, y: y + H }; d -= W; return { x, y: y + H - d };
}

export function createLaser(canvas) {
  const g = canvas.getContext('2d'); let job = null, sparks = [], dpr = 1;
  const size = () => { dpr = Math.min(devicePixelRatio || 1, 2); canvas.width = innerWidth * dpr; canvas.height = innerHeight * dpr; }; size(); addEventListener('resize', size);
  return {
    get busy() { return !!job; },
    cancel() { job = null; sparks = []; g.clearRect(0, 0, canvas.width, canvas.height); },
    cut(frame, seconds) { return new Promise((done) => { job = { frame, seconds, t: 0, done }; }); },
    // `from` is the position of the pip in CSS pixels.
    update(dt, from) {
      if (!job && !sparks.length) return false;
      g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, innerWidth, innerHeight); g.globalCompositeOperation = 'lighter';
      if (job) {
        job.t = Math.min(1, job.t + dt / job.seconds); const b = job.frame.getBoundingClientRect(), p = along(job.t, b.width, b.height), x = b.left + p.x, y = b.top + p.y;
        g.lineCap = 'round'; g.lineJoin = 'round';
        const head = job.t; for (let i = 0; i < 46; i++) { const t0 = head - (i + 1) * 0.007, t1 = head - i * 0.007; if (t1 <= 0) break; const a = along(Math.max(t0, 0), b.width, b.height), c = along(t1, b.width, b.height), k = 1 - i / 46;
          g.strokeStyle = `rgba(255,${Math.floor(60 + 190 * k * k)},${Math.floor(150 * k ** 4)},${k})`; g.lineWidth = 1.5 + 3 * k; g.beginPath(); g.moveTo(b.left + a.x, b.top + a.y); g.lineTo(b.left + c.x, b.top + c.y); g.stroke(); }
        g.globalCompositeOperation = 'source-over'; g.save(); g.translate(b.left, b.top); path(g, b.width, b.height, Math.max(0, head - 0.3)); g.strokeStyle = 'rgba(10,6,4,.85)'; g.lineWidth = 2; if (head > 0.3) g.stroke(); g.restore(); g.globalCompositeOperation = 'lighter';
        const flick = 0.8 + Math.random() * 0.4; for (const [w, c] of [[14, `rgba(255,20,10,${0.10 * flick})`], [6, `rgba(255,30,18,${0.35 * flick})`], [1.8, 'rgba(255,220,210,1)']]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(from.x, from.y); g.lineTo(x, y); g.stroke(); }
        for (const [px, py, r] of [[x, y, 46 * flick], [from.x, from.y, 26 * flick]]) { const s = g.createRadialGradient(px, py, 0, px, py, r); s.addColorStop(0, 'rgba(255,240,225,1)'); s.addColorStop(0.2, 'rgba(255,90,40,.65)'); s.addColorStop(1, 'rgba(255,20,0,0)'); g.fillStyle = s; g.fillRect(px - r, py - r, r * 2, r * 2); }
        for (let i = 0; i < 5; i++) { const a = Math.random() * TAU, v = 90 + Math.random() * 380; sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 140, l: 0.35 + Math.random() * 0.6, t: 0 }); }
        if (job.t >= 1) { const d = job.done; job = null; d(); }
      }
      sparks = sparks.filter((s) => (s.t += dt) < s.l);
      for (const s of sparks) { s.vy += 1300 * dt; const ox = s.x, oy = s.y; s.x += s.vx * dt; s.y += s.vy * dt; const k = 1 - s.t / s.l; g.strokeStyle = `rgba(255,${Math.floor(120 + 120 * k)},${Math.floor(120 * k * k)},${k})`; g.lineWidth = 0.6 + 1.5 * k; g.beginPath(); g.moveTo(ox, oy); g.lineTo(s.x + s.vx * 0.012, s.y + s.vy * 0.012); g.stroke(); }
      if (!job && !sparks.length) g.clearRect(0, 0, innerWidth, innerHeight);
      return true;
    },
  };
}
