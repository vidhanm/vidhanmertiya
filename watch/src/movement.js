// The movement: how it comes apart, and how it runs. The shapes and the axes come from movement.py.
import * as THREE from 'three';
import { swing } from './movement-materials.js';
import { wheelLabel } from './textures.js';
import { shared } from './materials.js';
import { PROJECTS } from './data.js';
import PLAN from './gears.json';

const TAU = Math.PI * 2, clamp = (x, a, b) => Math.max(a, Math.min(b, x)), smooth = (x) => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
const { at: AT, teeth: Z } = PLAN;

// Each layer: how far it goes along the axis, and when it leaves (0 first, 1 last). A part above never goes less far, or later, than a part below.
const OPEN = {
  crystal: [5.60, 0], bezel: [4.80, 0.08], hands: [4.32, 0.16], dial: [3.90, 0.24],
  chrono_bridge: [2.85, 0.36], regulator: [2.65, 0.40], coupling_lever: [2.52, 0.42], brake: [2.48, 0.44], levers: [2.44, 0.44], click: [2.48, 0.44], click_spring: [2.44, 0.44],
  ratchet: [2.24, 0.50], crown: [2.24, 0.50], t1: [2.20, 0.51], t2: [2.20, 0.51], t3: [2.20, 0.51], chrono: [2.26, 0.50], column: [2.24, 0.50], driver: [2.18, 0.52], coupling: [2.24, 0.50],
  balance_cock: [1.62, 0.60], lever_post: [1.60, 0.60], bridge: [1.50, 0.62], train_bridge: [1.50, 0.62], escape_cock: [1.50, 0.62],
  balance: [0.80, 0.78], second: [0.80, 0.78], fourth: [0.80, 0.78], fork_cock: [0.55, 0.82], third: [0.42, 0.88], escape: [0.42, 0.88], fork: [0.40, 0.88], barrel: [0.36, 0.90], winding: [0.42, 0.89], keyless: [0.20, 0.92],
  mainplate: [-0.35, 1], rotor: [-1.00, 0.8], case: [-1.60, 0.4], caseback: [-2.50, 0],
};
const LATE = 0.34; // the last layer leaves when this part of the way is over
export function travel(name, e) { const [far, when] = OPEN[name]; return far * (smooth((e - LATE * when) / (1 - LATE)) + Math.max(0, e - 1)); }
const SCREW_RISE = 0.26;

// What lies above a project. `off` leaves when the project opens. `lift` leaves only when its wheel comes out.
const TRAIN = ['train_bridge', 'driver', 'coupling', 'coupling_lever'];
const DECK = ['chrono_bridge', 'coupling_lever', 'brake', 'levers', 'click', 'click_spring', 'ratchet', 'crown', 't1', 't2', 't3', 'chrono', 'column', 'coupling', 'lever_post', 'bridge'];
const ABOVE = {
  barrel: { off: DECK, lift: ['second', ...TRAIN] },
  balance: { off: [], lift: ['balance_cock', 'regulator'] },
  crown: { off: [], lift: [] },
  escape: { off: ['escape_cock', 'coupling', 'coupling_lever', 'driver'], lift: ['fourth', 'balance', 'balance_cock', 'regulator', 'train_bridge'] },
  column: { off: [], lift: ['coupling_lever', 'brake'] },
  third: { off: TRAIN, lift: ['second', 'fourth', ...DECK] },
  chrono: { off: [], lift: ['chrono_bridge', 'coupling_lever', 'brake'] },
  fourth: { off: TRAIN, lift: DECK },
  ratchet: { off: [], lift: [] },
  second: { off: TRAIN, lift: DECK },
};
const VIEW = { barrel: 6.0, balance: 5.4, crown: 4.7, escape: 4.4, column: 4.7, third: 5.6, chrono: 5.2, fourth: 5.4, ratchet: 5.4, second: 5.8 }; // distance of the camera

const dir = (a, b) => Math.atan2(AT[b][1] - AT[a][1], AT[b][0] - AT[a][0]);
// The angle of wheel b that puts its gaps on the teeth of wheel a, which stands at angle `x`.
const mesh = (x, za, zb, phi) => phi + Math.PI - TAU * (0.5 - ((phi - x) * za) / TAU) / zb;

const BEATS = 4, SWING = 1.9, LIFT_ANGLE = 0.0873, LEVER = 0.070 / 0.210; // beats in a second, amplitude, half of the stroke of the fork, jewel radius over fork length
const CATCH = PLAN.line - Math.PI / 6 - 0.116;                               // here a tooth rests against the side of a ruby
const RUN = 9, REST = 2.5, TOOTH = TAU / Z.chrono;                          // the chronograph runs, then stops, then runs

