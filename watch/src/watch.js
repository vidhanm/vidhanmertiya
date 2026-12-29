import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { buildMaterials, crystalMaterial, fitShadow, shared } from './materials.js';
import { dialPrint, bezelPrint, skyTexture, backPrint, wallPrint } from './textures.js';
import { RECORD } from './data.js';
import { barrierDisc } from './fx.js';
import { createMovement, travel } from './movement.js';
import { movementMaterials } from './movement-materials.js';

const TAU = Math.PI * 2;
const LINEAR = /^(case|bracelet)/;
const FRONT = [/hand_(hour|minute|second|cap)/, /bezel|pip/, /markers|hand_/, /dial|rehaut|day/];
const MAPPED = { dial: 1.5, subdial: 1.5, sky: 0.34, bezel_insert: 1.95 }; // half the width of the drawing for the cheap generations

// Undoes the quantisation and returns plain float geometry in the space of the parent group.
function plain(mesh) {
  const g = mesh.geometry.clone();
  for (const name of ['position', 'normal']) {
    const a = g.attributes[name], out = new Float32Array(a.count * 3);
    for (let i = 0; i < a.count; i++) { out[i * 3] = a.getX(i); out[i * 3 + 1] = a.getY(i); out[i * 3 + 2] = a.getZ(i); }
    g.setAttribute(name, new THREE.BufferAttribute(out, 3));
  }
  const c = g.attributes.color, ao = new Uint8Array(g.attributes.position.count * 4).fill(255); g.deleteAttribute('color');
  if (c) for (let i = 0; i < c.count; i++) { ao[i * 4] = Math.round(c.getX(i) * 255); ao[i * 4 + 1] = Math.round(c.getY(i) * 255); }
  g.setAttribute('ao', new THREE.BufferAttribute(ao, 4, true));
  mesh.updateMatrix(); g.applyMatrix4(mesh.matrix);
  // The loader wraps a part with several materials in a Group, and the scale of the quantisation sits there.
  if (mesh.parent.isGroup) { mesh.parent.updateMatrix(); g.applyMatrix4(mesh.parent.matrix); }
  mesh.position.set(0, 0, 0); mesh.quaternion.identity(); mesh.scale.setScalar(1); mesh.updateMatrix();
  mesh.geometry = g; return g;
}

// Highlights stretch across the brush strokes, so the tangent points across them.
const small = (x, y) => (Math.abs(x) < 0.40 && y < -0.30 ? [x, y + 0.745] : [x - Math.sign(x) * 0.745, y]);
const ACROSS = { linear: () => [1, 0], circular: (x, y) => [x, y], sunray: (x, y) => [-y, x], azurage: small };
function strokes(g, kind) {
  const p = g.attributes.position, n = g.attributes.normal, t = new Float32Array(p.count * 4), N = new THREE.Vector3(), T = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    N.fromBufferAttribute(n, i);
    T.set(...ACROSS[kind](p.getX(i), p.getY(i)), 0);
    T.addScaledVector(N, -T.dot(N)); if (T.lengthSq() < 1e-4) T.set(0, 0, 1).addScaledVector(N, -N.z);
    T.normalize(); t.set([T.x, T.y, T.z, 1], i * 4);
  }
  g.setAttribute('tangent', new THREE.BufferAttribute(t, 4));
}

