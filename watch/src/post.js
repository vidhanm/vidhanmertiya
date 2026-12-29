import * as THREE from 'three';

const SHUTTER = 1 / 60; // seconds of travel in one smear, so the refresh rate does not change the look

const VERT = 'varying vec2 vUv; void main(){ vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }';
const IGN = 'float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }';

// The first level thresholds each tap before it averages them, so that a glint of a few pixels survives, and
// it leans bright taps down, so that the glint cannot flash as it moves. Five taps, as it is the large one.
const FIRST = /* glsl */`
  uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uThreshold; varying vec2 vUv;
  vec4 at(float x, float y, float w){
    vec3 c = min(max(texture2D(tSrc, vUv + uTexel * vec2(x, y)).rgb, 0.), 900.);
    float l = dot(c, vec3(.2126, .7152, .0722)); w /= 1. + .01 * l;
    return vec4(c * smoothstep(uThreshold * .5, uThreshold * 1.25 + 1e-4, l) * w, w);
  }
  void main(){
    vec4 s = at(0., 0., 4.) + at(-1., -1., 1.) + at(1., -1., 1.) + at(-1., 1., 1.) + at(1., 1., 1.);
    gl_FragColor = vec4(s.rgb / s.a, 1.);
  }`;

// 13 taps as five overlapping boxes, so that the wide levels stay round and steady.
const DOWN = /* glsl */`
  uniform sampler2D tSrc; uniform vec2 uTexel; varying vec2 vUv;
  vec3 at(float x, float y){ return texture2D(tSrc, vUv + uTexel * vec2(x, y)).rgb; }
  void main(){
    vec3 a = at(-2., 2.), b = at(0., 2.), c = at(2., 2.), d = at(-2., 0.), e = at(0., 0.), f = at(2., 0.), g = at(-2., -2.), h = at(0., -2.), i = at(2., -2.);
    vec3 inner = at(-1., 1.) + at(1., 1.) + at(-1., -1.) + at(1., -1.);
    gl_FragColor = vec4(inner * .125 + e * .125 + (b + d + f + h) * .0625 + (a + c + g + i) * .03125, 1.);
  }`;

const UP = /* glsl */`
  uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uScale; varying vec2 vUv;
  vec3 at(float x, float y){ return texture2D(tSrc, vUv + uTexel * vec2(x, y)).rgb; }
  void main(){
    vec3 o = at(0., 0.) * 4. + (at(-1., 0.) + at(1., 0.) + at(0., -1.) + at(0., 1.)) * 2. + at(-1., -1.) + at(1., -1.) + at(-1., 1.) + at(1., 1.);
    gl_FragColor = vec4(o * uScale / 16., 1.);
  }`;

// The light source is a disc and a halo around the sun, cut out wherever something stands in front. The
// scene's alpha says where: the sky writes 0. Alpha comes with the colour resolve; depth would cost its own.
const MASK = /* glsl */`
  uniform sampler2D tSrc; uniform vec2 uTexel, uSun; uniform float uAspect; varying vec2 vUv;
  float cover(float x, float y){ return texture2D(tSrc, vUv + uTexel * vec2(x, y)).a; }
  void main(){
    vec2 d = vUv - uSun; d.x *= uAspect; float r2 = dot(d, d);
    float vis = 1. - clamp((cover(-1., -1.) + cover(1., -1.) + cover(-1., 1.) + cover(1., 1.)) * .25, 0., 1.);
    gl_FragColor = vec4(vis * (exp(-r2 * 220.) + .12 * exp(-r2 * 14.)), 0., 0., 1.);
  }`;

// Two passes of 8 taps give the reach of 64: the first fills the gaps that the second steps over.
const RAYS = /* glsl */`
  uniform sampler2D tSrc; uniform vec2 uSun; uniform float uStride, uDecay; varying vec2 vUv;
  ${IGN}
  void main(){
    vec2 ray = (uSun - vUv) * uStride * (.95 / 64.); float j = uStride > 1. ? .5 : ign(gl_FragCoord.xy);
    float sum = 0., total = 0., w = 1.;
    for (int i = 0; i < 8; i++) { sum += texture2D(tSrc, vUv + ray * (float(i) + j - .5)).r * w; total += w; w *= uDecay; }
    gl_FragColor = vec4(sum / total, 0., 0., 1.);
  }`;