export function createMovement({ root, mats, mobile }) {
  const part = (n) => root.getObjectByName(n), base = part('movement'), units = {};
  for (const n of PLAN.units) units[n] = { node: part('u_' + n), z: 0, y: 0, x: 0, away: 0 };

  const gears = PLAN.projects.map((q, i) => {
    const o = part(`gear_${i}`), w = 0.055, r = q.root;
    const label = new THREE.Mesh(new THREE.RingGeometry(r - w, r, 96), new THREE.MeshStandardMaterial({
      color: 0x120c05, roughness: 0.7, transparent: true, alphaMap: wheelLabel(PROJECTS[i].name, q, mobile ? 512 : 1024), depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
    label.position.z = q.face; label.receiveShadow = true; o.add(label);
    const hit = new THREE.Mesh(new THREE.CylinderGeometry(q.r + 0.02, q.r + 0.02, 0.12, 24), new THREE.MeshBasicMaterial({ visible: false }));
    hit.rotation.x = Math.PI / 2; hit.userData = { kind: 'gear', index: i }; o.add(hit);
    return { o, hit, unit: q.unit, base: o.position.clone(), view: VIEW[q.unit], lift: 0 };
  });

  // One drawing of a screw and one of a jewel serve all of them.
  const sets = [], M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), V = new THREE.Vector3(), S = new THREE.Vector3(), UP = new THREE.Vector3(0, 0, 1);
  function set(name, list, material, rise) {
    const src = part(name), protos = src.isMesh ? [src] : src.children.filter((c) => c.isMesh);
    for (const p of protos) { const m = new THREE.InstancedMesh(p.geometry, material(p.userData.src), list.length); m.frustumCulled = false; m.castShadow = m.receiveShadow = true; base.add(m); sets.push({ m, list, rise }); }
  }
  set('proto_screw', PLAN.screws.filter((s) => s.blued), () => mats.blued, SCREW_RISE); set('proto_screw', PLAN.screws.filter((s) => !s.blued), () => mats.steel_polished, SCREW_RISE);
  set('proto_jewel', PLAN.jewels, (src) => mats[src], 0);
  const protos = ['proto_screw', 'proto_jewel'].map(part); for (const p of protos) p.removeFromParent();

  const lifted = (n) => gears.reduce((m, g) => (ABOVE[g.unit].lift.includes(n) ? Math.max(m, g.lift) : m), 0);
  const state = { e: 0, u: 0, t: 0, open: -1 };

  function place(dt) {
    const { e, u } = state, open = gears[state.open]?.unit, apart = 1 - clamp(u, 0, 1);
    for (const [n, q] of Object.entries(units)) {
      const to = open && ABOVE[open].off.includes(n) ? 1 : 0; q.away += (to - q.away) * (1 - Math.exp(-dt * 7)); if (Math.abs(to - q.away) < 0.001) q.away = to;
      // A part in the way rises first, and then leaves over the top of the picture, as the dial does.
      const l = lifted(n), pull = l > 0.3 ? smooth((l - 0.3) / 0.62) : 0, go = q.away * u;
      q.z = travel(n, e) * apart + Math.max(1.7 * smooth(go * 1.6), l * 1.35); q.y = 9 * Math.max(smooth((go - 0.25) / 0.75), pull);
      q.x = n === 'keyless' ? 0.34 * apart * smooth((e - 0.7) / 0.3) : 0; q.node.position.set(q.x, q.y, q.z); q.node.visible = q.y < 8.8;
    }
    shared.uSeat.value = 1 - apart * smooth(e * 1.6);
    const rise = apart * smooth((e - 0.45) / 0.55);
    for (const { m, list, rise: high } of sets) {
      list.forEach((s, i) => {
        const q = units[s.unit], g = s.spin === undefined ? null : gears[s.spin]; let { x, y, a = 0 } = s;
        if (g) { const c = g.base, w = g.o.rotation.z, dx = s.x - c.x, dy = s.y - c.y; x = c.x + dx * Math.cos(w) - dy * Math.sin(w); y = c.y + dx * Math.sin(w) + dy * Math.cos(w); a += w; }
        if (s.unit === 'rotor') { const w = rotor.rotation.z; x = s.x * Math.cos(w) - s.y * Math.sin(w); y = s.x * Math.sin(w) + s.y * Math.cos(w); a += w; }
        V.set(x + q.x, y + q.y, s.z + q.z + (g ? g.lift : 0) + high * rise * (0.6 + 0.4 * s.s)); Q.setFromAxisAngle(UP, a + high * rise * 9); M4.compose(V, Q, S.setScalar(q.node.visible ? s.s : 0)); m.setMatrixAt(i, M4);
      });
      m.instanceMatrix.needsUpdate = true;
    }
  }

  const rotor = part('rotor'), fork = part('fork'), click = part('click'), brake = part('brake'), clutch = part('coupling_lever'), wheels = Object.fromEntries(['t1', 't2', 't3', 'driver', 'coupling', 'auto0', 'auto1', 'auto2', 'auto3'].map((n) => [n, part(n)]));
  const clutchArm = [AT.coupling[0] - clutch.position.x, AT.coupling[1] - clutch.position.y], turn = Object.fromEntries(gears.map((g) => [g.unit, g.o.rotation]));
  const trainAt = (b) => { const s = b * (TAU / 30) + CATCH; return mesh(s, Z.escape_p, Z.fourth, dir('escape', 'fourth')); };
  const chronoAt = (fourth) => mesh(mesh(fourth, Z.driver, Z.coupling, dir('driver', 'coupling')), Z.coupling, Z.chrono, dir('coupling', 'chrono'));

  // `run` is 1 while the watch goes and 0 after a wheel comes out. `second` is the clock of the page, so that the beat falls on its tick.
  function step(dt, run, second) {
    let t = state.t + dt * run; if (run > 0.98 && dt < 0.06) t += (((second - t + 0.5) % 1 + 1) % 1 - 0.5) * Math.min(1, dt * 1.5); state.t = t;
    // The balance swings. Near its middle its jewel carries the fork across, and the fork lets the escape wheel go by half a tooth.
    const b = t * BEATS, n = Math.round(b), theta = SWING * run * Math.sin(Math.PI * b), w = clamp((theta * LEVER) / LIFT_ANGLE, -1, 1), beats = n - 1 + (n % 2 ? 1 - w : 1 + w) / 2;
    turn.balance.z = theta; swing.value = theta; fork.rotation.z = -w * LIFT_ANGLE;
    turn.escape.z = beats * (TAU / 30) + CATCH;
    const fourth = (turn.fourth.z = mesh(turn.escape.z, Z.escape_p, Z.fourth, dir('escape', 'fourth')));
    const third = (turn.third.z = mesh(fourth, Z.fourth_p, Z.third, dir('fourth', 'third'))), second_ = (turn.second.z = mesh(third, Z.third_p, Z.second, dir('third', 'second')));
    turn.barrel.z = mesh(second_, Z.second_p, Z.barrel, dir('second', 'barrel'));

    // The chronograph: the column wheel turns one step, one lever puts the small wheel into mesh, and the other lever stops the large one.
    const lap = Math.floor(t / (RUN + REST)), s = t - lap * (RUN + REST), idle = smooth((s - RUN) / 0.14) * (1 - smooth((s - RUN - REST + 0.14) / 0.14));
    turn.column.z = (lap * 2 + smooth((s - RUN) / 0.14) + smooth((s - RUN - REST + 0.14) / 0.14)) * (TAU / 12);
    clutch.rotation.z = 0.045 * idle; brake.rotation.z = -0.055 * (1 - idle);
    const c = clutch.rotation.z; wheels.coupling.position.x = clutch.position.x + clutchArm[0] * Math.cos(c) - clutchArm[1] * Math.sin(c); wheels.coupling.position.y = clutch.position.y + clutchArm[0] * Math.sin(c) + clutchArm[1] * Math.cos(c);
    wheels.driver.rotation.z = fourth; wheels.coupling.rotation.z = mesh(fourth, Z.driver, Z.coupling, dir('driver', 'coupling'));
    // While it rests the train runs on. It takes up again at the nearest tooth, so the mesh is always true.
    const lost = (k) => Math.round((k * (chronoAt(trainAt(BEATS * REST)) - chronoAt(trainAt(0)))) / TOOTH) * TOOTH, held = chronoAt(trainAt((lap * (RUN + REST) + RUN) * BEATS)) - lost(lap);
    turn.chrono.z = s < RUN ? chronoAt(fourth) - lost(lap) : held + (chronoAt(fourth) - lost(lap + 1) - held) * smooth((s - RUN - REST + 0.14) / 0.14);

    // The rotor swings, and winds the spring through the ratchet wheel. The click falls into each tooth.
    rotor.rotation.z = 0.42 * Math.sin(t * 0.42) + 0.16 * Math.sin(t * 0.97 + 1); const wound = t * 0.10, tooth = (((wound - 2.6) * Z.ratchet) / TAU % 1 + 1) % 1;
    wheels.auto0.rotation.z = rotor.rotation.z; for (const [a, k] of [['auto0', 'auto1'], ['auto1', 'auto2'], ['auto2', 'auto3']]) wheels[k].rotation.z = mesh(wheels[a].rotation.z, Z[a], Z[k], dir(a, k));
    turn.ratchet.z = wound; click.rotation.z = -0.07 * tooth * smooth((1 - tooth) * 8);
    const crown = (turn.crown.z = mesh(wound, Z.ratchet, Z.crown, dir('ratchet', 'crown'))), t1 = (wheels.t1.rotation.z = mesh(crown, Z.crown, Z.t1, dir('crown', 't1'))), t2 = (wheels.t2.rotation.z = mesh(t1, Z.t1, Z.t2, dir('t1', 't2')));
    wheels.t3.rotation.z = mesh(t2, Z.t2, Z.t3, dir('t2', 't3'));
  }

  return {
    gears,
    explode(e, u) { state.e = e; state.u = u; },
    turn(dt, run, second, open) { if (!base.visible) { state.t += dt * run; return; } step(dt, run, second); state.open = open; place(dt); },
  };
}
