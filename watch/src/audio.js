// An original score for a watch: a spy bass under a santoor, in D harmonic minor, locked to the tick.
// 120 BPM makes one tick every two beats, so the second hand is the metronome.
const STEP = 0.125, BAR = 16, LOOP = 8;
const hz = (m) => 440 * 2 ** ((m - 69) / 12);
const CHORDS = [[38, [53, 57, 60, 64]], [34, [53, 57, 58, 62]], [31, [53, 58, 62, 64]], [33, [55, 58, 61, 64]]];
const BASS = [[0, 0, 0.42, 1], [6, 12, 0.10, 0.6], [8, 0, 0.22, 0.85], [11, 7, 0.12, 0.7], [14, 10, 0.14, 0.75]];
const LEAD = [
  [[0, 74, 1], [3, 77, 0.8], [6, 76, 0.9], [10, 73, 0.8]], [[0, 74, 0.9], [8, 69, 0.6]],
  [[0, 70, 1], [3, 74, 0.7], [6, 77, 0.9], [10, 76, 0.7]], [[0, 74, 0.8], [6, 72, 0.6], [8, 70, 0.7]],
  [[0, 79, 1], [3, 77, 0.8], [6, 74, 0.9], [10, 70, 0.7]], [[2, 69, 0.6], [6, 70, 0.7], [10, 74, 0.8]],
  [[0, 73, 1], [3, 76, 0.8], [6, 79, 0.9], [10, 82, 1]], [[0, 81, 1], [1, 81, 0.5], [2, 81, 0.6], [3, 81, 0.7], [4, 79, 0.9], [8, 76, 0.8], [12, 73, 0.8]],
];
const MIX = {
  hero: { pad: 0.8, bass: 0.8, lead: 0.5, perc: 0.35, cut: 16000 },
  missions: { pad: 0.5, bass: 1, lead: 0.3, perc: 1, cut: 16000 },
  training: { pad: 0.9, bass: 0.45, lead: 0.7, perc: 0.15, cut: 5200 },
  intel: { pad: 0.9, bass: 0.7, lead: 0.5, perc: 0.2, cut: 2600 },
  record: { pad: 0.7, bass: 0.7, lead: 1, perc: 0.5, cut: 16000 },
  offduty: { pad: 1, bass: 0.6, lead: 0.4, perc: 0, cut: 780 },
  contact: { pad: 0.8, bass: 0.5, lead: 0.8, perc: 0.25, cut: 9000 },
  secret: { pad: 1, bass: 0, lead: 0, perc: 0, cut: 1200 },
};

