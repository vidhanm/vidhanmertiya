// A first-person room, built the way a 1997 console did it: 64-pixel textures, light baked into the vertices, fog.
import * as THREE from 'three';
import { PROJECTS } from './data.js';
const TAU = Math.PI * 2;

const LIGHTS = [
  { p: [0, 2.85, 1.4], c: [1.0, 0.86, 0.62], k: 0.55 }, { p: [0, 2.85, -3.6], c: [1.0, 0.84, 0.58], k: 0.5 },
  { p: [0, 1.35, -5.0], c: [0.25, 0.62, 0.95], k: 1.6 }, { p: [-3.1, 1.2, -2.2], c: [0.12, 0.85, 0.42], k: 1.5 },
  { p: [3.7, 2.3, -0.6], c: [1.1, 0.12, 0.08], k: 1.4 },
];
const AMBIENT = [0.055, 0.065, 0.085];
function bake(p, n) {
  const o = [...AMBIENT];
  for (const l of LIGHTS) {
    const d = [l.p[0] - p[0], l.p[1] - p[1], l.p[2] - p[2]], q = d[0] ** 2 + d[1] ** 2 + d[2] ** 2, m = Math.sqrt(q) || 1;
    const lam = Math.max(0.06, (d[0] * n[0] + d[1] * n[1] + d[2] * n[2]) / m) / (1 + l.k * q) * 2.3;
    for (let i = 0; i < 3; i++) o[i] += l.c[i] * lam;
  }
  const corner = Math.min(1, 0.55 + 0.45 * Math.min(1, p[1] / 0.7)); return o.map((x) => x * corner);
}

const tex = (draw, w = 64, h = 64) => {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.generateMipmaps = false; t.minFilter = t.magFilter = THREE.LinearFilter; return t;
};
const speck = (g, w, h, base, amp, n = 900) => { g.fillStyle = base; g.fillRect(0, 0, w, h); for (let i = 0; i < n; i++) { g.fillStyle = Math.random() > 0.5 ? `rgba(255,255,255,${Math.random() * amp})` : `rgba(0,0,0,${Math.random() * amp})`; g.fillRect((Math.random() * w) | 0, (Math.random() * h) | 0, 1 + ((Math.random() * 2) | 0), 1); } };

