import * as THREE from 'three';
import { createStage } from './stage.js';
import { TIER, PHONE, alive, fail, note } from './tier.js';
import { loadWatch } from './watch.js';
import { createLevel } from './level.js';
import { createAudio } from './audio.js';
import { createLaser } from './laser.js';
import { preparePlate } from './plates.js';
import { gradeForHour } from './post.js';
import { bigType, dust, yearRing, gunBarrel } from './fx.js';
import year from './github.json';
import { shared } from './materials.js';
import { SECTIONS, PERSON } from './data.js';
import { STOPS, COUNT, mod, nearest, stopAt, firstOf, bySlug, hourAt, span, skyAt, posFor, projectHour, projectAt } from './journey.js';

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const body = document.body, TAU = Math.PI * 2, SIXTH = TAU / 6, FIRST = firstOf('missions');
const coarse = matchMedia('(pointer: coarse)').matches, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const buzz = (p) => { if (navigator.userActivation?.hasBeenActive) navigator.vibrate?.(p); };
const wait = (s) => new Promise((r) => setTimeout(r, s * 1000));
const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), mix = (a, b, f) => a + (b - a) * f, ease = (f) => f * f * (3 - 2 * f);

// Without WebGL, or if the model does not load, the same content becomes a normal page.
function plain(e) { console.error(e); note('PLAIN', String(e?.stack || e)); alive(); body.classList.add('plain'); body.dataset.phase = 'watch'; $$('[inert]').forEach((n) => (n.inert = false)); }
boot().catch(plain);

// ------------------------------------------------------------------ poses
const REST = { rx: 0, ry: 0, rz: 0, d: 13, e: 0, u: 0, bx: 0, by: 3, side: 0, up: 0, lamp: 1, spot: 1, lume: 0, water: 0, type: 0, year: 0, fx: 0, fy: 0, fz: 0 };
const POSE = {
  front: { d: 12 },
  hero: { rx: -0.34, ry: 0.30, rz: -0.07, d: 13.2, type: 1, lamp: 1.4, spot: 1.15 },
  training: { rx: -0.12, ry: -0.40, rz: 0.05, d: 13.6, side: 0.95 },
  record: { rx: -0.62, ry: 0.40, rz: 0.10, d: 8.8, side: 1.26, fx: -0.42, fy: 0.05, fz: 0.1 },
  project: { rx: -0.52, ry: 0.16, rz: 0.10, d: 6.6, e: 1, u: 1, side: 1.05, up: 0.42, lamp: 1.2 },
  missions: { rx: -0.98, ry: 0.12, rz: 0.34, d: 19.4, e: 1, side: 1, up: 0.05, fz: 1.75, lamp: 1.8 },
  intel: { rx: -0.38, ry: -0.20, rz: 0, d: 18.5, side: 0.98, lamp: 0.55, spot: 0.5, lume: 0.35, year: 1 },
  offduty: { rx: -0.22, ry: -0.42, rz: 0.10, d: 10.6, side: 1.1, lamp: 0.27, spot: 0.08, lume: 1, water: 1 },
  contact: { rx: -0.14, ry: Math.PI + 0.26, d: 11.4, side: 1 },
  secret: { rx: -0.16, ry: 0.20, d: 15.2, side: 1.0, lamp: 1.5, spot: 0, lume: 0.12, water: 1 },
};
const KEYS = Object.keys(REST), filled = (p) => ({ ...REST, ...p });