export function buildGraph(ctx) {
  const node = (type, props = {}, to) => { const n = ctx['create' + type](); for (const [k, v] of Object.entries(props)) { if (n[k] instanceof AudioParam) n[k].value = v; else n[k] = v; } if (to) n.connect(to); return n; };
  const limiter = node('DynamicsCompressor', { threshold: -9, knee: 6, ratio: 12, attack: 0.003, release: 0.18 }, ctx.destination);
  const master = node('Gain', { gain: 0.9 }, limiter);
  const music = node('Gain', { gain: 1 }, master);
  const tape = node('Delay', { delayTime: 0 }, music); // a moving delay bends the pitch, like a tape that stops
  const lp = node('BiquadFilter', { type: 'lowpass', frequency: 16000, Q: 0.6 }, tape);
  const sfx = node('Gain', { gain: 0.8 }, master);
  const len = Math.floor(ctx.sampleRate * 2.6), ir = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); let y = 0; for (let i = 0; i < len; i++) { const e = (1 - i / len) ** 3.2; y += (Math.random() * 2 - 1 - y) * (0.25 + 0.6 * e); d[i] = y * e; } }
  const verb = node('Convolver', { buffer: ir }), wet = node('Gain', { gain: 0.55 }); verb.connect(wet); wet.connect(lp);
  const sfxVerb = node('Convolver', { buffer: ir }), sfxWet = node('Gain', { gain: 0.5 }); sfxVerb.connect(sfxWet); sfxWet.connect(master);
  const layer = {}; for (const k of ['pad', 'bass', 'lead', 'perc']) { layer[k] = node('Gain', { gain: 0 }, lp); }
  layer.tick = node('Gain', { gain: 1 }, master);
  const send = (from, amount, to = verb) => { const g = node('Gain', { gain: amount }, to); from.connect(g); };
  send(layer.pad, 0.5); send(layer.lead, 0.7); send(layer.perc, 0.35); send(layer.tick, 0.12, sfxVerb);
  const nb = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); { const d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }

  const env = (t, peak, a, d, to) => { const g = node('Gain', { gain: 0 }, to); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(peak, 0.0002), t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); return g; };
  const osc = (type, f, t, d, to, det = 0) => { const o = node('Oscillator', { type, detune: det }, to); o.frequency.setValueAtTime(f, t); o.start(t); o.stop(t + d); return o; };
  const noise = (t, d, to, rate = 1) => { const s = node('BufferSource', { buffer: nb, loop: true }, to); s.playbackRate.value = rate; s.start(t, Math.random() * 0.5); s.stop(t + d); return s; };

  const v = {
    pad(t, notes, d) {
      const f = node('BiquadFilter', { type: 'lowpass', Q: 1.2 }, layer.pad); f.frequency.setValueAtTime(320, t); f.frequency.linearRampToValueAtTime(1150, t + d * 0.55); f.frequency.linearRampToValueAtTime(360, t + d);
      const g = node('Gain', { gain: 0 }, f); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.036, t + 0.9); g.gain.setValueAtTime(0.036, t + d - 0.3); g.gain.linearRampToValueAtTime(0, t + d + 0.9);
      for (const n of notes) for (const s of [-7, 6]) osc('sawtooth', hz(n), t, d + 1, g, s);
    },
    bass(t, m, d, vel) {
      const g = env(t, 0.34 * vel, 0.006, d + 0.12, layer.bass), f = node('BiquadFilter', { type: 'lowpass', Q: 5 }, g);
      f.frequency.setValueAtTime(900 * vel + 200, t); f.frequency.exponentialRampToValueAtTime(140, t + 0.22);
      osc('sawtooth', hz(m), t, d + 0.3, f); osc('sine', hz(m), t, d + 0.3, g);
    },
    lead(t, m, vel) { // santoor: two hammered courses with inharmonic partials
      for (const [k, dt, a] of [[0, 0, 1], [1, 0.011, 0.6]]) for (const [r, p, d] of [[1, 0.11, 1.5], [2.005, 0.055, 0.8], [3.02, 0.035, 0.45], [5.43, 0.02, 0.16]])
        osc('sine', hz(m) * r, t + dt, d + 0.1, env(t + dt, p * vel * a, 0.0015, d, layer.lead), k ? 7 : -4);
      const h = node('BiquadFilter', { type: 'bandpass', frequency: 3800, Q: 1.4 }, env(t, 0.07 * vel, 0.001, 0.03, layer.lead)); noise(t, 0.05, h);
    },
    kick(t, vel) { const o = osc('sine', 118, t, 0.4, env(t, 0.55 * vel, 0.002, 0.3, layer.perc)); o.frequency.exponentialRampToValueAtTime(42, t + 0.11); },
    rim(t, vel) { const f = node('BiquadFilter', { type: 'bandpass', frequency: 1750, Q: 7 }, env(t, 0.75 * vel, 0.001, 0.07, layer.perc)); noise(t, 0.1, f); },
    shaker(t, vel) { const f = node('BiquadFilter', { type: 'highpass', frequency: 7200 }, env(t, 0.055 * vel, 0.004, 0.045, layer.perc)); noise(t, 0.07, f); },
    anvil(t, vel) { for (const [r, d] of [[1, 1.2], [1.51, 0.9], [2.32, 0.7], [3.87, 0.4]]) osc('triangle', 523 * r, t, d + 0.1, env(t, 0.07 * vel, 0.001, d, layer.perc)); },
    tick(t, tock) { const f = node('BiquadFilter', { type: 'bandpass', frequency: tock ? 3100 : 4300, Q: 4.5 }, env(t, 0.55, 0.0008, 0.022, layer.tick)); noise(t, 0.04, f); osc('sine', tock ? 1450 : 1900, t, 0.03, env(t, 0.05, 0.0008, 0.02, layer.tick)); },
  };
  const step = (n, t) => {
    const s = n % BAR, bar = Math.floor(n / BAR) % LOOP, pair = bar >> 1, [root, chord] = CHORDS[pair];
    if (s === 0 && bar % 2 === 0) v.pad(t, chord, BAR * STEP * 2);
    for (const [at, up, d, vel] of BASS) if (at === s) v.bass(t, root + (up === 10 && pair === 3 ? 4 : up), d, vel);
    for (const [at, m, vel] of LEAD[bar]) if (at === s) v.lead(t, m, vel);
    if (s === 0 || s === 10) v.kick(t, s ? 0.7 : 1);
    if (s === 4 || s === 12) v.rim(t, s === 12 ? 0.9 : 0.6);
    v.shaker(t, s % 4 === 2 ? 1 : 0.45);
    if (s === 12 && bar % 4 === 3) v.anvil(t, 1);
    if (s % 8 === 0) v.tick(t, s === 8);
  };
  return { ctx, master, music, tape, lp, sfx, sfxVerb, layer, env, osc, noise, node, step, v };
}