const FINAL = /* glsl */`
  uniform sampler2D tDiffuse, tBloom, tShafts; uniform vec2 uRes, uVel, uCenter;
  uniform float uPixel, uRetro, uTime, uFlash, uFade, uSplit, uRatio, uZoom, uBloom;
  uniform vec3 uShaftColor, uLift, uGamma, uGain; uniform float uSaturation, uContrast, uVignette, uGrain; varying vec2 vUv;
  float bayer(vec2 p){ ivec2 q = ivec2(mod(p, 4.)); int m[16] = int[16](0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5); return (float(m[q.x + q.y * 4]) + .5) / 16. - .5; }
  float hash(vec2 p){ vec3 q = fract(p.xyx * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
  ${IGN}
  void main(){
    vec2 uv = vUv, cell = vec2(max(uPixel, 1.)) / uRes;
    if (uPixel > 1.01) uv = (floor(uv / cell) + .5) * cell;
    vec2 d = uv - .5; float r2 = dot(d, d);
    vec2 o = d * r2 * .006 * uSplit;

    vec2 vel = uVel + (uv - uCenter) * uZoom;
    float speed = length(vel * uRes) / uRatio, smear = smoothstep(1.5, 4., speed);
    vec3 c = vec3(0.);
    if (smear < 1.) c = vec3(texture2D(tDiffuse, uv + o).r, texture2D(tDiffuse, uv).g, texture2D(tDiffuse, uv - o).b);
    if (smear > 0.) {
      vel *= min(1., 24. / speed);
      vec3 m = vec3(0.); float j = ign(gl_FragCoord.xy);
      for (int i = 0; i < 8; i++) m += texture2D(tDiffuse, uv + vel * ((float(i) + j) / 8. - .5)).rgb;
      c = mix(c, m / 8., smear);
    }
    if (uBloom > 0.) c += texture2D(tBloom, uv).rgb * uBloom;
    if (dot(uShaftColor, vec3(1.)) > 0.) {
      c += uShaftColor * texture2D(tShafts, uv).r;
    }
    c *= 1. - r2 * uVignette * uSplit;
    gl_FragColor = vec4(c, 1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    vec3 q = gl_FragColor.rgb;

    if (uRetro < 1.) {
      vec3 g = pow(max(q * uGain + uLift * (1. - q), 0.), 1. / uGamma);
      g = clamp(mix(vec3(dot(g, vec3(.2126, .7152, .0722))), g, uSaturation), 0., 1.);
      q = mix(mix(g, g * g * (3. - 2. * g), uContrast - 1.), q, uRetro);
    }

    if (uRetro > 0.) q = mix(q, floor(q * 31. + .5 + bayer(floor(vUv / cell)) * .9) / 31., uRetro);

    // New noise 24 times a second, as film does. It is redrawn, never slid, so it cannot swim.
    float l = clamp(dot(q, vec3(.2126, .7152, .0722)), 0., 1.);
    float n = hash(gl_FragCoord.xy + mod(floor(uTime * 24.), 97.) * vec2(17.31, 41.77));
    q += (n - .5) * uGrain * (.35 + 2.6 * l * (1. - l)) * (1. - uRetro);
    gl_FragColor = vec4(mix(q * uFade, vec3(1.), uFlash), 1.);
  }`;

