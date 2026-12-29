import * as THREE from 'three';
import { createWorld } from './world.js';
import { createPost } from './post.js';
import { TIER, fail, note } from './tier.js';

export function createStage(canvas, { mobile }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
  if (!renderer.getContext().getExtension('EXT_color_buffer_float') && !renderer.getContext().getExtension('EXT_color_buffer_half_float')) throw new Error('no float targets');
  // A lost context: a visitor who looks at the page gets less work, and one who comes back from another app gets the same page again.
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); if (!document.hidden) fail('context lost'); else document.addEventListener('visibilitychange', () => location.reload(), { once: true }); });
  if (mobile) renderer.debug.onShaderError = (gl, p, v, f) => fail('shader ' + (gl.getShaderInfoLog(f) || gl.getShaderInfoLog(v) || gl.getProgramInfoLog(p) || '').slice(0, 300));
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.95;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = mobile ? THREE.PCFShadowMap : THREE.BasicShadowMap;

  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(26, 1, 0.1, 400);
  const post = createPost({ renderer, mobile });
  // The sky and the sea come after the first picture.
  async function openWorld() { api.world = await createWorld({ renderer, scene, camera, mobile, breathe, warm }); scene.environment = api.world.environment; return api.world; }
  const breathe = () => new Promise((r) => (document.hidden ? setTimeout(r, 30) : requestAnimationFrame(() => setTimeout(r, 0))));
  // Builds the programs of these objects in small groups. The target counts: a program for the screen is not a program for a picture in memory.
  async function warm(objects, eye, target = null, step = () => {}, into = scene) {
    const seen = new Set(), list = []; for (const root of objects) root.traverse((o) => { if (!o.material) return; const key = o.material.uuid + !!o.isInstancedMesh + o.receiveShadow; if (!seen.has(key)) { seen.add(key); list.push(o); } });
    const group = mobile ? 2 : 8; for (let i = 0; i < list.length; i += group) { const old = renderer.getRenderTarget(); renderer.setRenderTarget(target); const jobs = list.slice(i, i + group).map((o) => renderer.compileAsync(o, eye, into)); renderer.setRenderTarget(old); await Promise.all(jobs); step(Math.min(1, (i + group) / list.length)); await breathe(); }
  }

  const key = new THREE.DirectionalLight(), rim = new THREE.DirectionalLight(); key.castShadow = true;
  key.shadow.mapSize.setScalar(TIER < 2 ? 512 : mobile ? 1024 : 2048);
  Object.assign(key.shadow.camera, { left: -3.2, right: 3.2, top: 3.2, bottom: -3.2, near: 1, far: 20 });
  key.shadow.bias = -0.0004; key.shadow.normalBias = 0.012; key.shadow.radius = 5;
  // The jeweller's lamp: a warm pool of light that slides over the watch.
  const spot = new THREE.SpotLight(0xffcf96, 0, 0, 0.27, 1, 0);
  scene.add(key, rim, spot, spot.target);

  const best = Math.min(window.devicePixelRatio || 1, TIER < 2 ? 1 : mobile ? 1.6 : 2); let ratio = mobile ? Math.min(best, 1.3) : best;
  function resize() { const w = window.innerWidth, h = window.innerHeight; renderer.setPixelRatio(ratio); renderer.setSize(w, h, false); post.setSize(w, h, ratio); }
  resize(); window.addEventListener('resize', resize);

  // Holds the frame rate of the display. It learns the refresh interval, then trades resolution for time.
  const least = mobile ? 0.8 : 0.85; let refresh = 1 / 60, mean = 1 / 60, wait = 1.5, good = 0;
  function pace(dt) {
    if (dt > 0.1) return; refresh = Math.max(1 / 144, Math.min(refresh * 1.0005, dt > 0.004 ? Math.min(refresh, dt * 1.02) : refresh)); mean += (dt - mean) * 0.05; wait -= dt; if (wait > 0) return;
    const goal = Math.max(refresh, mobile ? 1 / 60 : 1 / 120); // 60 steady frames keep a phone cool
    if (mean > goal * 1.3 && ratio > least) { ratio = Math.max(least, ratio * 0.86); wait = 1.2; good = 0; resize(); }
    else if (mobile && mean > goal * 1.4 && api.thrift < 3) { api.thrift++; wait = 2; good = 0; note('thrift', String(api.thrift)); }
    else if (mean < goal * 1.06 && ratio < best) { good += dt; if (good > 8) { ratio = Math.min(best, ratio * 1.1); good = -20; wait = 1.2; resize(); } }
  }
  // thrift: 1 slows the mirror, 2 stops the sun rays, 3 stops the glow and the mirror.
  const api = { renderer, scene, camera, world: null, openWorld, warm, breathe, post, key, rim, spot, resize, pace, thrift: TIER < 2 ? 2 : 0, get fps() { return Math.round(1 / mean); }, get ratio() { return ratio; } }; return api;
}
