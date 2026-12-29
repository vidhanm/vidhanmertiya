import * as THREE from 'three';
import { createWorld } from './world.js';
import { createPost } from './post.js';

export function createStage(canvas, { mobile }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.95;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = mobile ? THREE.PCFShadowMap : THREE.BasicShadowMap;

  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(26, 1, 0.1, 400);
  const world = createWorld({ renderer, scene, camera, mobile }), post = createPost({ renderer, mobile });
  scene.environment = world.environment;

  const key = new THREE.DirectionalLight(), rim = new THREE.DirectionalLight(); key.castShadow = true;
  key.shadow.mapSize.setScalar(mobile ? 1024 : 2048);
  Object.assign(key.shadow.camera, { left: -3.2, right: 3.2, top: 3.2, bottom: -3.2, near: 1, far: 20 });
  key.shadow.bias = -0.0004; key.shadow.normalBias = 0.012; key.shadow.radius = 5;
  // The jeweller's lamp: a warm pool of light that slides over the watch.
  const spot = new THREE.SpotLight(0xffcf96, 0, 0, 0.27, 1, 0);
  scene.add(key, rim, spot, spot.target);

  const best = Math.min(window.devicePixelRatio || 1, mobile ? 1.75 : 2); let ratio = best;
  function resize() { const w = window.innerWidth, h = window.innerHeight; renderer.setPixelRatio(ratio); renderer.setSize(w, h, false); post.setSize(w, h, ratio); }
  resize(); window.addEventListener('resize', resize);

  // Holds the frame rate of the display. It learns the refresh interval, then trades resolution for time.
  let refresh = 1 / 60, mean = 1 / 60, wait = 1.5, good = 0;
  function pace(dt) {
    if (dt > 0.1) return; refresh = Math.max(1 / 144, Math.min(refresh * 1.0005, dt > 0.004 ? Math.min(refresh, dt * 1.02) : refresh)); mean += (dt - mean) * 0.05; wait -= dt; if (wait > 0) return;
    const goal = Math.max(refresh, 1 / 120);
    if (mean > goal * 1.3 && ratio > 0.85) { ratio = Math.max(0.85, ratio * 0.86); wait = 1.2; good = 0; resize(); }
    else if (mean < goal * 1.06 && ratio < best) { good += dt; if (good > 8) { ratio = Math.min(best, ratio * 1.1); good = -20; wait = 1.2; resize(); } }
  }
  return { renderer, scene, camera, world, post, key, rim, spot, resize, pace, get ratio() { return ratio; } };
}