import { TIER } from './tier.js';
export function createPost({ renderer, mobile }) {
  const LEVELS = mobile ? 5 : 6, SHAFT_DIV = mobile ? 6 : 4;
  const bloom = { enabled: true, strength: 0.055, radius: 0.5, threshold: 2.2 };
  const shafts = { enabled: false, pos: new THREE.Vector2(0.5, 0.7), strength: 0.6, color: new THREE.Color(0xffd9a8), decay: 0.965 };
  const motion = { enabled: !mobile, shift: new THREE.Vector2(), zoom: 0, center: new THREE.Vector2(0.5, 0.5) };
  const grade = { lift: new THREE.Color(0, 0, 0), gamma: new THREE.Color(1, 1, 1), gain: new THREE.Color(1, 1, 1), saturation: 1, contrast: 1, vignette: 0.75, grain: 0.022 };

  const target = (opts) => new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: false, ...opts });
  const sceneRT = target({ depthBuffer: true, samples: TIER < 2 ? 2 : 4 });
  // Bloom needs no alpha, and the packed format halves what it reads and writes.
  const mips = Array.from({ length: LEVELS }, () => target(renderer.extensions.has('EXT_color_buffer_float') ? { format: THREE.RGBFormat, type: THREE.UnsignedInt101111Type } : {}));
  const rayA = target({ format: THREE.RedFormat }), rayB = target({ format: THREE.RedFormat });

  const tri = new THREE.BufferGeometry(); tri.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
  const quad = new THREE.Mesh(tri); quad.frustumCulled = false;
  const eye = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const material = (fragmentShader, uniforms, extra) => new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader, uniforms, depthTest: false, depthWrite: false, ...extra });
  const src = () => ({ tSrc: { value: null }, uTexel: { value: new THREE.Vector2() } });
  const first = material(FIRST, { ...src(), uThreshold: { value: 1 } });
  const down = material(DOWN, src());
  const up = material(UP, { ...src(), uScale: { value: 1 } }, { blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor });
  const mask = material(MASK, { tSrc: { value: sceneRT.texture }, uTexel: { value: new THREE.Vector2() }, uSun: { value: shafts.pos }, uAspect: { value: 1 } });
  const rays = material(RAYS, { tSrc: { value: null }, uSun: { value: shafts.pos }, uStride: { value: 1 }, uDecay: { value: 1 } });

  const uniforms = Object.fromEntries(Object.entries({ uPixel: 1, uRetro: 0, uTime: 0, uFlash: 0, uFade: 1, uSplit: 1 }).map(([k, value]) => [k, { value }]));
  const F = {
    ...uniforms,
    tDiffuse: { value: sceneRT.texture }, tBloom: { value: mips[0].texture }, tShafts: { value: null },
    uRes: { value: new THREE.Vector2(4, 4) }, uRatio: { value: 1 },
    uBloom: { value: 0 }, uShaftColor: { value: new THREE.Color(0, 0, 0) }, uVel: { value: new THREE.Vector2() }, uZoom: { value: 0 }, uCenter: { value: motion.center },
    uLift: { value: grade.lift }, uGamma: { value: grade.gamma }, uGain: { value: grade.gain }, uSaturation: { value: 1 }, uContrast: { value: 1 }, uVignette: { value: 0.75 }, uGrain: { value: 0 },
  };
  const final = material(FINAL, F);

  function draw(mat, to) { quad.material = mat; renderer.setRenderTarget(to); renderer.render(quad, eye); }
  function pass(mat, from, to) { const u = mat.uniforms; u.tSrc.value = from.texture; u.uTexel?.value.set(1 / from.width, 1 / from.height); draw(mat, to); }

  function setSize(cssWidth, cssHeight, ratio) {
    const w = Math.max(1, Math.floor(cssWidth * ratio)), h = Math.max(1, Math.floor(cssHeight * ratio));
    sceneRT.setSize(w, h); F.uRes.value.set(w, h); F.uRatio.value = ratio;
    mips.forEach((m, i) => m.setSize(Math.max(1, w >> (i + 1)), Math.max(1, h >> (i + 1))));
    const sw = Math.max(1, Math.round(w / SHAFT_DIV)), sh = Math.max(1, Math.round(h / SHAFT_DIV));
    rayA.setSize(sw, sh); rayB.setSize(sw, sh);
    mask.uniforms.uTexel.value.set(1 / w, 1 / h); mask.uniforms.uAspect.value = w / h;
  }

  function renderBloom() {
    first.uniforms.uThreshold.value = Math.max(0, bloom.threshold);
    pass(first, sceneRT, mips[0]);
    for (let i = 1; i < LEVELS; i++) pass(down, mips[i - 1], mips[i]);
    const k = 2 * bloom.radius; let sum = 1; // at 0.5 every level counts the same, so a strong glow spreads wide
    up.uniforms.uScale.value = k;
    renderer.autoClear = false;
    for (let i = LEVELS - 2; i >= 0; i--) { pass(up, mips[i + 1], mips[i]); sum = sum * k + 1; }
    renderer.autoClear = true;
    // Nine times the average level is what the same strength gave with UnrealBloomPass.
    F.uBloom.value = (bloom.strength * 9) / sum;
  }

  function renderShafts(fade) {
    draw(mask, rayA);
    const d = shafts.decay;
    rays.uniforms.uStride.value = 1; rays.uniforms.uDecay.value = d; pass(rays, rayA, rayB);
    rays.uniforms.uStride.value = 8; rays.uniforms.uDecay.value = d ** 8; pass(rays, rayB, rayA);
    F.tShafts.value = rayA.texture;
    F.uShaftColor.value.copy(shafts.color).multiplyScalar(shafts.strength * fade);
  }

  function render(scene, camera, dt) {
    const off = Math.max(Math.abs(shafts.pos.x - 0.5), Math.abs(shafts.pos.y - 0.5));
    const fade = shafts.enabled && shafts.strength > 0 ? 1 - THREE.MathUtils.smoothstep(off, 0.45, 0.85) : 0;
    // Where nothing draws, the sun shows through.
    const alpha = renderer.getClearAlpha(); renderer.setClearAlpha(0);
    renderer.setRenderTarget(sceneRT); renderer.render(scene, camera);
    renderer.setClearAlpha(alpha);

    if (bloom.enabled && bloom.strength > 0) renderBloom(); else F.uBloom.value = 0;
    if (fade > 0) renderShafts(fade); else F.uShaftColor.value.setRGB(0, 0, 0);
    // A long gap between frames is a stall or a hidden tab, not speed.
    const k = !mobile && motion.enabled && uniforms.uPixel.value <= 1.01 && dt < 0.1 ? SHUTTER / Math.max(dt, 1 / 240) : 0;
    F.uVel.value.copy(motion.shift).multiplyScalar(k); F.uZoom.value = motion.zoom * k;
    F.uSaturation.value = grade.saturation; F.uContrast.value = grade.contrast; F.uVignette.value = grade.vignette; F.uGrain.value = grade.grain;
    draw(final, null);
  }

  // Every program is built now, so that no effect stalls the frame in which it first appears.
  setSize(4, 4, 1);
  draw(first, mips[0]); draw(down, mips[1]); draw(up, mips[0]); draw(mask, rayA); draw(rays, rayB); draw(final, null);
  renderer.setRenderTarget(null);

  return { target: sceneRT, setSize, render, uniforms, bloom, shafts, motion, grade };
}