export function createAudio(phase = () => 0) {
  let G = null, timer = 0, n = 0, next = 0, section = 'hero', muted = localStorage.getItem('watch-muted') === '1', ducked = false, stopped = false, scored = true, track = null;
  const now = () => G.ctx.currentTime;
  const glide = (p, x, tc = 0.35) => { p.cancelScheduledValues(now()); p.setTargetAtTime(x, now(), tc); };
  const level = () => { if (G) glide(G.master.gain, muted || ducked || document.hidden ? 0 : 0.9, 0.08); };
  const mix = (tc) => { const m = MIX[section]; for (const k of ['pad', 'bass', 'lead', 'perc']) glide(G.layer[k].gain, scored ? m[k] : 0, tc); glide(G.lp.frequency, m.cut, tc); if (scored) return; glide(G.lp.frequency, 16000, tc); };
  function pump() {
    if (stopped) return;
    // A hidden tab slows the timer. Skip the beats that are already in the past, and keep the count.
    if (next < now() - 0.1) { const k = Math.ceil((now() - next) / STEP); n += k; next += k * STEP; }
    while (next < now() + 0.18) { G.step(n, next); n++; next += STEP; }
  }
  // `phase` tells how far the second hand is between two ticks (0..1), so that sound and hand agree.
  function align() { const f = phase(); n = 0; next = now() + (f < 0.08 ? 0.05 : 1 - f); }
  document.addEventListener('visibilitychange', level);

  const S = {
    get muted() { return muted; }, get running() { return !!G; }, get stopped() { return stopped; }, get track() { return track; },
    // The visitor hears the real song. The score plays only when the file does not load.
    song(url) { S.unlock(); if (!G || track) return; track = new Audio(url); track.loop = true; track.onplaying = () => { scored = false; mix(0.3); }; track.onerror = () => { scored = true; mix(0.3); }; G.ctx.createMediaElementSource(track).connect(G.node('Gain', { gain: 0.55 }, G.tape)); track.play().catch(() => {}); },
    unlock() { if (!G) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return; G = buildGraph(new C()); G.master.gain.value = muted ? 0 : 0.9; } if (G.ctx.state !== 'running') G.ctx.resume(); },
    play() { S.unlock(); if (!G || timer) return; mix(0.5); align(); timer = setInterval(pump, 40); pump(); },
    section(id) { section = MIX[id] ? id : 'hero'; if (G) mix(0.6); },
    mute(on) { muted = on; localStorage.setItem('watch-muted', on ? '1' : '0'); level(); },
    duck(on) { ducked = on; level(); },
    stop() { // the watch dies: the tape slows down, then silence
      if (!G || stopped) return; stopped = true; setTimeout(() => { if (stopped) track?.pause(); }, 1600); const c = new Float32Array(64), d = 1.5; for (let i = 0; i < 64; i++) c[i] = 0.72 * (i / 63) ** 2;
      G.tape.delayTime.cancelScheduledValues(now()); G.tape.delayTime.setValueCurveAtTime(c, now(), d); G.music.gain.setTargetAtTime(0, now() + d * 0.55, 0.22);
    },
    restart() { if (!G || !stopped) return; stopped = false; track?.play().catch(() => {}); const t = now(); G.tape.delayTime.cancelScheduledValues(t); G.tape.delayTime.setValueAtTime(0, t + 0.02); G.music.gain.cancelScheduledValues(t); G.music.gain.setTargetAtTime(1, t + 0.03, 0.05); align(); },
    // ---- sounds of the object ----
    click(k = 1) { if (!G) return; const t = now(); G.noise(t, 0.03, G.node('BiquadFilter', { type: 'bandpass', frequency: 5200 + Math.random() * 900, Q: 5 }, G.env(t, 0.38 * k, 0.0006, 0.013, G.sfx))); G.osc('sine', 2400, t, 0.02, G.env(t, 0.035 * k, 0.0006, 0.012, G.sfx)); },
    // A button of the stopwatch: the spring gives way, then the lever falls into its notch. The way back is lighter.
    pusher(down) { if (!G) return; const t = now(); for (const [d, f, k] of down ? [[0, 1900, 0.5], [0.028, 3400, 1]] : [[0, 2700, 0.35]]) { G.noise(t + d, 0.05, G.node('BiquadFilter', { type: 'bandpass', frequency: f, Q: 4 }, G.env(t + d, 0.8 * k, 0.0006, 0.018, G.sfx))); G.osc('sine', f * 0.42, t + d, 0.04, G.env(t + d, 0.08 * k, 0.0006, 0.022, G.sfx)); } },
    crown() { if (!G) return; const t = now(); for (const [d, f] of [[0, 2600], [0.055, 1500]]) G.noise(t + d, 0.06, G.node('BiquadFilter', { type: 'bandpass', frequency: f, Q: 3 }, G.env(t + d, 0.9, 0.001, 0.04, G.sfx))); },
    beep(high) { if (!G) return; const t = now(); G.osc('square', high ? 2093 : 1568, t, 0.12, G.env(t, 0.07, 0.002, 0.09, G.sfx)); },
    whoosh(d = 0.7) { if (!G) return; const t = now(), f = G.node('BiquadFilter', { type: 'bandpass', Q: 1.1 }, G.env(t, 0.35, d * 0.5, d * 0.6, G.sfx)); f.frequency.setValueAtTime(240, t); f.frequency.exponentialRampToValueAtTime(2600, t + d * 0.6); f.frequency.exponentialRampToValueAtTime(300, t + d * 1.1); G.noise(t, d * 1.2, f); },
    boom() {
      if (!G) return; const t = now(), o = G.osc('sine', 92, t, 1.8, G.env(t, 1.0, 0.003, 1.5, G.sfx)); o.frequency.exponentialRampToValueAtTime(24, t + 0.9);
      const f = G.node('BiquadFilter', { type: 'lowpass' }, G.env(t, 0.8, 0.002, 0.9, G.sfx)); f.frequency.setValueAtTime(6000, t); f.frequency.exponentialRampToValueAtTime(120, t + 0.7); G.noise(t, 1.2, f);
      for (let i = 0; i < 14; i++) { const d = 0.08 + Math.random() * 1.1, e = G.env(t + d, 0.05 * (1.2 - d), 0.001, 0.5, G.sfx); e.connect(G.sfxVerb); G.osc('sine', 1500 + Math.random() * 5200, t + d, 0.6, e); }
    },
    laser(d) {
      if (!G) return; const t = now(), g = G.node('Gain', { gain: 0 }, G.sfx); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.10, t + 0.05); g.gain.setValueAtTime(0.10, t + d - 0.06); g.gain.linearRampToValueAtTime(0, t + d);
      const f = G.node('BiquadFilter', { type: 'bandpass', frequency: 2100, Q: 1.8 }, g); for (const k of [-9, 0, 11]) G.osc('sawtooth', 466, t, d, f, k);
      const h = G.node('BiquadFilter', { type: 'highpass', frequency: 5200 }, g); G.noise(t, d, h);
    },
    clank() { if (!G) return; const t = now(); for (const [d0, k] of [[0, 1], [0.13, 0.5], [0.21, 0.28]]) for (const [f, d] of [[311, 0.9], [523, 0.7], [847, 0.5], [1423, 0.35], [2291, 0.2]]) { const e = G.env(t + d0, 0.11 * k, 0.001, d, G.sfx); e.connect(G.sfxVerb); G.osc('triangle', f * (1 + d0 * 0.03), t + d0, d + 0.1, e); } },
    generation(i) { if (!G) return; const t = now(); [62, 69, 74, 77, 81].slice(0, i + 1).forEach((m, k) => G.osc(i < 2 ? 'square' : i < 3 ? 'triangle' : 'sine', hz(m), t + k * 0.02, 0.5, G.env(t + k * 0.02, i < 2 ? 0.035 : 0.08, 0.003, 0.35, G.sfx))); },
  };
  return S;
}