const TEX = {
  wall: (g, w, h) => { speck(g, w, h, '#8d8f8a', 0.16); g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(0, 0, w, 1); g.fillRect(0, 0, 1, h); g.fillStyle = 'rgba(255,255,255,.2)'; g.fillRect(1, 1, w, 1); g.fillStyle = '#4a4c4a'; for (const [x, y] of [[5, 5], [58, 5], [5, 58], [58, 58]]) g.fillRect(x, y, 2, 2); },
  stripe: (g, w, h) => { speck(g, w, h, '#c9a227', 0.12); g.fillStyle = '#16171a'; for (let i = -2; i < 5; i++) { g.beginPath(); g.moveTo(i * 22, h); g.lineTo(i * 22 + 11, h); g.lineTo(i * 22 + 43, 0); g.lineTo(i * 22 + 32, 0); g.fill(); } },
  floor: (g, w, h) => { speck(g, w, h, '#5a5d63', 0.2); g.fillStyle = 'rgba(0,0,0,.5)'; for (let i = 0; i < 64; i += 32) { g.fillRect(i, 0, 1, h); g.fillRect(0, i, w, 1); } g.fillStyle = 'rgba(255,255,255,.08)'; g.fillRect(1, 1, 31, 31); g.fillRect(33, 33, 31, 31); },
  ceil: (g, w, h) => { speck(g, w, h, '#4b4e55', 0.12); g.fillStyle = 'rgba(0,0,0,.5)'; g.fillRect(0, 0, w, 3); g.fillRect(0, 0, 3, h); },
  crate: (g, w, h) => { speck(g, w, h, '#6f7a4c', 0.18); g.strokeStyle = '#3b4128'; g.lineWidth = 5; g.strokeRect(2, 2, 60, 60); g.fillStyle = '#e4e0cb'; g.font = 'bold 22px Jost'; g.textAlign = 'center'; g.fillText('VM', 32, 34); g.font = 'bold 9px Jost'; g.fillText('HANDLE', 32, 45); g.fillText('WITH CARE', 32, 54); },
  metal: (g, w, h) => { speck(g, w, h, '#6d7078', 0.12); for (let i = 0; i < h; i += 8) { g.fillStyle = 'rgba(0,0,0,.28)'; g.fillRect(0, i, w, 1); g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(0, i + 1, w, 1); } },
  door: (g, w, h) => { speck(g, w, h, '#50647a', 0.12); g.strokeStyle = '#26313d'; g.lineWidth = 3; g.strokeRect(4, 4, 56, 56); g.fillStyle = '#1a222b'; g.fillRect(14, 10, 36, 14); g.fillStyle = '#d7e4ee'; g.font = 'bold 10px Jost'; g.textAlign = 'center'; g.fillText('BLOG', 32, 44); g.fillStyle = '#d33'; g.fillRect(50, 34, 4, 8); },
  wood: (g, w, h) => { speck(g, w, h, '#6a4527', 0.14); g.fillStyle = 'rgba(0,0,0,.2)'; for (let i = 0; i < h; i += 7) g.fillRect(0, i, w, 1); },
  plastic: (g, w, h) => speck(g, w, h, '#b9b29c', 0.08),
  rack: (g, w, h) => { speck(g, w, h, '#22252b', 0.1); for (let y = 4; y < 62; y += 10) { g.fillStyle = '#383c45'; g.fillRect(4, y, 56, 7); g.fillStyle = '#0b0c0e'; for (let x = 24; x < 58; x += 4) g.fillRect(x, y + 2, 2, 3); } },
  poster1: (g, w, h) => { g.fillStyle = '#d8402a'; g.fillRect(0, 0, w, h); g.fillStyle = '#f3e3c0'; g.beginPath(); g.arc(32, 26, 15, 0, TAU); g.fill(); g.fillStyle = '#17120f'; g.beginPath(); g.moveTo(20, 64); g.lineTo(29, 26); g.lineTo(35, 26); g.lineTo(44, 64); g.fill(); g.beginPath(); g.arc(32, 22, 5, 0, TAU); g.fill(); g.fillStyle = '#f3e3c0'; g.font = 'bold 9px Jost'; g.textAlign = 'center'; g.fillText('PRODUCT', 32, 53); g.fillText('MARKET FIT', 32, 61); },
  poster2: (g, w, h) => { g.fillStyle = '#eceae4'; g.fillRect(0, 0, w, h); g.fillStyle = '#111'; g.beginPath(); g.arc(32, 27, 12, 0, TAU); g.fill(); g.fillStyle = '#eceae4'; g.font = 'bold 15px Jost'; g.textAlign = 'center'; g.fillText('1', 32, 32); g.fillStyle = '#111'; g.font = 'bold 9px Jost'; g.fillText('MORE', 32, 51); g.fillText('THING', 32, 60); },
};

// The emblem on the dial: an octopus, a nod to the villains. Its arms are strokes that get thinner toward a curled tip.
function octopus(g) {
  const ARMS = [[2.2, 10, 8, 9.5, 14.5, 9, 13.6, 4.6, 10.6, 6.2], [2.2, 11, 7, 13.5, 13.5, 15, 15.6, 11.4, 12.4, 11.2], [1.6, 11.5, 4.5, 15.5, 8.5, 19.5, 12.2, 17.6, 9.6, 15.6], [0.7, 12, 1.2, 16, 2.2, 20.5, 5.8, 19.6, 4.4, 17.2]];
  const at = (t, a, b, c, d) => (1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t * t * c + t ** 3 * d;
  g.fillStyle = '#e8ead8'; g.beginPath(); g.ellipse(0, 6.4, 3.9, 4.6, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(0, 11, 3, 2.6, 0, 0, 7); g.fill();
  for (const s of [-1, 1]) for (const [x0, y0, x1, y1, x2, y2, x3, y3, x4, y4] of ARMS) for (let i = 0; i <= 60; i++) {
    const t = i / 60, u = t < 0.7 ? t / 0.7 : 1, v = t < 0.7 ? 0 : (t - 0.7) / 0.3, x = at(u, x0, x1, x2, x3), y = at(u, y0, y1, y2, y3); g.beginPath(); g.arc(s * (x + (x4 - x3) * v), y + (y4 - y3) * v, 1.25 - 0.75 * t, 0, 7); g.fill();
  }
  g.fillStyle = '#0d2f86'; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * 1.55, 9, 1.05, 0.7, s * 0.5, 0, 7); g.fill(); }
}

