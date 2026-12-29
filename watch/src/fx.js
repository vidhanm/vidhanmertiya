import * as THREE from 'three';
import { toTexture } from './textures.js';

// The name, set very large, behind the watch.
export function bigType(camera) {
  const make = (text) => {
    const c = document.createElement('canvas'); c.width = 2048; c.height = 420; const g = c.getContext('2d'); g.font = '300 400px Jost'; g.letterSpacing = '36px'; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
    const k = Math.min(1, 2000 / g.measureText(text).width); g.setTransform(k, 0, 0, 1, 1024 + 18 * k, 0); g.fillStyle = '#fff'; g.fillText(text, 0, 350);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 420 / 2048), new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, uniforms: { t: { value: toTexture(c, { srgb: false }) }, on: { value: 0 }, sweep: { value: 0 } },
      vertexShader: 'varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: `uniform sampler2D t; uniform float on, sweep; varying vec2 u; void main(){ float a = texture2D(t, u).r; float s = exp(-pow((u.x + (u.y - .5) * .25 - sweep) * 5., 2.));
        float r = smoothstep(0., .35, on * 1.35 - abs(u.x - .5) * 2. * .35 - (1. - on) * .2); vec3 c = mix(vec3(.62,.66,.70), vec3(1.15,1.14,1.08), u.y) + vec3(1.5,1.35,1.1) * s * .8; gl_FragColor = vec4(c, a * r * on); }`,
    })); m.renderOrder = -5; camera.add(m); return m;
  };
  const a = make('VIDHAN'), b = make('MERTIYA');
  return {
    update(on, sweep) {
      const D = 26, h = 2 * D * Math.tan((camera.fov * Math.PI) / 360), w = h * camera.aspect, s = w * 0.365, x = w * 0.30;
      a.position.set(-x, h * 0.015, -D); b.position.set(x, h * 0.015, -D);
      for (const m of [a, b]) { m.scale.setScalar(s); m.material.uniforms.on.value = on; m.material.uniforms.sweep.value = sweep - (m === b ? 1 : 0); m.visible = on > 0.004; }
    },
  };
}

const POINTS = {
  vertexShader: `attribute vec4 data; varying float vA; uniform float px; void main(){ vA = data.x; vec4 p = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * p; gl_PointSize = data.y * px / -p.z; }`,
  fragmentShader: `varying float vA; uniform vec3 col; void main(){ float d = length(gl_PointCoord - .5); gl_FragColor = vec4(col * vA, smoothstep(.5, 0., d) * min(vA, 1.)); }`,
};
function points(n, color) {
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('data', new THREE.BufferAttribute(new Float32Array(n * 4), 4).setUsage(THREE.DynamicDrawUsage));
  const m = new THREE.Points(g, new THREE.ShaderMaterial({ ...POINTS, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { px: { value: 1 }, col: { value: new THREE.Color(...color) } } })); m.frustumCulled = false; return m;
}

export function dust(n) {
  const m = points(n, [0.55, 0.68, 0.85]), s = Array.from({ length: n }, () => ({ x: (Math.random() - 0.5) * 16, y: (Math.random() - 0.5) * 9, z: Math.random() * 11 - 4, k: Math.random() * 9, w: 0.012 + Math.random() ** 4 * 0.10 }));
  return { mesh: m, update(t, px, amount) {
    const p = m.geometry.attributes.position, d = m.geometry.attributes.data; m.material.uniforms.px.value = px;
    s.forEach((q, i) => { p.setXYZ(i, q.x + Math.sin(t * 0.13 + q.k) * 0.6, ((q.y + t * 0.05 + 4.5) % 9) - 4.5, q.z + Math.cos(t * 0.1 + q.k * 2) * 0.4); d.setXYZW(i, amount * (0.12 + 0.25 * (0.5 + 0.5 * Math.sin(t * 0.7 + q.k * 5))), q.w, 0, 0); }); p.needsUpdate = d.needsUpdate = true;
  } };
}

export function sparks(n) {
  const m = points(n, [9, 4.2, 1.5]); let list = []; m.visible = false;
  return { mesh: m,
    burst(origin) { list = Array.from({ length: n }, () => { const a = Math.random() * 6.28, u = Math.random() * 2 - 1, r = Math.sqrt(1 - u * u), v = 3 + Math.random() ** 2 * 15; return { p: origin.clone(), v: new THREE.Vector3(Math.cos(a) * r * v, Math.sin(a) * r * v, u * v), l: 0.5 + Math.random() * 1.4, t: 0, w: 0.02 + Math.random() * 0.05 }; }); m.visible = true; },
    update(dt, px) {
      if (!m.visible) return; const p = m.geometry.attributes.position, d = m.geometry.attributes.data; m.material.uniforms.px.value = px; let alive = 0;
      list.forEach((q, i) => { q.t += dt; const k = Math.max(0, 1 - q.t / q.l); if (k) alive++; q.v.multiplyScalar(Math.exp(-dt * 2.2)); q.v.y -= 5 * dt; q.p.addScaledVector(q.v, dt); p.setXYZ(i, q.p.x, q.p.y, q.p.z); d.setXYZW(i, k * k, q.w, 0, 0); });
      p.needsUpdate = d.needsUpdate = true; if (!alive) m.visible = false;
    } };
}

// A true barrier-grid picture: eight frames share one disc in thin slices, and a slit mask shows one frame at a time.
export function barrierDisc(texture) {
  texture.colorSpace = THREE.NoColorSpace; texture.generateMipmaps = false; texture.minFilter = THREE.LinearFilter;
  return new THREE.ShaderMaterial({
    uniforms: { t: { value: texture }, turn: { value: 0 }, lamp: { value: 1 } }, side: THREE.DoubleSide,
    vertexShader: 'varying vec3 p; varying vec3 n; varying vec3 v; void main(){ p = position; vec4 w = modelViewMatrix * vec4(position, 1.); v = -w.xyz; n = normalMatrix * normal; gl_Position = projectionMatrix * w; }',
    fragmentShader: `uniform sampler2D t; uniform float turn, lamp; varying vec3 p, n, v;
      void main(){
        vec2 q = vec2(-p.x, p.y) / 1.16; float r = length(q), S = 132., N = 8.;
        float a = atan(q.y, q.x) / 6.2831853 * S + r * 11.;     // the slices follow a spiral
        float cell = fract(a) * N, frame = floor(cell);          // which frame is printed at this point
        float slit = fract(a - turn), aa = max(fwidth(a), .002);  // where the mask is open
        float open = smoothstep(0., aa, slit) * (1. - smoothstep(1. / N, 1. / N + aa, slit)); open = mix(open, 1. / N, smoothstep(.35, .9, aa));
        vec2 uv = q * .56 + vec2(.5, .47); vec2 inb = step(vec2(.004), uv) * step(uv, vec2(.996));
        float live = floor(mod(turn * N + .5, N));
        vec3 im = mix(vec3(1., 0., 0.), texture2D(t, vec2((clamp(uv.x, .004, .996) + frame) / N, uv.y)).rgb, inb.x * inb.y);
        vec3 near = mix(vec3(1., 0., 0.), texture2D(t, vec2((clamp(uv.x, .004, .996) + live) / N, uv.y)).rgb, inb.x * inb.y);
        float field = .78 + .22 * smoothstep(1., .1, r);
        vec3 paper = vec3(.86, .88, .90) * field;
        vec3 c = paper * im.r * open * 2.6 + paper * near.r * .30;  // light also leaks through the mask
        c = mix(c, vec3(.004), 1. - smoothstep(0., .2, near.r + open * im.r));
        c += vec3(1.6, 5., 3.6) * near.g * .9;
        float ring = smoothstep(.012, .0, abs(r - .965)); c += ring * vec3(.5, .52, .55) * .4;
        float spec = pow(max(0., dot(normalize(n), normalize(normalize(v) + vec3(-.3, .5, .4)))), 60.);
        gl_FragColor = vec4(c * lamp + spec * .0, 1.);
      }`,
  });
}

// One year of GitHub as light: a bar for each day, clockwise from the oldest day at 12 o'clock.
export function yearRing(days) {
  const n = days.length, most = Math.max(...days), g = new THREE.InstancedBufferGeometry(), box = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0); g.index = box.index; g.setAttribute('position', box.attributes.position);
  const d = new Float32Array(n * 2); days.forEach((c, i) => d.set([i / n, Math.sqrt(c / most)], i * 2)); g.setAttribute('day', new THREE.InstancedBufferAttribute(d, 2)); g.instanceCount = n;
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({
    transparent: true, uniforms: { on: { value: 0 }, pick: { value: -1 }, time: { value: 0 } },
    vertexShader: `attribute vec2 day; uniform float on, pick, time; varying float vH, vC, vP; void main(){
      float a = day.x * 6.2831853, grow = smoothstep(day.x * .7, day.x * .7 + .3, on); vP = 1. - smoothstep(.0, .0016, abs(day.x - pick)); vC = day.y; vH = position.y;
      float len = (.035 + 1.25 * day.y * (1. + .05 * sin(time * 1.7 + day.x * 60.)) + .10 * vP) * grow; vec3 p = vec3(position.x * mix(.021, .034, vP), 2.42 + position.y * len, position.z * .05 + .02);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(p.x * cos(a) + p.y * sin(a), p.y * cos(a) - p.x * sin(a), p.z, 1.); }`,
    fragmentShader: `uniform float on; varying float vH, vC, vP; void main(){ vec3 c = mix(vec3(.05,.16,.14), mix(vec3(.10,.85,.60), vec3(1.5,2.6,1.9), vC * vC), step(.001, vC)) * (.45 + .75 * vH);
      gl_FragColor = vec4(mix(c, vec3(3.2, .55, .30), vP), min(1., on * 3.)); }`,
  })); m.frustumCulled = false; m.visible = false; return m;
}

// 00:07. The view through a rifled barrel with seven grooves. A light stands behind the watch, and the barrel hides all that is outside its mouth.
// Before it opens, the mouth is a white dot that runs across the dark and leaves other dots behind it.
export function gunBarrel() {
  const u = { at: { value: new THREE.Vector2() }, hole: { value: 1 }, aspect: { value: 1 }, on: { value: 0 }, t: { value: 0 }, time: { value: 0 }, lean: { value: new THREE.Vector2() } };
  const vertexShader = (z) => `varying vec2 q; uniform float aspect; void main(){ q = vec2(position.x * aspect, position.y); gl_Position = vec4(position.xy, ${z}, 1.); }`;
  const pars = `varying vec2 q; uniform vec2 at, lean; uniform float hole, aspect, on, t, time;
    float open(){ float k = clamp((t - 1.25) / .85, 0., 1.); return 1. - pow(1. - k, 4.); }
    vec2 mouth(){ float k = clamp(t / 1.15, 0., 1.); return vec2(mix(-aspect - .2, at.x, k), at.y); }
    float size(){ return mix(.085, hole, open()); }`;
  const quad = (z, order, fragmentShader, depthTest) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, depthTest, uniforms: u, vertexShader: vertexShader(z), fragmentShader: pars + fragmentShader })); m.frustumCulled = false; m.renderOrder = order; m.layers.set(1); m.visible = false; return m; };
  const light = quad('.99999', -30, `void main(){ vec2 p = q - mouth(); float r = length(p) / hole; vec3 c = mix(vec3(.93, .92, .88), vec3(.30, .33, .37), smoothstep(.15, 1.05, r + .10 * p.y / hole));
      c = mix(vec3(.95), c, open()); gl_FragColor = vec4(c, on); }`, true);
  const steel = quad('-.99', 60, `
    float n1(float x){ float i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(fract(sin(i * 127.1) * 43758.5), fract(sin((i + 1.) * 127.1) * 43758.5), f); }
    void main(){
      vec2 p = q - mouth(); float s = size(), o = open(), r = length(p), aa = fwidth(r) * 1.2, inside = 1. - smoothstep(s - aa, s + aa, r);
      // The wall of a tube in perspective: the depth is one divided by the radius. The far rings lean with the pointer.
      vec2 w = p - lean * (s / max(r, s)); float wr = max(length(w), .001), depth = s / wr, ang = atan(w.y, w.x);
      float turn = ang * 7. + depth * 11. + time * .22, land = sin(turn), edge = fwidth(turn) + .10, groove = smoothstep(-edge, edge, land);
      float wall = pow(abs(cos(turn)), 14.) * sign(cos(turn));
      float grain = n1(depth * 260.) * .5 + n1(depth * 71. + 9.) * .5, sheen = .55 + .45 * sin(ang * 2. + 1.1 + time * .1);
      vec3 c = mix(vec3(.060, .070, .085), vec3(.30, .325, .36), groove) * (.55 + .45 * grain) * (.45 + .75 * sheen);
      c += vec3(.75, .80, .86) * max(wall, 0.) * .55; c *= 1. - .75 * max(-wall, 0.);
      c *= pow(depth, 1.75) * 1.5;                                   // the light comes from the far end
      c += vec3(.95, .94, .90) * exp(-(r - s) * 26. / max(s, .1)) * .55;   // the polished lip
      c *= o * smoothstep(1.3, 2.0, t);
      // Dots that stay for a moment behind the running one.
      float dots = 0.; for (int i = 0; i < 4; i++) { float x = mix(-aspect - .2, at.x, (float(i) + .35) / 4.15), born = (float(i) + .35) / 4.15 * 1.15; dots += (1. - smoothstep(.085 - aa, .085 + aa, length(q - vec2(x, at.y)))) * step(born, t) * exp(-(t - born) * 5.5); }
      c += vec3(.95) * min(dots, 1.);
      float plug = inside * (1. - smoothstep(1.2, 1.55, t)); c = mix(c, vec3(.95), plug);   // the running dot is only light
      gl_FragColor = vec4(c, max(1. - inside, plug) * on); }`, false);
  return { meshes: [light, steel], u, get shown() { return u.on.value > 0.003; },
    update(on, dt, calm) { const x = u; if (on && x.on.value < 0.003) x.t.value = calm ? 9 : 0; x.on.value = on ? 1 : x.on.value * Math.exp(-dt * 9); if (!on && x.on.value < 0.003) x.on.value = 0; x.t.value += dt; if (!calm) x.time.value += dt; for (const m of this.meshes) m.visible = x.on.value > 0; } };
}