async function boot() {
  const t0 = { at: performance.now(), sec: new Date().getSeconds() }; // the second hand ticks from this moment
  if (!TIER) throw new Error('This device gets the normal page.');
  const stage = createStage($('#stage'), { mobile: PHONE }), { scene, camera, post } = stage, final = post.uniforms;
  await document.fonts.load('700 20px Jost');
  // The room opens first. The watch loads behind it, and only the crown waits for it.
  let watch = null, world = null, poses = null, gearPoses = null;
  // A phone opens the watch at once. The mission, and the old consoles that lead out of it, are for computers.
  const slug = location.hash.slice(1), asked = $$('.project').findIndex((n) => n.id === `project-${slug}`), first = asked >= 0 ? FIRST : bySlug(slug), direct = PHONE || first > 0 || calm;
  const loaded = (x) => { S.loaded = x; $('#load b').textContent = `${Math.round(x * 100)}%`; };
  let slow = 0; const ready = (async () => {
    await stage.breathe(); await stage.breathe(); world = await stage.openWorld(); note('world ready'); loaded(0.2);
    const w = await loadWatch({ cube: world.cube, renderer: stage.renderer, key: stage.key }, { mobile: PHONE }); note('model ready'); loaded(0.35); if (PHONE) slow = setTimeout(() => fail('programs too slow'), 30000);
    w.root.add(bars);
    poses = STOPS.map((s) => filled(POSE[s.section])); gearPoses = w.gears.map(({ base: b, view: d }) => filled({ ...POSE.project, d, fx: b.x, fy: b.y, fz: b.z, bx: b.x - 0.35, by: b.y + 3.05 }));
    // The programs of the watch, one small group after the other. The movement is hidden at first, so it comes last and nobody waits for it.
    const inner = w.P.movement; inner.removeFromParent(); scene.add(w.root);
    if (PHONE) w.root.visible = false;
    const eye = camera, out = post.target; await stage.warm([scene], eye, out, (x) => loaded(0.35 + x * (direct ? 0.65 : 0.5) * 0.99)); note('watch programs ready');
    if (!direct) for (const g of [1, 2, 3]) { w.generation(g); await stage.warm([w.root], eye, out); } w.generation(4); note('all generations ready'); loaded(1); clearTimeout(slow);
    w.root.visible = true; watch = w; w.root.add(inner); stage.warm([inner], eye, out).then(() => note('movement programs ready'));
  })();
  const barrel = gunBarrel(); scene.add(...barrel.meshes);
  const bars = yearRing(year.days), $day = $('#day'), dayText = $day.textContent; let dayShown = -2;
  const level = direct ? null : createLevel(), audio = createAudio(() => ((performance.now() - t0.at) / 1000) % 1), laser = createLaser($('#beam'));
  scene.add(camera); const type = bigType(camera), motes = dust(PHONE ? 60 : 160); scene.add(motes.mesh);
  const hemi = new THREE.HemisphereLight(0xffffff, 0x334455, 0); scene.add(hemi);

  // ---------------------------------------------------------------- state
  // phase: level -> wrist -> upgrade -> watch. In the watch phase, J is the place in the day and `sheet` can cover it.
  const S = { phase: direct ? 'boot' : 'level', stop: 0, sheet: '', open: -1, wheelOut: -1, gen: 4, loaded: 0, raise: 0, raiseTo: 0, crown: 0, crownTo: 0, flash: 0 };
  const J = { pos: 0, v: 0, to: 0, idle: 0, dir: 0, off: 0, held: null, pose: 0 }; // while a hand is held, the watch keeps the pose of `pose`
  const keys = new Set(), pointer = { x: 0, y: 0, sx: 0, sy: 0, used: false };
  const cards = []; for (const n of $$('.card')) cards[+n.dataset.stop] = n;
  const projects = $$('.project'), here = () => STOPS[S.stop];
  const tall = () => innerWidth / innerHeight < 1 || (innerWidth <= 860 && innerHeight > 480); // the same rule as the media query


  // ---------------------------------------------------------------- moving through the day
  function go(index, { focus = false } = {}) { crownIn(); S.wantFocus = focus; cover(''); J.to = nearest(index, J.to, COUNT); J.idle = 9; }
  function openProject(i) { crownIn(); if (here().section !== 'missions') go(FIRST); cover(projects[i].id); }
  function stepBy(n, focus = true) { if (S.open >= 0) return openProject(mod(S.open + n, projects.length)); crownIn(); S.wantFocus = focus; cover(''); J.to = Math.round(J.to) + n; J.idle = 9; }
  function stepSection(n) { const i = SECTIONS.indexOf(here().section); go(firstOf(SECTIONS[mod(i < 0 ? (n > 0 ? 0 : 5) : i + n, 6)]), { focus: true }); }
  let spare = 0, spareAt = 0; // in an open project, a clear scroll goes back to the list first
  function glide(d) { if (S.set) return turnCrown(d * 0.45); const t = performance.now(); if (S.open >= 0) { spare = t - spareAt > 400 ? 0 : spare; spareAt = t; spare += Math.abs(d); if (spare > 0.6) { cover(''); spare = 0; } return; } if (t - spareAt < 500) { spareAt = Math.max(spareAt, t - 350); return; } cover(''); J.dir = Math.sign(d) || J.dir; J.to += d; J.idle = 0; }
  // The crown. Pulled out, it stops the time, and each turn moves the day by hand. Pushed in, the day goes to the closest stop and time runs again.
  const stem = { a: 0, to: 0, notch: 0 };
  function crownOut() { if (S.set || S.phase !== 'watch') return; cover(''); S.set = true; S.crownTo = 1.5; J.to = J.pos; audio.crown(); audio.stop(); buzz(12); }
  function crownIn() { if (!S.set) return; S.set = false; S.crownTo = 0; J.to = Math.round(J.to); J.idle = 9; audio.crown(); audio.restart(); buzz(12); }
  function turnCrown(d) { J.to += d; J.idle = 9; stem.to -= d * 7; const n = Math.round(J.to * 14); if (n !== stem.notch) { stem.notch = n; audio.click(0.5); buzz(4); } }
  // The mission: see all six sections. It counts only the time that the visitor really looks at the page.
  const mission = { on: false, ms: 0, at: 0, seen: new Set(), done: 0, text: '' }, $spent = $('#spent'), NAMES = Object.fromEntries(STOPS.map((s) => [s.section, s.title]));
  function see(section) { if (section === 'hero' || mission.seen.has(section)) return; mission.seen.add(section); $(`#rail li[data-section="${section}"]`).dataset.seen = ''; if (mission.seen.size === SECTIONS.length) mission.done = mission.ms; }
  function report() {
    const s = Math.floor((mission.on && mission.done || mission.ms) / 1000), m = Math.floor(s / 60), spent = m ? `${m} min ${s % 60} s` : `${s} s`, rest = SECTIONS.filter((x) => !mission.seen.has(x)).map((x) => NAMES[x]);
    const text = !mission.on ? `You spent ${spent} with me.` : mission.done ? `Mission complete in ${spent}.` : `${spent} on the mission. Still to find: ${rest.join(', ')}.`;
    if (text !== mission.text) { mission.text = text; $spent.textContent = text; $spent.classList.toggle('done', mission.on && !!mission.done); }
  }
  // The companies on the dial and in the list light up together, and the long hand points at the one that is chosen.
  const rows = $$('[data-job]'); let picked = -1, kept = -1;
  function pickJob(i) { if (i === picked) return; picked = i; rows.forEach((n, k) => n.classList.toggle('on', k === i)); rows[0].parentNode.classList.toggle('one', i >= 0); if (i >= 0) audio.click(0.6); }
  const keepJob = (i) => { kept = kept === i ? -1 : i; pickJob(kept); };
  rows.forEach((n, i) => { n.addEventListener('pointerenter', (e) => { if (e.pointerType !== 'touch') pickJob(i); }); n.addEventListener('pointerleave', () => pickJob(kept)); n.addEventListener('focusin', (e) => { if (e.target.matches(':focus-visible')) pickJob(i); }); n.addEventListener('focusout', () => pickJob(kept)); n.addEventListener('click', () => keepJob(i)); });
  const settle = () => { J.to = J.dir > 0 ? Math.ceil(J.to - 0.18) : Math.floor(J.to + 0.18); };

  function arriveAt(i) { // the middle of the ring now shows another card
    const s = STOPS[i], was = here();
    if (coarse) pointer.used = false; S.stop = i; cards.forEach((n, k) => (n.inert = k !== i || !!S.sheet)); $$('#rail a').forEach((n) => n.setAttribute('aria-current', String(+n.dataset.stop === i))); $$('#rail li').forEach((n) => n.toggleAttribute('data-on', n.dataset.section === s.section));
    if (s.section !== 'record') { kept = -1; pickJob(-1); } if (was.section === 'missions' && s.section !== 'missions') more(false); // the next visit starts with the best three
    if (s.section !== was.section) audio.section(s.section); audio.click(1); buzz(8); aim(false);
  }
  function route(slug) { const p = projects.findIndex((n) => n.id === `project-${slug}`), i = bySlug(slug); if (p >= 0) openProject(p); else if (i > 0) go(i); }
  function rested() { // the glide is over
    const s = here(); see(s.section); history.replaceState(null, '', s.section === 'hero' ? location.pathname : `#${s.slug}`); $('#say').textContent = s.section === 'hero' ? s.title : `${String(s.hour % 24).padStart(2, '0')}:00, ${s.title}`;
    if (S.wantFocus) { S.wantFocus = false; $('h2', cards[S.stop])?.focus({ preventScroll: true }); }
  }
  function cover(id) {
    if (S.sheet === id) return; if (S.open >= 0) { putBack(); laser.cancel(); shared.uPip.value = 0; aim(false); $('.plate', projects[S.open]).classList.remove('busy'); $('video', projects[S.open])?.pause(); }
    S.sheet = id; body.classList.toggle('secret', id === 'secret'); S.open = projects.findIndex((n) => n.id === id); last.fill(9); hover(-1); if (S.open >= 0) { const n = projects[S.open], film = $('video', n); history.replaceState(null, '', `#${n.id.slice(8)}`); preparePlate($('.plate', n)); if ($('.plate', n).classList.contains('done')) film?.play().catch(() => {}); audio.click(1); }
    for (const n of $$('.sheet')) { n.classList.toggle('on', n.id === id); n.inert = n.id !== id; } cards.forEach((n, k) => (n.inert = k !== S.stop || !!id)); if (!id) rested(); audio.section(id === 'secret' ? id : here().section); if (id) $(`#${id} h2`).focus({ preventScroll: true }); }

  // ---------------------------------------------------------------- bezel
  const bez = { a: SIXTH / 2, v: 0, to: SIXTH / 2, held: false, aim: false, notch: 0, last: 0 };
  const AIM = -2.21; // puts the pip at the lower edge of the bezel, on the side of the plate
  function aim(on) { bez.aim = on; }
  function bezelGoal() { return nearest(bez.aim ? AIM : SIXTH / 2, bez.a, TAU); } // at rest the triangle stands at 12
  function detents(t) { const n = Math.round(bez.a / (TAU / 60)); if (n !== bez.notch) { bez.notch = n; if (t - bez.last > 0.022) { bez.last = t; audio.click(bez.held ? 1 : 0.4); if (bez.held) buzz(6); } } }

  // ---------------------------------------------------------------- missions: laser, wheels
  async function cut(plate) {
    if (plate.classList.contains('done') || plate.classList.contains('busy')) return; plate.classList.add('busy'); audio.unlock(); const film = $('video', plate); if (film) film.preload = 'auto';
    if (!calm) { aim(true); await wait(0.8); if (!plate.classList.contains('busy')) return; shared.uPip.value = 1; audio.laser(1.9); await laser.cut(plate, 1.9); shared.uPip.value = 0; aim(false); }
    plate.classList.remove('busy'); plate.classList.add('done'); $('.slab', plate).classList.add('fall'); film?.play().catch(() => {}); await wait(0.62); audio.clank(); buzz(35);
  }
  projects.forEach((n, i) => { $('.cut', n).addEventListener('click', () => cut($('.plate', n))); $('.all', n).addEventListener('click', () => { cover(''); if ($(`#rest [data-project="${i}"]`)) more(true); setTimeout(() => $(`[data-project="${i}"]`).focus({ preventScroll: true }), 80);   // the list is visible again after a frame
    }); $('.wheel', n).addEventListener('click', () => (S.wheelOut === i ? putBack() : takeOut(i))); });
  function takeOut(i) { S.wheelOut = i; audio.crown(); audio.stop(); body.classList.add('stopped'); $('.wheel', projects[i]).textContent = 'The watch stopped. Put the wheel back'; }
  function putBack() { if (S.wheelOut < 0) return; $('.wheel', projects[S.wheelOut]).textContent = 'Remove this wheel'; S.wheelOut = -1; audio.crown(); audio.restart(); body.classList.remove('stopped'); }
  function more(on) { $('#rest').hidden = !on; $('#more').hidden = on; $('#more').setAttribute('aria-expanded', String(on)); }
  $('#more').addEventListener('click', () => { more(true); audio.click(1); $('#rest button').focus({ preventScroll: true }); });
  let hovered = -1; function hover(i) { if (i !== hovered) { hovered = i; if (i >= 0) audio.click(0.5); } }
  $$('[data-project]').forEach((n) => { const i = +n.dataset.project; n.addEventListener('click', () => openProject(i)); for (const e of ['pointerenter', 'focus']) n.addEventListener(e, () => hover(i)); for (const e of ['pointerleave', 'blur']) n.addEventListener(e, () => hover(-1)); });

  // ---------------------------------------------------------------- small controls
  $('#copy').addEventListener('click', async (e) => { const b = e.currentTarget; try { await navigator.clipboard.writeText(PERSON.email); b.textContent = 'Copied'; } catch { b.textContent = PERSON.email; } setTimeout(() => (b.textContent = 'Copy the address'), 2200); });
  const soundLabel = () => { $('#sound').setAttribute('aria-pressed', String(!audio.muted)); };
  function startSound() { audio.section(S.sheet === 'secret' ? 'secret' : here().section); audio.play(); audio.song('/watch/assets/song.mp3'); }
  function toggleSound() { if (!audio.running) { audio.mute(false); startSound(); } else audio.mute(!audio.muted); soundLabel(); }
  $('#sound').addEventListener('click', toggleSound); $('#leave').addEventListener('click', () => go(0)); $('.mark').addEventListener('click', (e) => { e.preventDefault(); go(0); });

  // ---------------------------------------------------------------- the opening
  function pause() { if (S.phase !== 'level') return; S.phase = 'wrist'; body.dataset.phase = 'wrist'; S.raiseTo = 1; audio.unlock(); audio.whoosh(0.8); $('#act').textContent = 'Enter the site'; mission.on = true; }
  const cur = filled(POSE.front), vel = Object.fromEntries(KEYS.map((k) => [k, 0])), sweep = { t: 9 };
  async function pull() {
    if (S.phase !== 'wrist' || S.raise < 0.7 || S.loaded < 1) return; S.phase = 'upgrade'; body.dataset.phase = 'upgrade'; S.crownTo = 1; audio.crown(); await Promise.all([ready, wait(0.28)]);
    Object.assign(cur, fit(filled(POSE.front), {})); for (const k of KEYS) vel[k] = 0; t0.at = performance.now(); startSound();
    for (let g = 1; g <= 4; g++) { setGen(g); audio.generation(g); S.flash = g === 4 ? 0.7 : 0.3; buzz(12); if (g < 4) await wait(1); }
    enter(0);
  }
  function setGen(g) { S.gen = g; watch.generation(g); hemi.intensity = g < 3 ? 1.6 : 0; }
  // How to move. It has no timer. A scroll or an arrow key moves the watch and ends it for good. A click only closes it, so it comes back at the next visit.
  let told = coarse || localStorage.getItem('watch-moved') === '1';
  function tell() { setTimeout(() => { if (!told && S.phase === 'watch' && !S.sheet) $('#keys').classList.add('on'); }, 900); }
  function understood(e) { if (told || S.phase !== 'watch' || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return; const hint = $('#keys').classList;
    if (e.type === 'wheel' || e.code.startsWith('Arrow')) { told = true; localStorage.setItem('watch-moved', '1'); hint.remove('on'); } else if (['Enter', 'Space', 'Escape'].includes(e.code)) hint.remove('on'); }
  for (const n of ['wheel', 'keydown']) addEventListener(n, understood, { passive: true });
  $('#keys').addEventListener('click', () => $('#keys').classList.remove('on'));
  function enter(i) { if (!i) tell(); S.phase = 'watch'; body.dataset.phase = 'watch'; S.crownTo = 0; setGen(4); sweep.t = calm ? 9 : 0; J.pos = J.to = i; J.idle = 9; S.stop = 0; measure(); arriveAt(i); if (i) rested(); }
  async function skip() { if (S.phase === 'watch' || S.phase === 'upgrade') return; audio.unlock(); $('#skip').disabled = true; if (S.loaded < 1) $('#skip').textContent = 'Loading'; await ready; if (S.phase === 'watch' || S.phase === 'upgrade') return; startSound(); enter(0); }
  $('#skip').addEventListener('click', skip); $('#act').addEventListener('click', () => (S.phase === 'level' ? pause() : pull()));

  // ---------------------------------------------------------------- rail and ring of cards
  const rail = { x: [], left: 0, width: 1 }; let shownTime = '';
  function measure() { // the only place that reads the layout
    const r = $('#rail').getBoundingClientRect(); rail.left = r.left; rail.width = r.width; $$('#rail a').forEach((n) => (rail.x[+n.dataset.stop] = n.getBoundingClientRect().left - r.left)); rail.x[0] = rail.x[1] - 40;
    const c = cards[1]; body.style.setProperty('--ox', `${innerWidth * 0.28 - c.offsetLeft}px`); if (S.open >= 0) preparePlate($('.plate', projects[S.open]));
  }
  function railAt(x) { x -= rail.left; let k = 1; while (k < COUNT - 1 && rail.x[k + 1] < x) k++; const a = rail.x[k], b = k < COUNT - 1 ? rail.x[k + 1] : rail.width; return clamp(k + clamp((x - a) / (b - a), 0, 1), 1, COUNT - 1); }
  { const el = $('#rail'); let down = false; el.addEventListener('dragstart', (e) => e.preventDefault());
    el.addEventListener('pointerdown', (e) => { if (S.phase !== 'watch') return; down = true; el.setPointerCapture(e.pointerId); });
    el.addEventListener('pointermove', (e) => { if (!down) return; cover(''); J.to = nearest(railAt(e.clientX), J.to, COUNT); J.idle = -1e9; });
    el.addEventListener('pointerup', (e) => { if (!down) return; down = false; J.idle = 9; go(Math.round(railAt(e.clientX) - 0.35)); }); el.addEventListener('pointercancel', () => { down = false; J.idle = 1; });
    el.addEventListener('click', (e) => { const a = e.target.closest('a'); if (!a) return; e.preventDefault(); if (e.detail === 0) go(+a.dataset.stop, { focus: true }); }); }
  const last = new Float32Array(COUNT).fill(9);
  function ring(t) {
    for (let i = 0; i < COUNT; i++) {
      let d = i - mod(J.pos, COUNT); if (d > COUNT / 2) d -= COUNT; if (d < -COUNT / 2) d += COUNT; const lim = clamp(d, -1, 1), n = cards[i]; if (Math.abs(lim - last[i]) < 0.0004 && last[i] !== 9) continue; last[i] = lim;
      const o = S.sheet ? 0 : clamp(1 - Math.abs(lim) * (t ? 1.15 : 1.7), 0, 1); n.style.opacity = o; n.style.visibility = o > 0 ? 'visible' : 'hidden'; if (o > 0) n.style.transform = i === 0 ? `translate3d(0, ${lim * 60}px, 0)` : t ? `translate3d(${lim * 104}%, 0, 0)` : `translate3d(0, -50%, 0) rotate(${lim * 30}deg)`;
    }
  }

  // ---------------------------------------------------------------- input
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), canvas = $('#stage'), v3 = new THREE.Vector3(), orbit = { x: 0, y: 0, vx: 0, vy: 0 };
  function pick(x, y) {
    if (S.phase !== 'watch') return null; ndc.set((x / innerWidth) * 2 - 1, 1 - (y / innerHeight) * 2); ray.setFromCamera(ndc, camera);
    const h = ray.intersectObjects(cur.e > 0.5 ? watch.gears.map((g) => g.hit) : watch.hits, false).find((x) => x.object.userData.kind !== 'job' || x.object.parent.scale.x > 0.5); return h ? h.object.userData : null;
  }
  const flat = (v) => { v.project(camera); return { x: (v.x + 1) / 2 * innerWidth, y: (1 - v.y) / 2 * innerHeight }; };
  // Position on the face of the watch for a point of the screen: the angle runs clockwise from 12, the radius is in centimetres.
  function onFace(x, y) { const c = flat(watch.root.getWorldPosition(v3)), up = flat(watch.root.localToWorld(v3.set(0, 1, 0))), right = flat(watch.root.localToWorld(v3.set(1, 0, 0))), a = right.x - c.x, b = up.x - c.x, d = right.y - c.y, e = up.y - c.y, det = a * e - b * d || 1, X = x - c.x, Y = y - c.y, u = (e * X - b * Y) / det, v = (a * Y - d * X) / det; return { angle: Math.atan2(u, v), radius: Math.hypot(u, v) }; }
  // The stopwatch. The upper button starts and stops it. The lower button sends it to zero: a running one starts again, a stopped one gives the hands back.
  // The big hand counts the seconds in eighths, like the beat of the movement, and the small dial with the scale to 10 counts the minutes.
  const chrono = { on: false, used: false, ms: 0, at: 0, gap: 0, hand: 0 }, gv = { gap: 0 }, pv = { pusher_start: 0, pusher_reset: 0 }; let pushed = '';
  function press(kind) {
    if (kind === 'pusher_start') { chrono.on = !chrono.on; if (!chrono.used) { chrono.used = true; chrono.ms = 0; } } else { if (!chrono.on) chrono.used = false; chrono.ms = 0; shown.counter = mod(shown.counter, 10); }
  }
  let drag = null;
  canvas.addEventListener('pointerdown', (e) => {
    canvas.setPointerCapture(e.pointerId); const hit = pick(e.clientX, e.clientY), face = S.phase === 'watch' && Math.cos(cur.ry) > 0.5;
    drag = { kind: S.phase !== 'watch' ? 'look' : hit?.kind === 'bezel' && face ? 'bezel' : hit?.kind === 'dial' && face ? 'hand' : hit?.kind === 'crown' ? 'crown' : e.pointerType === 'touch' ? 'swipe' : 'orbit', hit, x: e.clientX, y: e.clientY, moved: 0, last: 0, touch: e.pointerType === 'touch' };
    if (hit?.kind.startsWith('pusher')) { pushed = hit.kind; audio.unlock(); audio.pusher(true); buzz(8); if (e.pointerType !== 'touch') press(pushed); } // a finger may also begin a swipe here, so a touch counts only when it ends in place
    if (drag.kind === 'hand') drag.hour = onFace(e.clientX, e.clientY).radius < 0.8; // the inner dial moves the hour hand
    if (drag.kind === 'bezel') { drag.from = bez.a; drag.last = onFace(e.clientX, e.clientY).angle; bez.held = true; } canvas.classList.add('drag');
  });
  addEventListener('pointermove', (e) => {
    pointer.used = true; pointer.x = (e.clientX / innerWidth) * 2 - 1; pointer.y = (e.clientY / innerHeight) * 2 - 1;
    if (!drag) { if (e.target !== canvas) point(null); else { const h = pick(e.clientX, e.clientY); point(h); canvas.classList.toggle('hot', S.phase === 'wrist' || !!h && h.kind !== 'dial'); hover(h?.kind === 'gear' && !S.sheet ? h.index : -1); } return; }
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.x = e.clientX; drag.y = e.clientY; drag.moved += Math.abs(dx) + Math.abs(dy);
    if (drag.kind === 'look') { if (S.phase === 'level') level.turn(dx * 0.0032, dy * 0.0026); if (S.phase === 'wrist' && drag.moved > 26) pull(); }
    else if (drag.kind === 'bezel') { const a = onFace(e.clientX, e.clientY).angle, d = Math.atan2(Math.sin(a - drag.last), Math.cos(a - drag.last)); drag.last = a; bez.a -= d; bez.v = 0; detents(performance.now() / 1000); }
    else if (drag.kind === 'hand' && drag.moved > 5) { crownIn(); // the visitor sets the time, and the day follows
      const full = drag.hour ? 12 : 1, h = (onFace(e.clientX, e.clientY).angle / TAU) * full; if (J.held === null) { J.held = shown.hour; J.pose = J.pos; } const was = J.held; J.held = nearest(h, J.held, full); if (Math.floor(was * 12) !== Math.floor(J.held * 12)) audio.click(0.35); cover(''); J.to = posFor(J.held, J.to); J.idle = 9;
    } else if (drag.kind === 'crown') { if (drag.moved > 10) { crownOut(); turnCrown(dy / 420); }
    } else if (drag.kind === 'swipe') { if (Math.abs(dx) > 0) glide(-dx / (innerWidth * 0.62)); J.idle = -1e9; }
    else { orbit.vx = orbit.vy = 0; orbit.y += dx * 0.006; orbit.x = clamp(orbit.x + dy * 0.005, -1.2, 1.2); }
  });
  function release() {
    if (pushed) { pushed = ''; audio.pusher(false); }
    if (!drag) return; const d = drag; drag = null; canvas.classList.remove('drag'); bez.held = false;
    if (d.kind === 'bezel') { if (d.moved < 6) return stepSection(1); const n = Math.round((bez.a - d.from) / SIXTH); if (n) stepSection(n); return; } // ten minutes on the bezel are one section
    if (d.kind === 'hand' && J.held !== null) { const m = mod(J.held * 60, 720), secret = Math.abs(m - 7) < (d.hour ? 5 : 1.6); 
      J.off = nearest(J.held - hourAt(J.pos), 0, 24); jv.off = 0; const at = projectAt(J.held); J.held = null; if (secret) openSecret(); else if (at >= 0) openProject(at); return; }
    if (d.kind === 'swipe') { J.idle = 1; if (d.moved > 8) return; }
    if (d.moved > 8) return; if (d.touch && d.hit?.kind.startsWith('pusher')) return press(d.hit.kind); if (S.phase === 'level') return pause(); if (S.phase === 'wrist') return pull();
    if (d.hit?.kind === 'gear') openProject(d.hit.index); else if (d.hit?.kind === 'valve') go(FIRST); else if (d.hit?.kind === 'crown') { if (S.set) crownIn(); else crownOut(); } else if (d.hit?.kind === 'job') keepJob(d.hit.index);
  }
  addEventListener('pointerup', release); addEventListener('pointercancel', () => { pushed = ''; if (drag?.kind === 'swipe') J.idle = 1; drag = null; J.held = null; bez.held = false; canvas.classList.remove('drag'); });
  { let s = null; const main = $('main'); // a sideways swipe on the text also moves the day
    main.addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch' && S.phase === 'watch') s = { x: e.clientX, y: e.clientY, on: false }; });
    main.addEventListener('pointermove', (e) => { if (!s) return; const dx = e.clientX - s.x, dy = e.clientY - s.y; if (!s.on && Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy) * 1.3) s.on = true; if (s.on) { glide(-dx / (innerWidth * 0.8)); s.x = e.clientX; s.y = e.clientY; J.idle = -1e9; } });
    for (const n of ['pointerup', 'pointercancel']) main.addEventListener(n, () => { if (s?.on) J.idle = 1; s = null; }); }
  function openSecret() { if (S.sheet === 'secret') return; crownIn(); audio.whoosh(1.2); if (!calm) { setTimeout(() => audio.crown(), 1250); } cover('secret'); }

  // One swipe moves one stop. A trackpad sends scroll events long after the fingers leave it, so everything after that stop is dropped
  // until a new swipe starts: a pause, a turn of direction, a stream that grows again, or a wheel that keeps its strength.
  const swipe = { at: -1e9, start: 0, from: 0, dir: 0, peak: 0, low: 0 };
  function wheel(px) {
    const d = clamp(px, -160, 160) / 230, t = performance.now(), m = Math.abs(px), dir = Math.sign(px), since = t - swipe.start; if (!dir) return; if (S.set) return turnCrown(px / 1100); if (S.open >= 0) return glide(d);
    let spent = Math.abs(J.to - swipe.from) >= 1;
    if (t - swipe.at > 160 || dir !== swipe.dir || (spent && m > 24 && ((since > 450 && m > swipe.low * 1.8) || (since > 750 && m > swipe.peak * 0.9)))) { Object.assign(swipe, { start: t, from: Math.round(J.to), dir, peak: 0, low: 1e9 }); spent = false; }
    swipe.at = t; swipe.peak = Math.max(swipe.peak, m); if (spent) { swipe.low = Math.min(swipe.low, m); return; } // `low` is the weakest event since the stop was reached
    glide(clamp(J.to + d, swipe.from - 1, swipe.from + 1) - J.to);
  }
  addEventListener('wheel', (e) => {
    if (S.phase !== 'watch') return; const c = e.target.closest?.('.card, .sheet'), d = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX, px = e.deltaMode === 1 ? d * 30 : d;
    if (c && c.scrollHeight > c.clientHeight + 4 && !(px > 0 ? c.scrollTop + c.clientHeight >= c.scrollHeight - 2 : c.scrollTop <= 1)) return; wheel(px);
  }, { passive: true });
  const MOVE = { KeyW: 'up', ArrowUp: 'up', KeyS: 'down', ArrowDown: 'down', KeyA: 'left', ArrowLeft: 'left', KeyD: 'right', ArrowRight: 'right' }; let typed = '';
  addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return; const onControl = e.target.closest?.('a, button') && ['Enter', 'Space'].includes(e.code);
    if (S.phase === 'level') { if (MOVE[e.code]) { keys.add(MOVE[e.code]); e.preventDefault(); } else if (!onControl && ['Enter', 'Space', 'Escape', 'KeyP'].includes(e.code)) { e.preventDefault(); pause(); } return; }
    if (S.phase === 'wrist') { if (!onControl && ['Enter', 'Space'].includes(e.code)) { e.preventDefault(); pull(); } return; }
    if (S.phase !== 'watch' || onControl) return; typed = (typed + e.key).slice(-3); if (typed === '007') return openSecret();
    const act = { ArrowRight: () => stepBy(1), ArrowDown: () => stepBy(1), ArrowLeft: () => stepBy(-1), ArrowUp: () => stepBy(-1), PageDown: () => stepSection(1), PageUp: () => stepSection(-1), Home: () => go(0), End: () => go(COUNT - 1), KeyM: toggleSound, KeyC: () => (S.set ? crownIn() : crownOut()), Escape: () => (S.set ? crownIn() : S.sheet ? cover('') : go(0)) }[e.code]; if (act) { e.preventDefault(); act(); }
  });
  addEventListener('keyup', (e) => keys.delete(MOVE[e.code])); addEventListener('blur', () => keys.clear()); addEventListener('resize', () => { measure(); last.fill(9); });
  addEventListener('hashchange', () => { if (S.phase === 'watch') route(location.hash.slice(1)); });

  // ---------------------------------------------------------------- frame
  const spring = (o, v, k, to, dt, s, z) => { const w = Math.sqrt(s), n = Math.max(1, Math.ceil(dt / 0.009)), h = dt / n; let x = o[k], y = v[k]; for (let i = 0; i < n; i++) { y += (s * (to - x) - 2 * z * w * y) * h; x += y * h; } o[k] = x; v[k] = y; };
  const WARM = new THREE.Color(0xfff1de), jv = { pos: 0, off: 0 }, bv = { a: 0 }, ov = { x: 0, y: 0 }, goal = filled({}), eul = new THREE.Euler(), rot = new THREE.Matrix4(), seen = new THREE.Vector3(), before = new THREE.Vector3(), origin = new THREE.Vector3();
  // Bounce follows Apple's talk "Designing Fluid Interfaces": only heavy parts have it, it comes from their own speed, and it stays small.
  // The number after the stiffness is the damping: 1 does not bounce, 0.8 is Apple's "20% bounce". Text, sky and light keep 1.
  const HANDS = [44, 0.82], OPENS = [11, 0.95], BODY = [34, 0.3], hands = { h: hourAt(0) }, hv = { h: 0 }, swing = { y: 0 }, wv = { y: 0 };
  const shown = { hour: hourAt(0), counter: 0, year: 2026, counterV: 0, yearV: 0 }, cv = { counter: 0, year: 0, hour: 0 };
  function fit(g, focus) { const a = innerWidth / innerHeight; if (tall()) g.d *= focus.near ? 1.3 : Math.max(1, mix(0.84 / a, Math.max(0.86 / a, 1.72), clamp(g.side, 0, 1))); else if (a < 1.5) g.d *= 1.5 / a; return g; }
  function aimPose() {
    let near = false;
    if (S.phase !== 'watch') Object.assign(goal, REST, POSE.front); else if (S.sheet === 'secret') Object.assign(goal, REST, POSE.secret); else if (S.open >= 0) Object.assign(goal, gearPoses[S.open]), near = true;
    else { const at = J.held === null ? J.pos : J.pose, k = Math.floor(at), f = ease(at - k), a = poses[mod(k, COUNT)], b = poses[mod(k + 1, COUNT)]; for (const n of KEYS) goal[n] = mix(a[n], b[n], f); if (Math.abs(a.ry - b.ry) > Math.PI) goal.ry = mix(a.ry, nearest(b.ry, a.ry, TAU), f); near = goal.d < 8;
      if (J.held === null) { const n = Math.floor(J.to); goal.e = mix(poses[mod(n, COUNT)].e, poses[mod(n + 1, COUNT)].e, ease(J.to - n)); } } // the parts aim at the stop itself, so they can pass it and settle
    return fit(goal, { near });
  }
  let prev = performance.now(), time = 0, wheelRun = 1, dPrev = 13, settled = true;
  // On a phone the shadows follow in every second frame, or in every fourth while the watch rests.
  let shade = 0; function shadows(on) { const map = stage.renderer.shadowMap; map.autoUpdate = on && !PHONE; if (on && PHONE && ++shade % (settled ? 4 : 2) === 0) map.needsUpdate = true; }
  function frame(ms) {
    requestAnimationFrame(frame); const raw = (ms - prev) / 1000; prev = ms; const dt = clamp(raw, 0.0005, 0.05); time += dt; window.__frames = (window.__frames || 0) + 1; if (time > 3) stage.pace(raw);
    const k4 = 1 - Math.exp(-dt * 4); pointer.sx += (pointer.x - pointer.sx) * k4; pointer.sy += (pointer.y - pointer.sy) * k4; S.flash *= Math.exp(-dt * 7); S.crown += (S.crownTo - S.crown) * (1 - Math.exp(-dt * 26)); final.uTime.value = time; final.uFlash.value = S.flash; const px = innerHeight * stage.ratio;

    if (S.phase === 'level' || S.phase === 'wrist') {
      S.raise += (S.raiseTo - S.raise) * (1 - Math.exp(-dt * (calm ? 60 : 5.2))); if (S.raiseTo - S.raise < 0.002) S.raise = S.raiseTo;
      const a = innerWidth / innerHeight, size = Math.min(0.74, 0.84 * a); level.camera.aspect = a; level.camera.fov = a < 1 ? 74 : 60; level.camera.updateProjectionMatrix(); level.update(dt, time, keys, S.raise, size, S.crown);
      const blink = time % 1.1 < 0.72; if (S.phase === 'level') {
        // The briefing types itself, then the prompt starts to blink.
        const n = calm ? 99 : Math.floor((time - 0.5) * 24), typed = (text, from) => text.slice(0, Math.max(0, n - from)), brief = a < 1 ? [['MISSION 1', 320, 215, 44, '#c9d2d8'], ['FIND OUT', 320, 275, 58, '#ffffff'], ['WHO VIDHAN IS', 320, 335, 58, '#ffffff']] : [['MISSION 1', 28, 50, 20, '#c9d2d8', 'left'], ['FIND OUT WHO VIDHAN IS', 28, 82, 27, '#ffffff', 'left']]; let from = 0;
        const lines = brief.map(([text, ...r]) => { const l = [typed(text, from), ...r]; from += text.length + 5; return l; }); if (blink && n > from) lines.push([coarse ? 'TAP TO START' : 'PRESS ENTER TO START THE MISSION', 320, a < 1 ? 425 : 400, a < 1 ? 62 : 30, '#ffd23e']); if (!coarse) lines.push(['WASD  WALK     DRAG  LOOK', 320, 440, 20, '#c9d2d8']);
        level.setHud(lines, true);
      } else level.setHud([[S.loaded < 1 ? `LOADING ${Math.round(S.loaded * 100)}%` : coarse ? 'TAP TO ENTER' : 'CLICK TO ENTER', 320, 452, a < 1 ? 62 : 34, '#ffd23e']], (blink || S.loaded < 1) && S.raise > 0.85);
      post.bloom.enabled = post.shafts.enabled = post.motion.enabled = false; final.uPixel.value = Math.max(1, px / (a < 1 ? 420 : 270)); final.uRetro.value = 1; final.uSplit.value = 0; stage.renderer.shadowMap.autoUpdate = stage.renderer.shadowMap.needsUpdate = false; post.render(level.scene, level.camera, dt); return;
    }
    const full = S.gen > 3, inDay = S.phase === 'watch', t = tall(); shadows(S.gen > 1); post.bloom.enabled = full && stage.thrift < 3; world.mirrorEvery = !PHONE ? 1 : [2, 3, 4, 0][stage.thrift]; final.uPixel.value = [1, px / 270, px / 480, 1, 1][S.gen]; final.uRetro.value = [0, 1, 0.6, 0, 0][S.gen]; final.uSplit.value = full ? 1 : 0;

    // the day
    if (inDay) {
      J.idle += dt; if (J.idle > 0.13 && J.idle < 8 && !S.set && J.to !== Math.round(J.to)) { settle(); J.idle = 9; }
      if (calm) J.pos = J.to; else spring(J, jv, 'pos', J.to, dt, 44, 1); if (Math.abs(J.to - J.pos) < 0.0005 && Math.abs(jv.pos) < 0.002) J.pos = J.to;
      const at = mod(Math.round(J.pos), COUNT); if (at !== S.stop) { arriveAt(at); settled = false; } const still = J.pos === J.to || Math.abs(J.to - J.pos) < 0.03 && J.idle > 0.2; if (still && !settled && !S.set) { settled = true; rested(); } else if (!still && J.to !== Math.round(J.pos)) settled = false;
      ring(t);
    }
    const base = hourAt(J.pos), offTo = S.sheet === 'secret' ? nearest(7 / 60, base + J.off, 24) - base : S.open >= 0 ? projectHour(S.open) - 12 : 0; if (J.held !== null) shown.hour = J.held; else if (inDay) { if (calm) J.off = offTo; else spring(J, jv, 'off', offTo, dt, 40, 1); shown.hour = base + J.off; } else shown.hour = 10 + 9 / 60;
    if (calm || !inDay || J.held !== null) { hands.h = shown.hour; hv.h = 0; } else { hands.h = nearest(hands.h, shown.hour, 24); spring(hands, hv, 'h', shown.hour + span(J.to) - span(J.pos) + offTo - J.off, dt, ...HANDS); }
    if (calm) swing.y = 0; else spring(swing, wv, 'y', inDay ? clamp(jv.pos, -3, 3) * 0.075 : 0, dt, ...BODY);

    // pose
    const g = aimPose(); for (const k of KEYS) { if (calm) cur[k] = g[k]; else spring(cur, vel, k, k === 'ry' ? nearest(g.ry, cur.ry, TAU) : g[k], dt, ...(k === 'e' ? OPENS : [k === 'type' ? 14 : 70, 1])); }
    if (drag?.kind !== 'orbit') { spring(orbit, ov, 'x', 0, dt, 22, 0.7); spring(orbit, ov, 'y', nearest(0, orbit.y, TAU), dt, 22, 0.7); } else ov.x = ov.y = 0;
    const sway = full && !calm ? 1 : 0; sweep.t += dt; const intro = Math.exp(-sweep.t * 1.15), e = Math.max(0, cur.e), u = clamp(cur.u, 0, 1.05);
    watch.root.rotation.set(cur.rx + orbit.x + sway * (pointer.sy * 0.09 * (1 - 0.7 * cur.year) + Math.sin(time * 0.5) * 0.016), cur.ry + orbit.y + swing.y + sway * (pointer.sx * 0.13 + Math.sin(time * 0.37) * 0.024), cur.rz); watch.explode(e, u, cur.bx, cur.by);
    stem.a += (stem.to - stem.a) * (1 - Math.exp(-dt * 14)); watch.P.crown.rotation.x = stem.a; watch.P.crown.position.x += S.crown * 0.12;

    // camera: a fixed lens, shifted off its axis so that the watch leaves room for the text
    seen.set(cur.fx, cur.fy, cur.fz).applyEuler(eul.set(cur.rx, cur.ry, cur.rz)); camera.aspect = innerWidth / innerHeight; camera.position.set(seen.x, seen.y + cur.up, seen.z * 0.6 + cur.d); camera.updateProjectionMatrix();
    camera.projectionMatrix.elements[8] += t ? 0 : cur.side * 0.44; camera.projectionMatrix.elements[9] += t ? -cur.side * 0.50 - (1 - cur.side) * 0.10 : 0; camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert(); camera.updateMatrixWorld();

    // 00:07
    const deep = S.sheet === 'secret'; barrel.update(deep, dt, calm); if (barrel.shown) { const b = barrel.u, a = camera.aspect; watch.root.updateMatrixWorld(); v3.setFromMatrixPosition(watch.root.matrixWorld).project(camera); b.aspect.value = a; b.at.value.set(v3.x * a, v3.y); const x = v3.x * a, y = v3.y; v3.setFromMatrixPosition(watch.root.matrixWorld).add(origin.set(0, 2.45, 0)).project(camera); origin.set(0, 0, 0); b.hole.value = Math.hypot(v3.x * a - x, v3.y - y); b.lean.value.set(-pointer.sx, pointer.sy).multiplyScalar(0.10 * sway); }

    // light
    const skyHour = deep && barrel.u.t.value > 0.3 ? 10 : skyAt(shown.hour); world.setHour(skyHour); world.setPresence(S.sheet === 'secret' ? 0 : 1); const lamp = Math.max(0, cur.lamp) * (full ? 1 - intro * 0.55 : 1), er = pointer.sx * 0.30 * sway + Math.sin(time * 0.16) * 0.12 * sway - intro * 3.4;
    scene.environmentRotation.set(pointer.sy * 0.14 * sway, er, 0); watch.crystal.uniforms.uRot.value.setFromMatrix4(rot.makeRotationFromEuler(eul.set(-scene.environmentRotation.x, -er, 0))); scene.environmentIntensity = lamp; watch.crystal.uniforms.uGain.value = lamp;
    const L = world.light; stage.key.position.copy(L.dir).multiplyScalar(10); stage.key.color.copy(L.color); stage.key.intensity = L.intensity * lamp; if (barrel.shown) { const k = barrel.u.on.value; stage.key.color.lerp(WARM, k); stage.key.intensity = mix(stage.key.intensity, 3.6, k); } stage.rim.position.copy(L.rimDir).multiplyScalar(10); stage.rim.color.copy(L.rimColor); stage.rim.intensity = L.rimIntensity * lamp;
    const sx = pointer.sx * 1.7 * sway + Math.sin(time * 0.33) * 0.9 * (calm ? 0 : 1), sy = -pointer.sy * 1.3 * sway + Math.cos(time * 0.26) * 0.5 * (calm ? 0 : 1);
    stage.spot.position.set(seen.x + 3.2 + sx, seen.y + 4.6 + sy, seen.z + 9); stage.spot.target.position.set(seen.x + sx * 0.75, seen.y + sy * 0.75, seen.z); stage.spot.intensity = Math.max(0, cur.spot) * (1 - intro) * mix(1.5, 3.7, L.night);
    shared.uLamp.value = lamp * (here().section === 'hero' ? 0 : 1); shared.uLume.value = Math.max(0, cur.lume); shared.uWater.value = calm ? 0 : cur.water; shared.uTime.value = time; watch.disc.uniforms.lamp.value = 0.25 + 0.75 * lamp;
    post.bloom.strength = 0.026 + cur.lume * 0.21; post.bloom.threshold = 2.2 - cur.lume * 1.75; gradeForHour(skyHour, post.grade); post.shafts.enabled = full && stage.thrift < 2 && world.sun.visible > 0.01; post.shafts.pos.set(world.sun.ndc.x * 0.5 + 0.5, world.sun.ndc.y * 0.5 + 0.5); post.shafts.strength = world.sun.visible * lamp; post.shafts.color.copy(world.sun.color);
    type.update(t ? 0 : clamp(cur.type, 0, 1), 0.2 + ((time * 0.16) % 3.2)); motes.update(time, px * 1.9, 0.4 + 0.6 * lamp);

    // bezel and hands
    if (!bez.held) { if (calm) bez.a = bezelGoal(); else spring(bez, bv, 'a', bezelGoal(), dt, 90, 0.74); detents(time); } else bv.a = 0; watch.P.bezel.rotation.z = bez.a; shared.uPick.value = bez.a;
    const running = S.wheelOut < 0; wheelRun += ((running ? 1 : 0) - wheelRun) * (1 - Math.exp(-dt * (running ? 5 : 2.4)));
    const el = (performance.now() - t0.at) / 1000, n = Math.floor(el), f = el - n, snap = calm ? 1 : 1 - Math.exp(-f * 42) * Math.cos(f * 78); if (running) shown.second = t0.sec + n - 1 + snap;
    { const ms = performance.now(); if (chrono.on && running) chrono.ms += ms - chrono.at; chrono.at = ms; }
    const mode = chrono.used ? 'stopwatch' : picked >= 0 ? `job${picked}` : S.set ? 'stopped' : 'clock'; if (mode === 'stopped' && chrono.was !== mode) chrono.still = shown.second ?? 0;
    const aim60 = chrono.used ? Math.floor(chrono.ms / 125) / 8 : picked >= 0 ? watch.jobs[picked].hour * 5 : S.set ? chrono.still : shown.second ?? 0;
    if (chrono.was !== mode || chrono.ms < chrono.from) { chrono.gap = calm ? 0 : nearest(chrono.hand, aim60, 60) - aim60; gv.gap = 0; } chrono.was = mode; chrono.from = chrono.ms; // the hand flies to its new place
    spring(chrono, gv, 'gap', 0, dt, 320, 0.62); chrono.hand = aim60 + chrono.gap;
    for (const k in pv) spring(watch.pressed, pv, k, pushed === k ? 1 : 0, dt, 1600, 0.8);
    watch.setTime(mod(hands.h, 12), chrono.hand);
    const s = here(); spring(shown, cv, 'counter', chrono.used ? Math.floor(chrono.ms / 60000) : S.open + 1, dt, calm ? 4000 : 60, 0.7); spring(shown, cv, 'year', s.year, dt, calm ? 4000 : 40, 0.8); watch.setCounters?.({ project: shown.counter, year: shown.year, hour: mod(shown.hour, 24) });

    // the companies on the dial
    const work = S.phase === 'watch' && !S.sheet && here().section === 'record' && Math.abs(J.pos - Math.round(J.pos)) < 0.3; watch.jobs.forEach((q, i) => { const to = !work ? 0 : i === picked ? 1.22 : 1; if (calm) q.s = to; else if (!work || time > (q.wait ?? 0)) spring(q, q.speed, 's', to, dt, ...(work ? [170, 0.62] : [170, 1])); if (!work) q.wait = time + 0.25 + i * 0.09; q.o.visible = q.s > 0.01; q.o.scale.setScalar(Math.max(0.001, q.s)); q.face.material.emissiveIntensity = i === picked ? 0.34 : 0.12; });

    // the year
    bars.visible = cur.year > 0.01; if (bars.visible) { const b = bars.material.uniforms, at = onFace((pointer.x + 1) / 2 * innerWidth, (pointer.y + 1) / 2 * innerHeight), i = cur.year > 0.9 && pointer.used && at.radius > 2.15 && at.radius < 4 && !drag ? Math.floor(mod(at.angle / TAU, 1) * year.days.length) : -1; b.on.value = calm ? 1 : clamp(cur.year, 0, 1); b.time.value = calm ? 0 : time; b.pick.value = i < 0 ? -1 : i / year.days.length;
      if (i !== dayShown) { dayShown = i; const d = new Date(year.from + 'T00:00Z'); d.setUTCDate(d.getUTCDate() + i); $day.classList.toggle('one', i >= 0); $day.textContent = i < 0 ? dayText : `${d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })}: ${year.days[i]} contribution${year.days[i] === 1 ? '' : 's'}`; } }

    // wheels
    for (let i = 0; i < watch.gears.length; i++) { const q = watch.gears[i], up = i === S.wheelOut ? 0.95 : i === hovered ? 0.24 : 0; q.lift += (up - q.lift) * (1 - Math.exp(-dt * 9)); q.o.position.z = q.base.z + q.lift; } watch.disc.uniforms.turn.value = calm ? 0.8 : time * 0.42 + orbit.y * 2.2;

    watch.turnGears(calm ? dt * 0.2 : dt, wheelRun, el, S.open);

    // things in the page that follow things in the scene
    watch.root.updateMatrixWorld(); const pip = flat(watch.pip()); pip.x = clamp(pip.x, -40, innerWidth + 40); pip.y = clamp(pip.y, -40, innerHeight + 40); laser.update(dt, pip);
    label(); { const ms = performance.now(); if (inDay && ms - mission.at < 1000) mission.ms += ms - mission.at; mission.at = ms; if (inDay && here().section === 'contact') report(); }
    if (inDay) { const m = Math.round(mod(shown.hour, 24) * 60) % 1440, text = `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; if (text !== shownTime) { shownTime = text; $now.textContent = text; } const p = mod(J.pos, COUNT), a = Math.floor(p), x = mix(rail.x[a], a === COUNT - 1 ? rail.width + 40 : rail.x[a + 1], p - a); $now.style.transform = `translate3d(${x}px, 0, 0)`; $now.style.opacity = clamp(Math.min(p, COUNT - p) * 2, 0, 1); body.style.setProperty('--shade', S.sheet ? 1 : clamp(Math.min(p, COUNT - p) * 1.5, 0, 1)); if (s.section === 'contact' && n !== shown.n) { shown.n = n; $ist.textContent = new Date().toLocaleTimeString('en-GB', { timeZone: PERSON.timeZone, hour: '2-digit', minute: '2-digit' }); } }

    // motion of the picture since the last frame, for the shutter
    seen.copy(origin).project(camera); post.motion.enabled = full && !calm && !PHONE; post.motion.shift.set((seen.x - before.x) / 2, (seen.y - before.y) / 2); post.motion.zoom = dPrev / cur.d - 1; post.motion.center.set(seen.x / 2 + 0.5, seen.y / 2 + 0.5); before.copy(seen); dPrev = cur.d;
    world.beforeRender(dt, time); post.render(scene, camera, dt);
  }
  // The label of the part under the pointer. While the crown is out, the label stays beside it.
  const $tip = $('#tip'); let part = null, tipText = '';
  function point(h) { const was = part; part = h && !S.sheet ? h : null; const job = part?.kind === 'job' ? part.index : -1; if (job >= 0) pickJob(job); else if (was?.kind === 'job') pickJob(kept); }
  function label() {
    const kind = S.phase !== 'watch' || S.sheet ? '' : S.set && !part?.kind.startsWith('pusher') ? 'crown' : coarse ? '' : part?.kind ?? '';
    const text = kind === 'crown' ? (S.set ? (coarse ? 'Swipe to turn. Tap to push in' : 'Scroll to turn. Click to push in') : 'Pull out to stop time') : kind === 'pusher_start' ? (chrono.on ? 'Stop' : 'Start the stopwatch') : kind === 'pusher_reset' && chrono.used ? 'Back to zero' : kind === 'job' ? $('h3', rows[part.index]).textContent : '';
    if (text !== tipText) { tipText = text; if (text) $tip.textContent = text; $tip.classList.toggle('on', !!text); } if (!text) return;
    const h = watch.hits.find((n) => n.userData.kind === kind && (kind !== 'job' || n.userData.index === part.index)), p = flat(h.getWorldPosition(v3)), w = $tip.offsetWidth; $tip.style.transform = `translate(${clamp(p.x - (kind === 'job' ? w / 2 : w - 44), 12, innerWidth - w - 12)}px, ${clamp(p.y + (kind === 'job' ? 34 : 46), 70, innerHeight - 130)}px)`;
  }
  const $now = $('#now'), $ist = $('#ist');

  // ---------------------------------------------------------------- go
  soundLabel(); cards.forEach((n) => (n.inert = true));
  if (direct) { await ready; enter(Math.max(0, first)); if (asked >= 0) openProject(asked); } else { body.dataset.phase = 'level'; ready.catch(plain); }
  addEventListener('pointerdown', () => { if (S.phase === 'watch' && !audio.running && !audio.muted) startSound(); }, { once: true });
  requestAnimationFrame(frame); note('first picture', { gpu: (() => { const g = stage.renderer.getContext(), x = g.getExtension('WEBGL_debug_renderer_info'); return g.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : g.RENDERER); })(), screen: [innerWidth, innerHeight, devicePixelRatio], agent: navigator.userAgent });
  if (PHONE) setInterval(() => { if (!document.hidden) note('running', { phase: S.phase, at: here().slug || 'start', fps: stage.fps, ratio: +stage.ratio.toFixed(2), thrift: stage.thrift, triangles: stage.renderer.info.render.triangles }); }, 5000);
  if (location.hostname === 'localhost') window.__watch = { S, J, hands, swing, chrono, camera, stem, mission, crownIn, crownOut, pickJob, go, cover, openProject, cut: () => cut($('.plate', projects[S.open])), takeOut, cur, shown, audio, stage, level, get watch() { return watch; } };
}