export function createLevel() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x05070a); scene.fog = new THREE.Fog(0x05070a, 4, 15);
  const camera = new THREE.PerspectiveCamera(60, 1, 0.02, 40); scene.add(camera);
  const buckets = {}, solids = [];
  // Walls of quads. Each quad is cut into half-metre cells so that the baked light has somewhere to live.
  function quad(tx, o, u, v, n, scale = 1, light = 1, tint = [1, 1, 1]) {
    const b = (buckets[tx] ||= { p: [], c: [], t: [], i: [] }), lu = Math.hypot(...u), lv = Math.hypot(...v), nu = Math.max(1, Math.round(lu / 0.5)), nv = Math.max(1, Math.round(lv / 0.5)), s0 = b.p.length / 3;
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
      const a = i / nu, e = j / nv, p = [0, 1, 2].map((k) => o[k] + u[k] * a + v[k] * e), c = light === 'lit' ? tint : bake(p, n).map((x, k) => x * light * tint[k]);
      b.p.push(...p); b.c.push(...c); b.t.push(scale ? a * lu / scale : a, scale ? e * lv / scale : e);
    }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const q = s0 + j * (nu + 1) + i; b.i.push(q, q + 1, q + nu + 2, q, q + nu + 2, q + nu + 1); }
  }
  function box(tx, x, y, z, w, h, d, { solid = true, scale = 1, faces = {}, light = 1, tint } = {}) {
    const X = x - w / 2, Z = z - d / 2, f = (k) => faces[k] || tx, sc = (k) => (faces[k] ? 0 : scale);
    quad(f('front'), [X, y, Z + d], [w, 0, 0], [0, h, 0], [0, 0, 1], sc('front'), light, tint); quad(f('back'), [X + w, y, Z], [-w, 0, 0], [0, h, 0], [0, 0, -1], sc('back'), light, tint);
    quad(f('left'), [X, y, Z], [0, 0, d], [0, h, 0], [-1, 0, 0], sc('left'), light, tint); quad(f('right'), [X + w, y, Z + d], [0, 0, -d], [0, h, 0], [1, 0, 0], sc('right'), light, tint);
    quad(f('top'), [X, y + h, Z + d], [w, 0, 0], [0, 0, -d], [0, 1, 0], sc('top'), light, tint); quad(f('bottom'), [X, y, Z], [w, 0, 0], [0, 0, d], [0, -1, 0], sc('bottom'), light, tint);
    if (solid) solids.push([X - 0.32, X + w + 0.32, Z - 0.32, Z + d + 0.32]);
  }
  const X = 4, Z0 = -6, Z1 = 4.5, H = 3;
  quad('floor', [-X, 0, Z1], [2 * X, 0, 0], [0, 0, Z0 - Z1], [0, 1, 0]); quad('ceil', [-X, H, Z0], [2 * X, 0, 0], [0, 0, Z1 - Z0], [0, -1, 0], 1.3);
  quad('wall', [-X, 0, Z0], [2 * X, 0, 0], [0, H, 0], [0, 0, 1], 1.5); quad('wall', [X, 0, Z1], [-2 * X, 0, 0], [0, H, 0], [0, 0, -1], 1.5);
  quad('wall', [-X, 0, Z1], [0, 0, Z0 - Z1], [0, H, 0], [1, 0, 0], 1.5); quad('wall', [X, 0, Z0], [0, 0, Z1 - Z0], [0, H, 0], [-1, 0, 0], 1.5);
  for (const z of [-3.2, 0.6]) for (const s of [-1, 1]) box('metal', s * 3.8, 0, z, 0.42, H, 0.42, { scale: 0.8 });
  box('metal', 0, 2.72, -3.2, 8, 0.28, 0.42, { solid: false }); box('metal', 0, 2.72, 0.6, 8, 0.28, 0.42, { solid: false });
  for (const z of [1.9, -1.3, -4.4]) box('plastic', 0, 2.9, z, 1.9, 0.07, 0.3, { solid: false, light: 'lit', tint: [1.9, 1.75, 1.4] });
  box('wood', 0, 0.74, -5.1, 3.9, 0.07, 1.0, { scale: 1 }); for (const x of [-1.8, 1.8]) box('metal', x, 0, -5.1, 0.12, 0.74, 0.9, { solid: false });
  for (const [x, z, r] of [[2.95, -1.3, 0], [3.0, -2.35, 0]]) box('crate', x, 0, z, 0.95, 0.95, 0.95, { scale: 0.95 });
  box('crate', 2.95, 0.95, -1.75, 0.8, 0.8, 0.8, { solid: false, scale: 0.8 }); box('crate', -3.1, 0, 2.6, 1.1, 1.1, 1.1, { scale: 1.1 });
  for (let i = 0; i < 3; i++) box('metal', -3.45, 0, -1.3 - i * 0.92, 0.8, 2.1, 0.86, { faces: { right: 'rack' }, scale: 0.8 });
  quad('door', [X - 0.02, 0, -0.2], [0, 0, 1.3], [0, 2.3, 0], [-1, 0, 0], 0, 1.5); quad('stripe', [X - 0.03, 2.32, -0.3], [0, 0, 1.5], [0, 0.18, 0], [-1, 0, 0], 0.4, 1.4);
  quad('poster1', [-X + 0.03, 0.95, 1.5], [0, 0, -1.0], [0, 1.4, 0], [1, 0, 0], 0, 2.0); quad('poster2', [X - 0.03, 0.95, 1.9], [0, 0, 1.0], [0, 1.4, 0], [-1, 0, 0], 0, 1.8);
  quad('stripe', [-X, 0.005, -4.1], [8, 0, 0], [0, 0, -0.16], [0, 1, 0], 0.4, 1.1);

  for (const [k, b] of Object.entries(buckets)) {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(b.c, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(b.t, 2)); g.setIndex(b.i);
    scene.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: tex(TEX[k]), vertexColors: true, side: THREE.DoubleSide })));
  }

  // ---- things that move: screens, the map of the world, rack lamps ----
  const live = [];
  const screen = (w, h, cw, ch, pos, rotY, draw) => {
    const t = tex(() => {}, cw, ch), g = t.image.getContext('2d'), m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, fog: false, color: new THREE.Color(1.7, 1.7, 1.7) }));
    m.position.set(...pos); m.rotation.y = rotY; scene.add(m); live.push((n) => { draw(g, cw, ch, n); t.needsUpdate = true; });
  };
  [-1.25, 0, 1.25].forEach((x, k) => {
    const r = -x * 0.22, grp = new THREE.Group(); grp.position.set(x, 0.81, -5.15); grp.rotation.y = r; scene.add(grp);
    const shell = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.76, 0.62), new THREE.MeshBasicMaterial({ color: 0x4e4b42 })); shell.position.set(0, 0.42, -0.06); grp.add(shell);
    const face = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.82, 0.08), new THREE.MeshBasicMaterial({ color: 0x7d7867 })); face.position.set(0, 0.42, 0.25); grp.add(face);
    const f = new THREE.Vector3(0, 0.43, 0.296).applyAxisAngle(new THREE.Vector3(0, 1, 0), r).add(grp.position);
    screen(0.8, 0.62, 80, 62, [f.x, f.y, f.z], r, (g, w, h, n) => {
      g.fillStyle = ['#04140a', '#050f1c', '#160a04'][k]; g.fillRect(0, 0, w, h); const c = ['#46ff8e', '#7cc8ff', '#ffb04a'][k]; g.fillStyle = c; g.font = 'bold 9px Jost'; g.textAlign = 'left';
      if (k === 1) { g.font = 'bold 15px Jost'; g.textAlign = 'center'; g.fillText('VIDHAN', 40, 25); g.font = 'bold 9px Jost'; g.fillText('MERTIYA', 40, 36); if (n % 2) g.fillRect(28, 45, 24, 3); }
      else if (k === 0) for (let i = 0; i < 6; i++) g.fillText(PROJECTS[(i + (n >> 1)) % PROJECTS.length].name.toUpperCase().slice(0, 14), 4, 10 + i * 9.4);
      else { g.beginPath(); for (let i = 0; i < w; i++) { const y = 31 + Math.sin((i + n * 5) * 0.23) * 13 * Math.sin((i + n) * 0.06); i ? g.lineTo(i, y) : g.moveTo(i, y); } g.strokeStyle = c; g.stroke(); g.fillText('EVALS', 4, 57); }
      g.fillStyle = 'rgba(0,0,0,.28)'; for (let y = 0; y < h; y += 2) g.fillRect(0, y, w, 1);
    });
  });
  screen(3.6, 1.25, 180, 62, [0, 2.12, -5.96], 0, (g, w, h, n) => { // a world map made of dots, with a lamp on India
    g.fillStyle = '#06121c'; g.fillRect(0, 0, w, h); g.fillStyle = '#2f86a8';
    const land = [[8, 8, 40, 20], [20, 24, 18, 10], [34, 34, 18, 24], [78, 9, 24, 14], [80, 24, 28, 26], [100, 8, 58, 18], [112, 24, 12, 13], [130, 22, 22, 14], [142, 42, 20, 11]];
    for (const [x, y, a, b] of land) for (let i = 0; i < a; i += 3) for (let j = 0; j < b; j += 3) { const u = (i / a - 0.5) * 2, v = (j / b - 0.5) * 2; if (u * u + v * v < 0.92 + 0.3 * Math.sin(i * 7.1 + j * 3.3)) g.fillRect(x + i, y + j, 2, 2); }
    g.fillStyle = n % 2 ? '#ff4a2e' : '#7a1c10'; g.fillRect(116, 28, 5, 5); g.fillStyle = '#ffd9b0'; g.font = 'bold 8px Jost'; g.fillText('INDIA', 124, 40);
  });
  const lampG = new THREE.PlaneGeometry(0.035, 0.035), lamps = [];
  for (let i = 0; i < 40; i++) { const m = new THREE.Mesh(lampG, new THREE.MeshBasicMaterial({ color: [0x39ff88, 0xffb02e, 0x39ff88, 0xff3b28][i % 4] })); m.position.set(-3.04, 0.3 + Math.random() * 1.6, -0.95 - Math.random() * 2.5); m.rotation.y = Math.PI / 2; m.userData.r = Math.random() * 7; scene.add(m); lamps.push(m); }
  const beacon = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), new THREE.MeshBasicMaterial({ color: 0xff2a18 })); beacon.position.set(3.85, 2.68, 0.45); scene.add(beacon);

  // ---- the arm and the watch, a few hundred triangles ----
  const L = new THREE.Vector3(-0.35, 0.75, 0.65).normalize();
  const flat = (geo, color) => {
    const g = geo.index ? geo.toNonIndexed() : geo; g.computeVertexNormals(); const n = g.attributes.normal, c = new Float32Array(n.count * 3), k = new THREE.Color(color), v = new THREE.Vector3();
    for (let i = 0; i < n.count; i++) { const s = 0.26 + 0.95 * Math.max(0, v.fromBufferAttribute(n, i).dot(L)); c.set([k.r * s, k.g * s, k.b * s], i * 3); }
    g.setAttribute('color', new THREE.BufferAttribute(c, 3)); return new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, fog: false }));
  };
  const loft = (secs, sides, color) => { // sections along X: [x, half height, half depth, z]
    const p = [], idx = []; secs.forEach(([x, ry, rz, z = 0]) => { for (let i = 0; i < sides; i++) { const a = (i + 0.5) / sides * TAU; p.push(x, Math.cos(a) * ry, z + Math.sin(a) * rz); } });
    for (let j = 0; j < secs.length - 1; j++) for (let i = 0; i < sides; i++) { const a = j * sides + i, b = j * sides + (i + 1) % sides; idx.push(a, b, b + sides, a, b + sides, a + sides); }
    for (const [j, f] of [[0, 1], [secs.length - 1, -1]]) for (let i = 1; i < sides - 1; i++) { const s = j * sides; f > 0 ? idx.push(s, s + i + 1, s + i) : idx.push(s, s + i, s + i + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(idx); const m = flat(g, color); m.material.side = THREE.DoubleSide; return m;
  };
  const arm = new THREE.Group(); camera.add(arm);
  const skin = 0xb87a52;
  arm.add(loft([[-14, 2.6, 2.2, -1.9], [-6, 1.95, 1.7, -1.5], [-2.0, 1.5, 1.25, -1.25], [-1.75, 1.52, 1.28, -1.25]], 7, 0x1b1d26), loft([[-1.8, 1.38, 1.14, -1.22], [-1.32, 1.36, 1.12, -1.22]], 8, 0xe9e9ee));
  arm.add(loft([[-1.5, 1.02, 0.82, -1.1], [0, 0.98, 0.78, -1.08], [1.3, 1.08, 0.78, -1.05], [2.3, 1.38, 0.74, -1.0], [3.3, 1.46, 0.66, -0.98], [3.9, 1.34, 0.6, -1.08]], 8, skin));
  [[0.98, 0.0], [0.33, 0.12], [-0.33, 0.1], [-0.96, -0.08]].forEach(([y, o]) => { const f = loft([[3.7, 0.33, 0.36, -1.0], [4.7 + o, 0.31, 0.33, -1.12], [5.2 + o, 0.28, 0.3, -1.6], [5.1 + o, 0.24, 0.26, -2.2]], 5, skin); f.position.y = y; arm.add(f); });
  const th = loft([[1.7, 0.42, 0.42, -0.95], [2.8, 0.36, 0.38, -0.8], [3.9, 0.28, 0.3, -0.85]], 5, skin); th.position.y = -1.32; th.rotation.z = -0.12; arm.add(th);
  const w = new THREE.Group(); arm.add(w);
  const disc = (r0, r1, h, z, c, n = 12) => { const g = new THREE.CylinderGeometry(r1, r0, h, n); g.rotateX(Math.PI / 2); g.translate(0, 0, z); return flat(g, c); };
  w.add(disc(0.94, 0.94, 0.42, -0.12, 0x9a9da6), disc(1.0, 0.97, 0.14, 0.14, 0xb9bcc6), disc(0.955, 0.93, 0.03, 0.22, 0x0a1024));
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const g = new THREE.BoxGeometry(0.98 - i * 0.03, 0.3, 0.16), a = 0.28 + i * 0.42; g.rotateX(-s * a); g.translate(0, s * (0.98 + i * 0.21), -0.12 - i * i * 0.09 - i * 0.06); w.add(flat(g, i % 2 ? 0x8d9098 : 0xa8abb4)); }
  { const g = new THREE.CylinderGeometry(0.15, 0.15, 0.2, 7); g.rotateZ(Math.PI / 2); const crown = flat(g, 0xc9ccd4); crown.position.set(1.06, 0, -0.04); w.add(crown); w.userData.crown = crown; }
  const face = new THREE.Mesh(new THREE.CircleGeometry(0.77, 12), new THREE.MeshBasicMaterial({ fog: false, map: tex((g, W) => {
    g.fillStyle = '#0d2f86'; g.fillRect(0, 0, W, W); g.translate(W / 2, W / 2); g.scale(W / 64, W / 64); g.fillStyle = '#e8ead8'; for (let i = 0; i < 12; i++) { g.save(); g.rotate(i / 12 * TAU); g.fillRect(-2, -28, 4, i % 3 ? 4 : 8); g.restore(); } g.translate(0, 2.3); g.scale(0.84, 0.84); octopus(g); }, 192, 192) }));
  face.position.z = 0.245; w.add(face);
  for (const [len, wd, a, c] of [[0.42, 0.09, 0.97, 0xeeeee0], [0.64, 0.07, -0.95, 0xeeeee0]]) { const h = new THREE.Mesh(new THREE.PlaneGeometry(wd, len).translate(0, len / 2 - 0.05, 0), new THREE.MeshBasicMaterial({ color: c, fog: false })); h.rotation.z = a; h.position.z = 0.26; w.add(h); }

  // ---- the display, 320 by 240 like the console ----
  const hudT = tex(() => {}, 640, 480), hg = hudT.image.getContext('2d'); hudT.magFilter = THREE.NearestFilter;
  const hud = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: hudT, transparent: true, depthTest: false, fog: false })); hud.renderOrder = 50; hud.position.z = -0.1; camera.add(hud);
  let hudKey = '';
  function setHud(lines, on) {
    const key = JSON.stringify([lines, on]); if (key === hudKey) return; hudKey = key; hg.clearRect(0, 0, 640, 480); if (!on) { hudT.needsUpdate = true; return; }
    for (const [text, x, y, size, color, align = 'center'] of lines) { hg.font = `700 ${size}px Jost`; hg.textAlign = align; hg.fillStyle = 'rgba(0,0,0,.75)'; hg.fillText(text, x + 3, y + 3); hg.fillStyle = color; hg.fillText(text, x, y); } hudT.needsUpdate = true;
  }

  const eye = new THREE.Vector3(0.55, 1.62, 3.3), look = { yaw: 0.10, pitch: -0.05 }, vel = new THREE.Vector2(); let walk = 0, beat = -1;
  const ARM = 0.205;
  return {
    scene, camera, arm, setHud,
    turn(dx, dy) { look.yaw += dx; look.pitch = Math.max(-0.7, Math.min(0.6, look.pitch + dy)); },
    // raise: 0 = arm down, 1 = the watch fills the view. `fit` is the height of the watch in the frame (0..1).
    update(dt, time, keys, raise, fit, crown) {
      const f = (keys.has('up') ? 1 : 0) - (keys.has('down') ? 1 : 0), s = (keys.has('right') ? 1 : 0) - (keys.has('left') ? 1 : 0), free = raise < 0.02 ? 1 : 0, k = 1 - Math.exp(-dt * 9);
      vel.x += ((-Math.sin(look.yaw) * f + Math.cos(look.yaw) * s) * 2.7 * free - vel.x) * k; vel.y += ((-Math.cos(look.yaw) * f - Math.sin(look.yaw) * s) * 2.7 * free - vel.y) * k;
      const blocked = (x, z) => Math.abs(x) > 3.6 || z < -5.4 || z > 4.1 || solids.some(([a, b, c, d]) => x > a && x < b && z > c && z < d);
      if (!blocked(eye.x + vel.x * dt, eye.z)) eye.x += vel.x * dt; if (!blocked(eye.x, eye.z + vel.y * dt)) eye.z += vel.y * dt;
      const v = vel.length(); walk += v * dt * 3.3;
      camera.position.set(eye.x, eye.y + Math.sin(walk * 2) * 0.035 * Math.min(1, v) + Math.sin(time * 1.1) * 0.008, eye.z);
      camera.rotation.set(look.pitch - raise * 0.16, look.yaw + Math.sin(time * 0.35) * 0.012, Math.cos(walk) * 0.006 * Math.min(1, v), 'YXZ');
      const t2 = Math.tan((camera.fov * Math.PI) / 360), z = ARM / (t2 * fit), r = raise;
      arm.visible = r > 0.001; arm.scale.setScalar(ARM); arm.position.set(-0.55 * (1 - r), -1.05 * (1 - r) ** 1.3, -z - 0.12 * (1 - r)); arm.rotation.set(-0.9 * (1 - r), 0.55 * (1 - r), 0.75 * (1 - r));
      w.userData.crown.position.x = 1.06 + crown * 0.12;
      const hz = 0.1 * t2 * 2; hud.scale.set(hz * Math.min(camera.aspect, 4 / 3), hz * Math.min(1, camera.aspect / (4 / 3)), 1); hud.position.y = camera.aspect < 1 ? -hz * 0.22 : 0;
      const n = Math.floor(time * 2); if (n !== beat) { beat = n; live.forEach((d) => d(n)); }
      for (const m of lamps) m.visible = Math.sin(time * 5 + m.userData.r * 9) > -0.2; beacon.scale.setScalar(0.8 + 0.35 * Math.sin(time * 6)); beacon.rotation.y = time * 3;
    },
  };
}