// hour, lift rgb, gamma rgb, gain rgb, saturation, contrast, vignette, grain
const DAY = [
  [0, 0.000, 0.008, 0.024, 0.96, 0.98, 1.05, 0.89, 0.97, 1.09, 0.76, 1.22, 0.95, 0.034], // moonlit steel blue
  [6, 0.026, 0.008, 0.022, 1.02, 0.97, 1.00, 1.08, 0.97, 0.95, 0.90, 1.08, 0.82, 0.028], // dusty rose dawn
  [9, 0.008, 0.012, 0.018, 1.00, 1.00, 1.02, 0.98, 1.00, 1.03, 0.80, 1.18, 0.70, 0.022], // clean silver morning
  [12, 0.000, 0.018, 0.024, 0.95, 1.01, 1.02, 0.92, 1.03, 1.02, 0.84, 1.25, 0.82, 0.024], // storm teal
  [15, 0.012, 0.008, 0.008, 1.01, 1.00, 0.98, 1.04, 1.00, 0.95, 0.96, 1.15, 0.75, 0.022], // warm neutral
  [17.5, 0.008, 0.006, 0.018, 1.05, 0.98, 0.92, 1.11, 0.99, 0.83, 1.05, 1.22, 0.86, 0.026], // burnt gold
  [19.5, 0.006, 0.008, 0.034, 1.02, 0.96, 1.02, 1.07, 0.96, 1.03, 0.94, 1.16, 0.88, 0.030], // blue hour, a warm trace
  [22, 0.000, 0.004, 0.028, 0.95, 0.95, 1.04, 0.90, 0.94, 1.09, 0.85, 1.20, 0.95, 0.032], // deep navy
];

let from, to, mix = 0;
const at = (n) => from[n] + (to[n] - from[n]) * mix;

export function gradeForHour(h, out) {
  const t = ((h % 24) + 24) % 24;
  let i = DAY.length - 1; while (DAY[i][0] > t) i--;
  from = DAY[i]; to = DAY[(i + 1) % DAY.length];
  const k = (t - from[0]) / ((to[0] || 24) - from[0]); mix = k * k * (3 - 2 * k);
  out.lift.setRGB(at(1), at(2), at(3)); out.gamma.setRGB(at(4), at(5), at(6)); out.gain.setRGB(at(7), at(8), at(9));
  out.saturation = at(10); out.contrast = at(11); out.vignette = at(12); out.grain = at(13);
  return out;
}