export async function loadWatch(stage, { mobile }) {
  await Promise.all(['500 40px Jost', '600 40px Jost', 'italic 500 40px "Bodoni Moda"'].map((f) => document.fonts.load(f)));
  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  const gltf = await loader.loadAsync(mobile ? PHONE_URL : MODEL_URL);
  const disc = barrierDisc(await new THREE.TextureLoader().loadAsync('/watch/assets/figure.png'));
  const dialTex = dialPrint(mobile ? 1536 : 3072), bezelTex = bezelPrint(mobile ? 1536 : 4096);
  const mats = { ...buildMaterials({ dialTex, bezelTex, backTex: backPrint(mobile ? 1024 : 2048), wallTex: wallPrint() }), dialPrint: dialTex, bezelPrint: bezelTex };
  const crystal = crystalMaterial(stage.cube), inside = movementMaterials({ mobile });
  const root = gltf.scene.getObjectByName('watch');
  const meshes = [];
  root.traverse((o) => { if (o.isMesh) meshes.push(o); });
  for (const m of meshes) {
    const src = m.material.name, g = plain(m), owner = m.name + ' ' + (m.parent?.name || '');
    const linear = LINEAR.test(m.name) || LINEAR.test(m.parent?.name || '');
    let up = m; while (up.parent && up.name !== 'movement') up = up.parent;
    if (up.name === 'movement') m.material = inside[src];
    else if (src === 'steel_brushed') { m.material = owner.includes('back_ring') ? mats.back_ring : /rehaut/.test(owner) ? mats.wall : linear ? mats.steel_linear : mats.steel_circular; strokes(g, linear ? 'linear' : 'circular'); }
    else if (src === 'crystal') m.material = crystal;
    else if (src === 'back_disc') m.material = disc;
    else if (src === 'lume' && /hand_minute/.test(owner)) m.material = mats.lume_hand;
    else if (src === 'lume' && owner.includes('pip')) m.material = mats.pip;
    else if (src === 'white_gold' && /hand_(project|year)/.test(owner) && !/_dial/.test(owner)) m.material = mats.blued; // dark hands on the silver rings
    else if (src === 'white_gold' && /hand_(hour|minute|second)/.test(owner)) m.material = mats.hand;
    else m.material = mats[src] || mats.steel_polished;
    if (src === 'dial') strokes(g, 'sunray'); if (src === 'subdial') strokes(g, 'azurage');
    if (MAPPED[src]) {
      const p = g.attributes.position, uv = new Float32Array(p.count * 2), half = MAPPED[src];
      for (let i = 0; i < p.count; i++) { uv[i * 2] = p.getX(i) / (2 * half) + 0.5; uv[i * 2 + 1] = p.getY(i) / (2 * half) + 0.5; }
      g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    }
    m.userData.src = src; m.userData.real = m.material;
    // Front parts first: the chip then skips what they hide.
    const layer = FRONT.findIndex((r) => r.test(owner)); m.renderOrder = layer < 0 ? 0 : (layer - FRONT.length) / 10;
    m.castShadow = src !== 'crystal'; m.receiveShadow = src !== 'crystal';
  }
  for (const m of meshes) if (m.parent.isGroup) { m.parent.position.set(0, 0, 0); m.parent.quaternion.identity(); m.parent.scale.setScalar(1); }
  const sheets = meshes.filter((m) => /dial$/.test(m.userData.src));
  const part = (n) => root.getObjectByName(n);
  const P = Object.fromEntries(['case', 'bezel', 'crystal', 'crown', 'valve', 'pusher_start', 'pusher_reset', 'dial', 'hands', 'hand_hour', 'hand_minute', 'hand_second', 'hand_project', 'hand_year', 'day', 'day_dial', 'movement', 'mainplate', 'caseback', 'back_disc', 'bracelet_top', 'bracelet_bottom'].map((n) => [n, part(n)]));
  const rest = {}; for (const [k, o] of Object.entries(P)) rest[k] = o.position.clone();

  const movement = createMovement({ root, mats: inside, mobile }), { gears } = movement;

  const hits = [];
  const addHit = (geo, parent, kind, pos, rot) => {
    const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ visible: false })); m.userData = { kind };
    if (pos) m.position.set(...pos); if (rot) m.rotation.set(...rot); parent.add(m); hits.push(m); return m;
  };
  addHit(new THREE.CylinderGeometry(0.42, 0.42, 0.7, 12), P.crown, 'crown', [2.25, 0, 0], [0, 0, Math.PI / 2]);
  addHit(new THREE.CylinderGeometry(0.32, 0.32, 0.6, 12), P.valve, 'valve', [2.3, 0, 0], [0, 0, Math.PI / 2]);
  const BUTTONS = [['pusher_start', 1], ['pusher_reset', -1]], pressed = { pusher_start: 0, pusher_reset: 0 }; // 1 is fully in
  for (const [k, side] of BUTTONS) addHit(new THREE.SphereGeometry(0.27, 12, 8), P[k], k, [2.27 * 0.875, side * 2.27 * 0.485, 0]);
  // On the Work page the markers at 1, 2, 4 and 5 become the companies, the newest one first.
  const jobs = await Promise.all(RECORD.map(async (r, i) => {
    const hour = [1, 2, 4, 5][i], a = (hour / 12) * TAU, o = new THREE.Group(), img = await new THREE.ImageLoader().loadAsync(`/watch/assets/logos/${r.logo}.png`), c = document.createElement('canvas'); c.width = c.height = 256;
    const g = c.getContext('2d'); g.drawImage(img, 72, 5, 1, 1, 0, 0, 256, 256); g.drawImage(img, 34, 34, 188, 188); const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8;
    const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.150, 0.158, 0.016, 64).rotateX(Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xe8e8ec, metalness: 1, roughness: 0.12 })), face = new THREE.Mesh(new THREE.CircleGeometry(0.139, 64), new THREE.MeshStandardMaterial({ map, roughness: 0.5, emissive: 0xffffff, emissiveMap: map, emissiveIntensity: 0.12 }));
    face.position.z = 0.0085; o.add(rim, face); o.position.set(1.245 * Math.sin(a), 1.245 * Math.cos(a), 0.049); o.scale.setScalar(0.001); o.visible = false; P.dial.add(o);
    const hit = addHit(new THREE.CircleGeometry(0.2, 24), o, 'job', [0, 0, 0.02]); hit.userData.index = i; return { o, face, hour, s: 0, speed: { s: 0 } };
  }));
  addHit(new THREE.RingGeometry(1.56, 2.12, 48), P.bezel, 'bezel', [0, 0, 0.5]);
  addHit(new THREE.CircleGeometry(1.5, 48), P.dial, 'dial', [0, 0, 0.02]);

  // Cheap materials for the console generations that the watch passes through before it becomes real.
  const FLAT = { steel_polished: 0xb9bcc6, steel_brushed: 0x8d9098, dial: 0xffffff, subdial: 0xffffff, sky: 0xffffff, bezel_insert: 0xffffff, lume: 0xe4e8d4, white_gold: 0xd8dae0, red: 0xc41208, gold: 0xf0b04a, moon: 0xe6e8ee };
  const shrink = (img, size, base) => { const c = document.createElement('canvas'); c.width = c.height = size; const g = c.getContext('2d'); g.fillStyle = base; g.fillRect(0, 0, size, size); g.drawImage(img, 0, 0, size, size); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
  const cheap = {};
  function cheapMaterial(src, g) {
    const key = src + g; if (cheap[key]) return cheap[key];
    const o = { color: FLAT[src] ?? 0x777a82 };
    if (src === 'dial' || src === 'subdial') o.map = shrink(mats.dialPrint.image, [0, 96, 256, 1024][g], src === 'dial' ? '#0c2c66' : '#07183a'); if (src === 'sky') o.map = shrink(skyTexture(256), [0, 32, 64, 256][g], '#000'); if (src === 'bezel_insert') o.map = shrink(mats.bezelPrint.image, [0, 128, 384, 1024][g], '#0a1024');
    return (cheap[key] = g === 1 ? new THREE.MeshLambertMaterial({ ...o, flatShading: true }) : g === 2 ? new THREE.MeshPhongMaterial({ ...o, shininess: 60, specular: 0x888888 }) : new THREE.MeshStandardMaterial({ ...o, metalness: /steel|gold|moon/.test(src) ? 1 : 0, roughness: 0.42 }));
  }
  const pipWorld = new THREE.Vector3(); let crystalOn = true;
  return {
    root, P, rest, gears, hits, pressed, jobs, mats, crystal, shared, disc,
    generation(g) { for (const m of meshes) { const { src, real } = m.userData; if (src === 'crystal') m.visible = crystalOn = g > 2; else m.material = g > 3 || src === 'back_disc' ? real : cheapMaterial(src, g); } },
    // e: 0 closed, 1 open. u: 1 clears the view of one wheel, and hangs the bezel above it at (bx, by).
    explode(e, u = 0, bx = 0, by = 0) {
      const at = (k, far = travel(k, e)) => { P[k].position.z = rest[k].z + far; }, low = travel('case', e) * (1 - u) - 0.55 * e * u;
      shared.uClosed.value = Math.max(0, 1 - e * 5);
      // The dial shades its small dials. When the watch opens, it lets the light through to the wheels.
      for (const m of sheets) m.castShadow = e < 0.02;
      P.movement.visible = e > 0.002; // nothing of it shows through the closed dial
      if (!mobile && stage.key) fitShadow(stage.key, 2.45 + e * (3.4 * (1 - u) + 0.35 * u));
      for (const k of ['crystal', 'bezel', 'hands', 'dial']) at(k);
      at('caseback', travel('caseback', e) * (1 - u) - 1.9 * e * u); for (const k of ['case', 'crown', 'valve', 'pusher_start', 'pusher_reset', 'bracelet_top', 'bracelet_bottom']) at(k, low);
      movement.explode(e, u);
      for (const k of ['crystal', 'hands', 'dial']) { P[k].position.y = rest[k].y + u * 9; P[k].visible = u < 0.93 && (k !== 'crystal' || crystalOn); }
      P.bezel.position.set(bx * u, by * u, P.bezel.position.z * (1 - u) + 0.75 * u);
      P.crown.position.x = rest.crown.x + e * 0.5; { const a = P.crown.rotation.x; P.crown.position.y = rest.crown.y - 0.03 * Math.sin(a); P.crown.position.z -= 0.03 * (1 - Math.cos(a)); } // it turns on its own axis, which lies a little below the zero of the case
      for (const [k, side] of BUTTONS) { const p = pressed[k] * 0.05; P[k].position.x = rest[k].x + e * 0.3 - 0.875 * p; P[k].position.y = rest[k].y - side * 0.485 * p; } P.valve.position.x = rest.valve.x - e * 0.43; P.valve.position.y = rest.valve.y + e * 0.25;
      P.bracelet_top.position.y = rest.bracelet_top.y + e * 0.5; P.bracelet_bottom.position.y = rest.bracelet_bottom.y - e * 0.5;
    },
    turnGears: movement.turn,
    setTime(hours, seconds) {
      P.hand_hour.rotation.z = -(hours / 12) * TAU; P.hand_minute.rotation.z = -hours * TAU;
      P.hand_second.rotation.z = -(seconds / 60) * TAU;
      shared.uHands.value.set(P.hand_hour.rotation.z % TAU, P.hand_minute.rotation.z % TAU, P.hand_second.rotation.z % TAU, 0);
    },
    // project: 0 parks the hand at the top, which is also 10. year: 2021 is at the top. hour: 0..24, the sun stands at the top at 12.
    setCounters({ project, year, hour }) {
      P.hand_project.rotation.z = -(project / 10) * TAU; P.hand_year.rotation.z = -((year - 2021) / 6) * TAU; P.day.rotation.z = (0.5 - hour / 24) * TAU;
      shared.uCount.value.set(P.hand_project.rotation.z % TAU, P.hand_year.rotation.z % TAU); shared.uDay.value = P.day.rotation.z % TAU;
    },
    pip() { const a = Math.PI / 3; return pipWorld.set(1.752 * Math.cos(a), 1.752 * Math.sin(a), 0.51).applyMatrix4(P.bezel.matrixWorld); },
  };
}
