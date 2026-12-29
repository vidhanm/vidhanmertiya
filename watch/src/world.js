import * as THREE from 'three';

// The world around the watch: a scattering sky, a sea, the mirror image of the watch in that sea, and the light that the steel reflects.
// Everything follows one float, the hour. The sky lives in one small texture, so the sea can look it up too.

const RAD = Math.PI / 180;
const SLOPE = 0.0693;     // the sea falls away by this much, so the horizon sits at 30% below the middle of the frame
const HALF = Math.tan(13 * RAD);
const ORDER = [4, 0, 8, 2, 6, 1, 7, 3, 5];

// ---------------------------------------------------------------- the day
// sun, moon: elevation in degrees, and the tangent of the azimuth (negative is left of the watch).
// Colours: `key` big soft boxes, `fill` the cool side, `zenith` and `glow` the sky in the steel, `sea` the body of the water.
const DAY = [
  { h: 0, sun: [-50, 0.1], moon: [13.4, -0.150], moonE: 0.45, gain: 9, sat: 0.8, tint: 0x9fc0ff, cover: 0.1, thick: 0.4, haze: 0.8, chop: 0.62, stars: 1, sea: 0x020a12, key: 0xb9d0ff, keyI: 0.50, fill: 0x5f8fe0, fillI: 0.55, zenith: 0x1a2f5c, glow: 0x7fa4e0, glowI: 0.30, rim: 0xa9c6ff, rimI: 1.1 },
  { h: 3.5, sun: [-26, -0.2], moon: [5, 0.05], moonE: 0.27, gain: 9, sat: 0.9, tint: 0x9fc0ff, cover: 0.22, thick: 0.6, haze: 1.6, chop: 0.55, stars: 0.9, sea: 0x020a12, key: 0xb4ccff, keyI: 0.42, fill: 0x587fd0, fillI: 0.5, zenith: 0x16264c, glow: 0x6f90d0, glowI: 0.28, rim: 0x9fbcff, rimI: 0.8 },
  { h: 5.1, sun: [-4.6, -0.2], moon: [-6, 0.12], moonE: 0, gain: 110, sat: 0.7, tint: 0x8fb0ff, cover: 0.42, thick: 0.6, haze: 2.4, chop: 0.5, stars: 0.35, sea: 0x040f18, key: 0xc9d2ff, keyI: 0.52, fill: 0x6f86cf, fillI: 0.55, zenith: 0x26386c, glow: 0xd08fa0, glowI: 0.45, rim: 0xe0a8b8, rimI: 0.9 },
  { h: 6, sun: [1.7, -0.182], moon: [-14, 0.12], moonE: 0, gain: 3.6, sat: 0.72, tint: 0xffdfe6, cover: 0.44, thick: 0.7, haze: 3.4, chop: 0.45, stars: 0.02, sea: 0x07141c, key: 0xffd9cc, keyI: 0.66, fill: 0x8ea0d8, fillI: 0.6, zenith: 0x3b4a78, glow: 0xffa884, glowI: 0.75, rim: 0xffb48c, rimI: 1.7 },
  { h: 7.2, sun: [8, -0.21], moon: [-20, 0.1], moonE: 0, gain: 1.7, sat: 0.7, tint: 0xffeedd, cover: 0.42, thick: 0.75, haze: 2.4, chop: 0.55, stars: 0, sea: 0x08181f, key: 0xffe6d2, keyI: 0.80, fill: 0x9ab4dc, fillI: 0.6, zenith: 0x40587c, glow: 0xffd0a4, glowI: 0.72, rim: 0xffd2a6, rimI: 1.5 },
  { h: 9, sun: [27, -0.12], moon: [-30, 0], moonE: 0, gain: 2.0, sat: 0.58, tint: 0xd6f0ff, cover: 0.46, thick: 0.9, haze: 1.5, chop: 0.8, stars: 0, sea: 0x061a22, key: 0xfff4e6, keyI: 0.95, fill: 0xa9ccec, fillI: 0.68, zenith: 0x40647e, glow: 0xd8ecf4, glowI: 0.62, rim: 0xe6f2ff, rimI: 0.9 },
  { h: 12, sun: [56, 0.05], moon: [-40, 0], moonE: 0, gain: 1.7, sat: 0.36, tint: 0xc4e6ea, cover: 0.62, thick: 1.5, haze: 1.6, chop: 1.05, stars: 0, sea: 0x04191e, key: 0xf4fbff, keyI: 1.0, fill: 0x9cc6d2, fillI: 0.70, zenith: 0x36565f, glow: 0xcfe4e6, glowI: 0.6, rim: 0xd8f0f4, rimI: 0.75 },
  { h: 15, sun: [31, -0.1], moon: [-30, 0], moonE: 0, gain: 1.9, sat: 0.55, tint: 0xf2ecd8, cover: 0.52, thick: 1.1, haze: 1.9, chop: 0.95, stars: 0, sea: 0x07191d, key: 0xfff0d8, keyI: 0.95, fill: 0x9fbccc, fillI: 0.62, zenith: 0x42586a, glow: 0xf4dcb4, glowI: 0.68, rim: 0xffe6bc, rimI: 1.1 },
  { h: 17, sun: [8.2, -0.200], moon: [-16, -0.1], moonE: 0, gain: 1.5, sat: 0.8, tint: 0xffe2c0, cover: 0.44, thick: 0.9, haze: 2.4, chop: 0.8, stars: 0, sea: 0x0a171a, key: 0xffdca8, keyI: 0.84, fill: 0x8ea4c4, fillI: 0.55, zenith: 0x40506e, glow: 0xffb868, glowI: 0.95, rim: 0xffbe70, rimI: 2.0 },
  { h: 17.6, sun: [4.2, -0.190], moon: [-12, -0.1], moonE: 0, gain: 1.8, sat: 0.85, tint: 0xffdcb4, cover: 0.45, thick: 0.9, haze: 2.7, chop: 0.75, stars: 0, sea: 0x0a1518, key: 0xffcf94, keyI: 0.78, fill: 0x8090b8, fillI: 0.5, zenith: 0x3a4468, glow: 0xff9a48, glowI: 1.05, rim: 0xffa650, rimI: 2.3 },
  { h: 18.4, sun: [-0.6, -0.178], moon: [-6, -0.1], moonE: 0, gain: 6, sat: 0.9, tint: 0xffdcd0, cover: 0.48, thick: 0.8, haze: 2.6, chop: 0.7, stars: 0, sea: 0x08121a, key: 0xffc4b0, keyI: 0.62, fill: 0x7484c0, fillI: 0.5, zenith: 0x30386a, glow: 0xff7a50, glowI: 0.85, rim: 0xff9468, rimI: 1.6 },
  { h: 19.5, sun: [-4.4, -0.17], moon: [-3, -0.12], moonE: 0, gain: 230, sat: 0.85, tint: 0x7fa6ff, cover: 0.26, thick: 0.65, haze: 2.0, chop: 0.65, stars: 0.22, sea: 0x04101c, key: 0xbccfff, keyI: 0.54, fill: 0x5c86d8, fillI: 0.58, zenith: 0x20386c, glow: 0xc08a90, glowI: 0.45, rim: 0x9ab4f0, rimI: 0.9 },
  { h: 20.6, sun: [-8, -0.1], moon: [3.5, -0.19], moonE: 0.36, gain: 60, sat: 0.9, tint: 0xa8c4ff, cover: 0.42, thick: 0.7, haze: 1.8, chop: 0.7, stars: 0.75, sea: 0x030c16, key: 0xb0c8ff, keyI: 0.48, fill: 0x5480d8, fillI: 0.55, zenith: 0x1a3060, glow: 0x7a96d0, glowI: 0.34, rim: 0xa4c0ff, rimI: 1.0 },
  { h: 22, sun: [-24, 0], moon: [8.2, -0.185], moonE: 0.54, gain: 9, sat: 0.72, tint: 0xa8c8ff, cover: 0.52, thick: 0.9, haze: 1.8, chop: 0.8, stars: 0.8, sea: 0x020b13, key: 0xbcd4ff, keyI: 0.52, fill: 0x5c8cdc, fillI: 0.55, zenith: 0x182e58, glow: 0x86a8e0, glowI: 0.36, rim: 0xb4d0ff, rimI: 1.3 },
];
const FIELD = {}; let width = 0;
const ROWS = DAY.map((d) => Object.entries(d).flatMap(([k, v]) => {
  const a = /^(tint|sea|key|fill|zenith|glow|rim)$/.test(k) ? new THREE.Color(v).toArray() : k === 'gain' ? [Math.log(v)] : [v].flat();
  if (!FIELD[k]) { FIELD[k] = [width, a.length]; width += a.length; } return a;
}));

// Monotone cubic through the rows, closed at midnight: no jump, no overshoot, no stop at a row.
function sampleDay(h, out) {
  const n = ROWS.length, at = (i) => ROWS[((i % n) + n) % n][0] + 24 * Math.floor(i / n), row = (i) => ROWS[((i % n) + n) % n];
  let i = n - 1; while (i > 0 && at(i) > h) i--;
  const w = at(i + 1) - at(i), t = (h - at(i)) / w, a = at(i) - at(i - 1), b = at(i + 2) - at(i + 1), t2 = t * t, t3 = t2 * t;
  for (let c = 1; c < width; c++) {
    const p = row(i)[c], q = row(i + 1)[c], s = (q - p) / w, s0 = (p - row(i - 1)[c]) / a, s1 = (row(i + 2)[c] - q) / b;
    const m0 = s0 * s <= 0 ? 0 : (2 * s0 * s) / (s0 + s), m1 = s * s1 <= 0 ? 0 : (2 * s * s1) / (s + s1);
    out[c] = p * (2 * t3 - 3 * t2 + 1) + w * m0 * (t3 - 2 * t2 + t) + q * (3 * t2 - 2 * t3) + w * m1 * (t3 - t2);
  }
}

// ---------------------------------------------------------------- shaders
const FULL = 'varying vec2 vUv; void main(){ vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }';

// Directions use the frame of the sea: x right, y up, z toward the camera.
const SKY = /* glsl */`
  const float SKY_A = .76, SKY_K = .35;
  vec2 skyUv(vec3 d){ return vec2(.5 + atan(d.x, -d.z) / (2. * SKY_A), 1. - exp(-asin(clamp(d.y, 0., 1.)) / SKY_K)); }
  vec3 skyDir(vec2 uv){ float a = (uv.x - .5) * 2. * SKY_A, e = -SKY_K * log(max(1. - uv.y, 1e-4)); return vec3(sin(a) * cos(e), sin(e), -cos(a) * cos(e)); }
  float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }`;

const AIR = /* glsl */`
  const float RG = 6360., RT = 6460.;
  const vec3 BR = vec3(5.802, 13.558, 33.1) * 1e-3, BO = vec3(.650, 1.881, .085) * 1e-3; const float BM = 4.0e-3, BA = 4.4e-4;
  void medium(float alt, float haze, out vec3 sR, out float sM, out vec3 ext){
    float m = haze * exp(-alt / 1.2); sR = BR * exp(-alt / 8.); sM = BM * m; ext = sR + sM + BA * m + BO * max(0., 1. - abs(alt - 25.) / 15.); }
  float shell(float r, float mu, float R){ return -r * mu + sqrt(max(0., r * r * (mu * mu - 1.) + R * R)); }
  bool ground(float r, float mu){ return mu < 0. && r * r * (mu * mu - 1.) + RG * RG > 0.; }
  const float HT = 1132.2;
  vec2 airUv(float r, float mu){ float rho = sqrt(max(0., r * r - RG * RG)), d = shell(r, mu, RT), a = RT - r; return vec2((d - a) / max(rho + HT - a, 1e-3), rho / HT); }
  // Light that reaches a point. The disc is soft at the horizon, so nothing switches off at once.
  vec3 sunAt(sampler2D t, float r, float mu){ float dip = -sqrt(max(0., 1. - RG * RG / (r * r))); return textureLod(t, airUv(r, max(mu, dip)), 0.).rgb * smoothstep(dip - .012, dip + .008, mu); }`;

const TRANSMIT = /* glsl */`varying vec2 vUv; ${AIR}
  void main(){
    vec2 q = (vUv * vec2(256., 64.) - .5) / vec2(255., 63.); float rho = HT * q.y, r = sqrt(rho * rho + RG * RG), a = RT - r, d = a + q.x * (rho + HT - a);
    float mu = d < 1e-3 ? 1. : clamp((HT * HT - rho * rho - d * d) / (2. * r * d), -1., 1.); vec3 od = vec3(0.), sR, ext; float sM;
    for (int i = 0; i < 40; i++) { float t = (float(i) + .5) / 40. * d, h = sqrt(r * r + t * t + 2. * r * mu * t) - RG; medium(h, 1.6, sR, sM, ext); od += ext * d / 40.; }
    gl_FragColor = vec4(exp(-od), 1.); }`;

// Light that bounced more than once, after Hillaire 2020. Without it the blue hour is black.
const BOUNCE = /* glsl */`varying vec2 vUv; uniform sampler2D tAir; ${AIR}
  void main(){
    vec2 q = (vUv * 32. - .5) / 31.; float mus = q.x * 2. - 1., r = RG + .01 + q.y * (RT - RG - .02); vec3 sun = vec3(sqrt(1. - mus * mus), mus, 0.), L = vec3(0.), F = vec3(0.);
    for (int j = 0; j < 64; j++) {
      float ct = 1. - (float(j / 8) + .5) / 4., ph = (float(j % 8) + .5) * .785398; vec3 d = vec3(sqrt(1. - ct * ct) * vec2(cos(ph), sin(ph)), ct).xzy;
      bool g = ground(r, d.y); float len = g ? -r * d.y - sqrt(r * r * (d.y * d.y - 1.) + RG * RG) : shell(r, d.y, RT), dt = len / 20.; vec3 T = vec3(1.);
      for (int i = 0; i < 20; i++) {
        vec3 p = vec3(0., r, 0.) + d * (float(i) + .5) * dt, sR, ext; float sM, rr = length(p); medium(rr - RG, 1.6, sR, sM, ext);
        vec3 a = exp(-ext * dt), s = sR + sM, k = (1. - a) / ext; L += T * s * sunAt(tAir, rr, dot(p, sun) / rr) * k / 12.566; F += T * s * k; T *= a; }
      if (g) { vec3 p = vec3(0., r, 0.) + d * len; L += T * sunAt(tAir, RG + .01, dot(p, sun) / RG) * max(0., dot(p, sun) / RG) * .06 / 3.1416; }
    }
    gl_FragColor = vec4(L / 64. / (1. - F / 64.), 1.); }`;

const SKYVIEW = /* glsl */`varying vec2 vUv; uniform sampler2D tAir, tBounce; uniform vec3 uSun, uMoon; uniform float uMoonE, uHaze; ${AIR} ${SKY}
  vec3 light(vec3 p, vec3 d, vec3 l, vec3 sR, float sM){
    float r = length(p), mu = dot(p, l) / r, c = dot(d, l), g = .78;
    float pR = .0596831 * (1. + c * c), pM = .1193662 * (1. - g * g) * (1. + c * c) / ((2. + g * g) * pow(1. + g * g - 2. * g * c, 1.5));
    return sunAt(tAir, r, mu) * (sR * pR + sM * pM) + texture2D(tBounce, vec2(mu * .5 + .5, (r - RG) / (RT - RG))).rgb * (sR + sM); }
  void main(){
    vec3 d = skyDir((vUv * vec2(128., 64.) - .5) / vec2(127., 63.4)), o = vec3(0., RG + .05, 0.), L = vec3(0.), T = vec3(1.); float len = shell(o.y, d.y, RT), was = 0.;
    for (int i = 0; i < 36; i++) {
      float t = pow((float(i) + 1.) / 36., 2.) * len, dt = t - was; vec3 p = o + d * (was + dt * .5), sR, ext; float sM; was = t; medium(length(p) - RG, uHaze, sR, sM, ext);
      vec3 s = light(p, d, uSun, sR, sM) + uMoonE * vec3(.62, .80, 1.12) * light(p, d, uMoon, sR, sM), a = exp(-ext * dt); L += T * s * (1. - a) / ext; T *= a; }
    gl_FragColor = vec4(L, 1.); }`;

// Tileable noise. r: billows (Perlin and Worley), g: three octaves of Worley, b: soft Perlin, a: fine Worley.
const NOISE3 = /* glsl */`varying vec2 vUv; uniform float uSlice;
  vec3 h33(vec3 p){ uvec3 q = uvec3(ivec3(p)) * uvec3(1597334673u, 3812015801u, 2798796415u); q = (q.x ^ q.y ^ q.z) * uvec3(1597334673u, 3812015801u, 2798796415u); return vec3(q) / 4294967295.; }
  float worley(vec3 p, float f){ p *= f; vec3 i = floor(p), w = fract(p); float m = 1e4; for (int x = -1; x < 2; x++) for (int y = -1; y < 2; y++) for (int z = -1; z < 2; z++) { vec3 o = vec3(x, y, z), r = o - w + h33(mod(i + o, f)); m = min(m, dot(r, r)); } return 1. - sqrt(m); }
  float perlin(vec3 p, float f){ p *= f; vec3 i = floor(p), w = fract(p), u = w * w * w * (w * (w * 6. - 15.) + 10.); float g[8];
    for (int k = 0; k < 8; k++) { vec3 o = vec3(k & 1, (k >> 1) & 1, k >> 2); g[k] = dot(h33(mod(i + o, f)) * 2. - 1., w - o); }
    return mix(mix(mix(g[0], g[1], u.x), mix(g[2], g[3], u.x), u.y), mix(mix(g[4], g[5], u.x), mix(g[6], g[7], u.x), u.y), u.z); }
  float pfbm(vec3 p, float f){ float s = 0., a = 1.; for (int i = 0; i < 5; i++) { s += a * perlin(p, f); f *= 2.; a *= .52; } return s; }
  float wfbm(vec3 p, float f){ return worley(p, f) * .625 + worley(p, f * 2.) * .25 + worley(p, f * 4.) * .125; }
  void main(){ vec3 p = vec3(vUv, uSlice); float a = clamp(pfbm(p, 4.) * .85 + .5, 0., 1.), w = wfbm(p, 4.);
    gl_FragColor = vec4(clamp((a - (w - 1.)) / (2. - w), 0., 1.), wfbm(p, 8.), clamp(pfbm(p + .37, 3.) * .9 + .5, 0., 1.), wfbm(p, 16.)); }`;

const CLOUDS = /* glsl */`varying vec2 vUv; uniform highp sampler3D tNoise; uniform sampler2D tAir, tView;
  uniform vec3 uLamp, uLampE, uTint; uniform vec2 uWind, uWeave, uSkySize; uniform float uCover, uGap, uThick, uGain, uSat, uSeed, uStars; ${AIR} ${SKY}
  const float LOW = 2., HIGH = 4.4; float gCover;
  float alt(vec3 p){ return p.y + dot(p.xz, p.xz) / (2. * RG); }
  float reach(float mu, float h){ return -RG * mu + sqrt(RG * RG * mu * mu + 2. * RG * h); }
  float weather(vec3 p){ return clamp(gCover + (textureLod(tNoise, vec3((p.xz + uWind) / 56., .31), 0.).b - .5) * 1.5, 0., 1.); }
  float density(vec3 p, float lod, float cover, bool fine){
    float h = (alt(p) - LOW) / (HIGH - LOW); if (h < 0. || h > 1.) return 0.; vec3 q = vec3(p.x + uWind.x, p.y, p.z + uWind.y);
    float shape = smoothstep(0., .10, h) * (1. - smoothstep(.25 + .6 * cover, 1., h) );
    float n = textureLod(tNoise, q / 9.3333, lod - 3.2).r, d = (n * shape - (1. - cover)) / max(cover, .05); if (d <= 0.) return 0.;
    if (fine) { vec4 e = textureLod(tNoise, q / 2.8 + vec3(0., h * .2, 0.), lod - 1.5), k = textureLod(tNoise, q / .7, lod + .5); d -= (1. - d) * (.30 * (1. - e.g) + .12 * (1. - e.a) + .10 * (1. - k.g)); }
    return max(d, 0.) * mix(.6, 1.5, h); }
  float hg(float c, float g){ return (1. - g * g) / (12.566 * pow(1. + g * g - 2. * g * c, 1.5)); }
  void main(){
    vec2 at = (floor(gl_FragCoord.xy) * WEAVE + uWeave + .5) / uSkySize; vec3 d = skyDir(at), sky = texture2D(tView, at).rgb, col = vec3(0.); float T = 1., mean = 0., sum = 1e-4, c = dot(d, uLamp); gCover = uCover - 1.1 * uGap * exp(-dot(d - uLamp, d - uLamp) * 70.);   // the sky opens around the sun
    vec3 up = textureLod(tView, vec2(.5, .9), 3.).rgb, side = textureLod(tView, vec2(.5, .12), 4.).rgb;
    vec3 lamp = sunAt(tAir, RG + 5., uLamp.y) * uLampE;
    float t0 = reach(d.y, LOW), t1 = min(reach(d.y, HIGH), t0 + 46.), dt = (t1 - t0) / float(STEPS), t = t0 + dt * fract(ign(gl_FragCoord.xy) + uSeed);
    for (int i = 0; i < STEPS; i++, t += dt) {
      vec3 p = d * t; float lod = log2(t * .0018 * float(VOXELS)), cover = weather(p); if (cover < .02) continue; float s = density(p, lod, cover, true) * uThick; if (s <= .001) continue;
      float tau = 0., l = .22; for (int k = 0; k < 3; k++) { tau += density(p + uLamp * l, lod + float(k), cover, false) * l * 1.25; l *= 2.9; } tau *= uThick * 11.;
      float h = clamp((alt(p) - LOW) / (HIGH - LOW), 0., 1.);
      // Three orders of scattering: each one is weaker, wider and goes deeper.
      float e = exp(-tau) * (hg(c, .82) * .55 + hg(c, .2) * .45) + .42 * exp(-tau * .28) * hg(c, .42) + .16 * exp(-tau * .07) * .0796;
      vec3 S = lamp * e * 9. + mix(side * .55, up, .25 + .75 * h) * (.35 + .65 * h) * 1.05; float a = exp(-s * 14. * dt);
      col += T * (1. - a) * S; mean += T * (1. - a) * t; sum += T * (1. - a); T *= a; if (T < .01) { T = 0.; break; }
    }
    mean /= sum; col /= sum; float air = exp(-mean / 46.); col = mix(sky, col, air);
    // High ice clouds, long and thin.
    float hi = reach(d.y, 9.); vec2 q = (d.xz * hi + uWind * 1.6) * mat2(.86, -.5, .5, .86); float ci = textureLod(tNoise, vec3(q * vec2(.006, .021), .7), 0.).b * .65 + textureLod(tNoise, vec3(q * vec2(.021, .10), .2), 0.).b * .35;
    ci = smoothstep(.47, .86, ci) * exp(-hi / 160.) * .75; sky = mix(sky, lamp * (hg(c, .7) * 3.2 + .10) + up * .9, ci * .55);
    vec3 o = mix(sky, col, 1. - T) * uGain;
    o += uStars * vec3(.0010, .0016, .0030);                                    // airglow
    o = mix(vec3(dot(o, vec3(.2126, .7152, .0722))), o, uSat) * uTint;
    o *= mix(1., .50, smoothstep(.02, .42, d.x)) * mix(1., .72, smoothstep(.10, .32, d.y));   // the side of the text stays quiet
    gl_FragColor = vec4(o, T * (1. - ci * .7)); }`;

// Each frame marches one pixel of every block. A resting hour weaves them into the full sky, a moving hour spreads the small picture over it.
const WEAVER = /* glsl */`varying vec2 vUv; uniform sampler2D tMarch; uniform vec2 uWeave; uniform float uSpread;
  void main(){ if (uSpread > .5) { gl_FragColor = textureLod(tMarch, vUv, 0.); return; } ivec2 p = ivec2(gl_FragCoord.xy), b = p / int(WEAVE); if (ivec2(uWeave) != p - b * int(WEAVE)) discard; gl_FragColor = texelFetch(tMarch, b, 0); }`;

const VIEW = /* glsl */`uniform sampler2D tSky, tAir; uniform mat4 uUnproject, uCamera; uniform mat3 uSea; uniform vec3 uSun, uMoon, uSunE, uMoonL; uniform float uPresence, uStars, uTurn, uTime, uPixel;`;

// B-spline filter: the sky texture is small, and a linear filter would show its grid.
const SOFT = /* glsl */`
  vec4 soft(sampler2D s, vec2 uv, vec2 n){ vec2 p = uv * n - .5, f = fract(p); p -= f; vec2 f2 = f * f, f3 = f2 * f, w0 = (1. - f) * (1. - f) * (1. - f) / 6., w1 = (4. - 6. * f2 + 3. * f3) / 6., w3 = f3 / 6., w2 = 1. - w0 - w1 - w3;
    vec2 a = w0 + w1, b = w2 + w3, x = (p - .5 + w1 / a) / n, y = (p + 1.5 + w3 / b) / n;
    return (textureLod(s, x, 0.) * a.x + textureLod(s, vec2(y.x, x.y), 0.) * b.x) * a.y + (textureLod(s, vec2(x.x, y.y), 0.) * a.x + textureLod(s, y, 0.) * b.x) * b.y; }`;

const DOME = {
  vertexShader: /* glsl */`uniform mat4 uUnproject, uCamera; uniform mat3 uSea; uniform float uSkyline; varying vec3 vRay; varying vec3 vDisc; uniform sampler2D tAir; uniform vec3 uSun, uSunE; ${AIR}
    void main(){ vec2 at = vec2(position.x, mix(uSkyline - .004, 1., position.y * .5 + .5)); vec4 v = uUnproject * vec4(at, 1., 1.); vRay = (mat3(uCamera) * v.xyz) * uSea; vDisc = sqrt(sunAt(tAir, RG + .05, uSun.y)) * uSunE; gl_Position = vec4(at, .999999, 1.); }`,
  fragmentShader: /* glsl */`${VIEW} uniform highp sampler3D tNoise; varying vec3 vRay, vDisc; ${SKY} ${SOFT}
    vec3 h3(vec2 p){ vec3 q = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973)); q += dot(q, q.yxz + 33.33); return fract((q.xxy + q.yzz) * q.zyx); }
    vec3 stars(vec3 d, float n, float rare, float size){
      vec3 a = abs(d); vec2 uv = a.y > max(a.x, a.z) ? d.xz / a.y : a.x > a.z ? d.yz / a.x + 7. : d.xy / a.z + 3.; uv *= n; vec2 id = floor(uv), f = fract(uv) - .5; vec3 h = h3(id + n); vec2 o = (h.xy - .5) * .7;
      float m = step(rare, h.z), k = pow((h.z - rare) / (1. - rare), 5.), r = length(f - o) / (n * uPixel * size); float tw = .75 + .25 * sin(uTime * (2. + h.x * 5.) + h.y * 40.);
      return mix(vec3(1., .80, .62), vec3(.70, .84, 1.25), h.x) * m * (.10 + 2.6 * k) * exp(-r * r) * tw; }
    void main(){
      vec3 d = normalize(vRay); vec4 s = soft(tSky, skyUv(d), vec2(textureSize(tSky, 0))); vec3 c = s.rgb; float open = s.a * smoothstep(-.001, .006, d.y);
      float sd = acos(clamp(dot(d, uSun), -1., 1.)), R = .0078, disc = smoothstep(R + uPixel, R - uPixel, sd), mu = sqrt(max(0., 1. - sd * sd / (R * R)));
      c += vDisc * open * (disc * (.45 + .55 * mu) * 26. + .10 * exp(-sd / .020) + .030 * exp(-sd / .07));
      if (uMoonL.b > .001) {
        vec3 x = normalize(cross(uMoon, vec3(0., 1., 0.))), y = cross(x, uMoon); vec2 m = vec2(dot(d, x), dot(d, y)) / .0125; float r2 = dot(m, m), front = step(0., dot(d, uMoon));
        if (r2 < 1.3) { vec3 n = vec3(m, sqrt(max(0., 1. - r2))); float sea = textureLod(tNoise, n * .23 + .12, 1.).b, small = textureLod(tNoise, n * .8 + .4, 0.).g;
          float lit = smoothstep(-.12, .55, dot(n, normalize(vec3(.42, .22, .75)))), face = mix(.34, 1., smoothstep(.34, .60, sea)) * (.62 + .6 * small);
          c += vec3(1., .96, .88) * uMoonL * 3.2 * face * lit * front * open * smoothstep(1., 1. - 2.5 * uPixel / .0125, sqrt(r2)); }
        float g = length(d - uMoon); c += uMoonL * open * (.16 * exp(-g / .012) + .035 * exp(-g / .05)); open *= smoothstep(.95, 1.1, sqrt(r2) + 9. * (1. - front));
      }
      if (uStars > .01) {
        float ca = cos(uTurn), sa = sin(uTurn); vec3 pole = vec3(.36, .80, -.48), e = d * ca + cross(pole, d) * sa + pole * dot(pole, d) * (1. - ca);
        float band = dot(e, normalize(vec3(.75, .42, .5))), milk = exp(-band * band * 34.) * smoothstep(.30, .75, textureLod(tNoise, e * .9 + .5, 0.).b * .6 + textureLod(tNoise, e * 2.7, 0.).b * .4);
        float air = smoothstep(.01, .16, d.y); vec3 st = stars(e, 46., .80, 1.15) + stars(e, 110., .72, .85) * .42; c += uStars * open * air * (st * .55 + milk * vec3(.012, .014, .020)); }
      c += c * (ign(gl_FragCoord.xy) + ign(gl_FragCoord.yx + 47.) - 1.) * .02;
      gl_FragColor = vec4(c * uPresence, 0.); }` /* alpha 0 marks open sky for the light shafts */,
};

// One tile of sea: a sum of sines that obey the dispersion of deep water. rg: slope, b: height, a: slope squared, so the mips know the roughness.
const WAVES = /* glsl */`varying vec2 vUv; uniform vec4 uWave[WAVES];
  void main(){ vec2 s = vec2(0.); float h = 0.; for (int i = 0; i < WAVES; i++) { vec4 w = uWave[i]; float p = dot(vUv, w.xy) * 6.2831853 + w.z; s += w.xy * (w.w * cos(p)); h += w.w * sin(p); } gl_FragColor = vec4(s * 6.2831853, h, dot(s, s) * 39.478); }`;

const SEA = {
  vertexShader: /* glsl */`uniform mat4 uUnproject, uCamera; uniform mat3 uSea; uniform vec3 uOrigin, uSun, uSunE, uLamp, uMoonL; uniform sampler2D tSwell, tAir, tSky; uniform float uChop, uSkyline; uniform highp sampler3D tNoise; uniform float uTime; varying vec3 vP, vLampL, vAmb, vNear; varying float vGust; ${AIR} ${SKY}
    void main(){
      vec4 v = uUnproject * vec4(position.x, mix(-1.25, uSkyline, position.y), 1., 1.); vec3 d = normalize((mat3(uCamera) * v.xyz) * uSea), c = (uCamera[3].xyz - uOrigin) * uSea;
      float t = min(-c.y / min(d.y, -1e-5), 6000.); vec3 p = c + d * t; p.y = 0.; vP = p; vGust = mix(.35, 1.7, smoothstep(.34, .66, textureLod(tNoise, vec3(p.xz * vec2(.018, .034) + uTime * .0015, .62), 0.).b * .65 + textureLod(tNoise, vec3(p.xz * vec2(.05, .11) - uTime * .002, .13), 0.).b * .35));
      vAmb = textureLod(tSky, vec2(.45, .6), 6.).rgb; vNear = textureLod(tSky, skyUv(vec3(d.x, .012, d.z)), 2.5).rgb;
      p.y = textureLod(tSwell, p.xz / 23., clamp(log2(t * .06), 0., 7.)).b * 23. * uChop * (1. - smoothstep(30., 90., t));
      vLampL = (sqrt(sunAt(tAir, RG + .05, uSun.y)) * uSunE * .15 + uMoonL * .10) * textureLod(tSky, skyUv(uLamp), 3.).a;
      gl_Position = projectionMatrix * viewMatrix * vec4(uOrigin + uSea * p, 1.); gl_Position.z = min(gl_Position.z, gl_Position.w * .99999); }`,
  fragmentShader: /* glsl */`uniform sampler2D tSky, tSwell, tRipple, tMirror; uniform mat4 uCamera, uMirrorVP; uniform mat3 uSea; uniform vec3 uOrigin, uLamp, uBody; uniform vec4 uCrop, uContact; uniform float uChop, uPresence, uTime, uFog; varying vec3 vP, vLampL, vAmb, vNear; varying float vGust; ${SKY}
    vec2 mirrorAt(vec3 p){ p.y = -p.y; vec4 q = uMirrorVP * vec4(uOrigin + uSea * p, 1.); return (q.xy / q.w - uCrop.xy) / uCrop.zw * vec2(.5, -.5) + .5; }
    float glint(vec3 l, vec3 v, vec2 s, float var){ vec3 h = l + v; vec2 e = -h.xz / h.y - s; float c = max(dot(normalize(h), v), 0.); return exp(-dot(e, e) / (2. * var)) / (6.2832 * var) * (.02 + .98 * pow(1. - c, 5.)) * .25 / max(v.y, .03); }
    void main(){
      vec3 c = (uCamera[3].xyz - uOrigin) * uSea, d = vP - c; float t = length(d); d /= t; vec3 v = -d;
      vec2 p = vP.xz; float gust = vGust;
      vec4 A = texture2D(tSwell, p / 23.), B = texture2D(tRipple, p * mat2(.80, .60, -.60, .80) / 5.3), C = texture2D(tRipple, p * mat2(.31, -.95, .95, .31) / 1.37 + uTime * .013);
      vec2 b = B.xy * mat2(.80, -.60, .60, .80), k = C.xy * mat2(.31, .95, -.95, .31), s = (A.xy + (b + k * .55) * gust) * uChop;
      float var = (max(A.a - dot(A.xy, A.xy), 0.) + (max(B.a - dot(B.xy, B.xy), 0.) + .3 * max(C.a - dot(C.xy, C.xy), 0.)) * gust * gust) * .5 * uChop * uChop + .00022;
      // Rings where the bracelet meets the water.
      vec2 r = p - uContact.xy, q = abs(r) - uContact.zw; float e = length(max(q, 0.)) + min(max(q.x, q.y), 0.), ring = exp(-max(e, 0.) * 1.25) * smoothstep(-.1, .05, e); vec2 out2 = normalize(max(q, 1e-3) * sign(r));
      s += out2 * ring * (.060 * cos(e * 17. - uTime * 5.2) + .035 * cos(e * 29. - uTime * 7.9 + 1.)) * (.6 + .8 * gust);
      vec3 n = normalize(vec3(-s.x, 1., -s.y)), R = reflect(d, n); float sig = sqrt(var);
      R.y = abs(R.y) + sig * .85; R = normalize(R);
      float cv = max(dot(n, v), 0.) , F = .02 + .98 * pow(1. - min(cv + sig * .35, 1.), 5.) / (1. + 10. * sig);
      vec3 sky = textureLod(tSky, skyUv(R), clamp(log2(1. + sig * 90.), 0., 6.)).rgb;
      float grow = var + .0005;
      vec3 sun = vLampL * min(glint(uLamp, v, s, grow), 24.);
      vec3 col = sky * F + (uBody * 2.2 + vAmb * vec3(.10, .22, .24) * .30) * (1. - F) * (.25 + dot(vAmb, vec3(1.2)));
      // The mirror image is exact for flat water. The waves move the look-up by as much as they move the ray at the depth of the watch.
      vec3 W = uSea * vec3(0., 0., 1.); float z = vP.z * W.z + uOrigin.z, wall = -.35, seen = 0.; vec4 m = vec4(0.);
      vec2 here = mirrorAt(vP);
      if (z > wall - .4 && abs(here.x - .5) < .56) {
        vec3 f = vec3(d.x, -d.y, d.z); vec3 g = vP + f * (max(z - wall, .02) / max(-(uSea * f).z, .05)), w = vP + R * (max(z - wall, .02) / max(-(uSea * R).z, .05)); vec2 uv = here + mirrorAt(w) - mirrorAt(g);
        vec2 px = fwidth(uv) * vec2(textureSize(tMirror, 0)); float far = length(w - vP), lod = clamp(max(log2(1. + sig * far * 26.), log2(max(px.x, px.y) + .01)), 0., 5.); vec2 st = vec2(0., .010 + sig * far * .10);
        m = textureLod(tMirror, uv, lod) * .5 + (textureLod(tMirror, uv + st, lod + .5) + textureLod(tMirror, uv - st, lod + .5)) * .25; m.a = min(m.a, 1.); m *= smoothstep(wall - .4, wall, z); }   // the additive crystal pushes alpha past 1
      col = mix(col, m.rgb / max(m.a, .001) * (F * .92 + .03) + uBody * .4 * uPresence, m.a) + sun * smoothstep(.7, 0., m.a) * .9;
      float fog = 1. - exp(-t * uFog); col = mix(col, vNear, fog); col *= mix(1., .62, smoothstep(.02, .42, d.x));
      vec3 keep = m.rgb * (F * .92 + .03); col = mix(keep, col, uPresence);
      float sub = clamp((-d.y) * max(z - wall, 0.) , 0., 9.);
      col += col * (ign(gl_FragCoord.xy) + ign(gl_FragCoord.yx + 47.) - 1.) * .02;
      gl_FragColor = vec4(col, (1. - F) * .55 * exp(-sub * 6.) * exp(-max(e, 0.) * 9.)); }`,
};

// ---------------------------------------------------------------- the light in the steel
// Light adds up, so the environment is nine fixed layers and nine colours. Every hour is exact, not a fade between two pictures.
const BOX = /* glsl */`varying vec3 vD; uniform int uSet;
  float box(vec3 d, vec3 p, float w, float h, float soft){ vec3 n = normalize(p), x = normalize(cross(vec3(0., 1., 0.), -n)), y = cross(-n, x); float k = dot(d, n); if (k <= 0.) return 0.; vec3 q = d * (length(p) / k) - p; vec2 u = vec2(dot(q, x) / w, dot(q, y) / h) + .5, e = smoothstep(vec2(0.), vec2(soft), u) * smoothstep(vec2(0.), vec2(soft), 1. - u); return e.x * e.y * (.55 + .45 * u.y); }
  float h1(vec3 p){ p = fract(p * .3183 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float vn(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(mix(h1(i), h1(i + vec3(1,0,0)), f.x), mix(h1(i + vec3(0,1,0)), h1(i + vec3(1,1,0)), f.x), f.y), mix(mix(h1(i + vec3(0,0,1)), h1(i + vec3(1,0,1)), f.x), mix(h1(i + vec3(0,1,1)), h1(i + vec3(1,1,1)), f.x), f.y), f.z); }
  void main(){ vec3 d = normalize(vD), c;
    if (uSet == 0) c = vec3(box(d, vec3(-7., 11., 9.), 13., 8., .10) * 9., box(d, vec3(13., 3., 5.), 2.2, 15., .14) * 11. + box(d, vec3(4., 5., 16.), 5., 1.1, .4) * 5., box(d, vec3(-14., -1., 3.), 3.2, 13., .14) * 5.);
    else if (uSet == 1) c = vec3(box(d, vec3(0., 15., 1.), 12., 7., .14) * 6., box(d, vec3(2., -13., 7.), 15., 5., .4) * 4.2 + box(d, vec3(0., -6.5, 16.), 15., 5., .5) * 2.4, box(d, vec3(0., 6., -14.), 18., 5., .35) * 5.5 + box(d, vec3(9., -6., -9.), 3., 9., .35) * 4. + (box(d, vec3(12., 1., -7.), 5., 13., .4) + box(d, vec3(-12., 2., -7.), 5., 13., .4)) * 7. + box(d, vec3(0., -7., -11.), 26., 8., .5) * 3.6); // the last three draw the sides of the case
    else { float cloud = vn(d * vec3(2.2, 4.5, 2.2)) * .6 + vn(d * vec3(5., 11., 5.)) * .4, up = smoothstep(-.02, .02, d.y);
      c = vec3(up * mix(.55, 1.35, cloud) * smoothstep(-.1, .9, d.y) + .06, up * exp(-max(d.y, 0.) * 7.) * mix(.6, 1.2, cloud) + (1. - up) * .10 * exp(d.y * 5.), exp(-acos(clamp(dot(d, normalize(vec3(-.42, .10, -.9))), -1., 1.)) * 3.2) * (.12 + .88 * up)); }
    gl_FragColor = vec4(c, 1.); }`;
const MIX = /* glsl */`varying vec2 vUv; uniform samplerCube tLayer0, tLayer1, tLayer2; uniform int uFace; uniform vec3 uLod, uLayer[9];
  void main(){ vec2 s = vUv * 2. - 1.; vec3 d = uFace == 0 ? vec3(1., -s.y, -s.x) : uFace == 1 ? vec3(-1., -s.y, s.x) : uFace == 2 ? vec3(s.x, 1., s.y) : uFace == 3 ? vec3(s.x, -1., -s.y) : uFace == 4 ? vec3(s.x, -s.y, 1.) : vec3(-s.x, -s.y, -1.);
    vec3 a = textureLod(tLayer0, d, uLod.x).rgb, b = textureLod(tLayer1, d, uLod.y).rgb, c = textureLod(tLayer2, d, uLod.z).rgb;
    gl_FragColor = vec4(uLayer[0] * a.r + uLayer[1] * a.g + uLayer[2] * a.b + uLayer[3] * b.r + uLayer[4] * b.g + uLayer[5] * b.b + uLayer[6] * c.r + uLayer[7] * c.g + uLayer[8] * c.b, 1.); }`;

// ---------------------------------------------------------------- the world
export async function createWorld({ renderer, scene, camera, mobile, breathe, warm }) {
  const val = (value) => ({ value }), v3 = () => new THREE.Vector3(), col = () => new THREE.Color();
  const HF = THREE.HalfFloatType, LIN = THREE.LinearFilter, MIP = THREE.LinearMipmapLinearFilter;
  const target = (w, h, o) => new THREE.WebGLRenderTarget(w, h, { type: HF, depthBuffer: false, magFilter: LIN, minFilter: LIN, ...o });

  const air = target(256, 64), bounce = target(32, 32), view = target(128, 64, { generateMipmaps: true, minFilter: MIP });
  const W = 3, sky = target(mobile ? 768 : 1536, mobile ? 288 : 576, { generateMipmaps: true, minFilter: MIP });
  const march = target(sky.width / W, sky.height / W);
  const N = mobile ? 64 : 128, noise = new THREE.WebGL3DRenderTarget(N, N, N, { depthBuffer: false, magFilter: LIN, minFilter: MIP, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping });
  noise.texture.wrapR = THREE.RepeatWrapping;
  const tile = () => target(mobile ? 128 : 256, mobile ? 128 : 256, { generateMipmaps: true, minFilter: MIP, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, anisotropy: mobile ? 2 : 4 });
  const swell = tile(), ripple = tile();
  const mirror = target(mobile ? 512 : 896, mobile ? 224 : 384, { depthBuffer: true, samples: mobile ? 0 : 2, generateMipmaps: true, minFilter: MIP });

  const U = {
    tAir: val(air.texture), tBounce: val(bounce.texture), tView: val(view.texture), tSky: val(sky.texture), tMarch: val(march.texture), uSkySize: val(new THREE.Vector2(sky.width, sky.height)), uWeave: val(new THREE.Vector2()), uSpread: val(0), tNoise: val(noise.texture), tSwell: val(swell.texture), tRipple: val(ripple.texture), tMirror: val(mirror.texture),
    uSun: val(v3()), uMoon: val(v3()), uLamp: val(v3()), uLampE: val(v3()), uSunE: val(v3()), uMoonL: val(v3()), uTint: val(col()), uBody: val(col()), uWind: val(new THREE.Vector2()),
    uMoonE: val(0), uHaze: val(1), uCover: val(0), uGap: val(0), uThick: val(0), uGain: val(1), uSat: val(1), uSeed: val(0), uStars: val(0), uTurn: val(0), uTime: val(0), uPixel: val(0.001), uPresence: val(1), uChop: val(1), uFog: val(0), uSlice: val(0),
    uUnproject: val(camera.projectionMatrixInverse), uCamera: val(camera.matrixWorld), uSea: val(new THREE.Matrix3()), uOrigin: val(v3()), uSkyline: val(-0.3), uMirrorVP: val(new THREE.Matrix4()), uCrop: val(new THREE.Vector4(0, 0, 1, 1)), uContact: val(new THREE.Vector4(0, 0, 1, 0.2)),
    uWave: val(null), uSet: val(0), uFace: val(0), uLod: val(v3()), uLayer: val(Array.from({ length: 9 }, v3)),
  };
  const tri = new THREE.BufferGeometry(); tri.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
  const shader = (fragmentShader, o) => new THREE.ShaderMaterial({ uniforms: U, vertexShader: FULL, fragmentShader, depthTest: false, depthWrite: false, blending: THREE.NoBlending, ...o });
  const quad = new THREE.Mesh(tri), flat = new THREE.Camera(); quad.frustumCulled = false;
  const draw = (material, rt, face = 0, lod = 0) => { quad.material = material; renderer.setRenderTarget(rt, face, lod); renderer.render(quad, flat); };

  // ---- once: noise, scattering tables, light layers
  // Between two parts of this work the page can draw a frame, so the state goes back to normal first.
  const pause = async () => { renderer.setRenderTarget(null); renderer.autoClear = true; await breathe(); renderer.autoClear = false; };
  renderer.autoClear = false;
  const once = [shader(NOISE3), shader(TRANSMIT), shader(BOUNCE)];
  for (let i = 0; i < N; i++) { if (i && i % 32 === 0) await pause(); U.uSlice.value = (i + 0.5) / N; noise.texture.generateMipmaps = i === N - 1; draw(once[0], noise, i); }
  await pause(); draw(once[1], air); draw(once[2], bounce); once.forEach((m) => m.dispose()); await pause();

  const pmrem = new THREE.PMREMGenerator(renderer), room = new THREE.Scene(), size = mobile ? 256 : 512;
  const walls = new THREE.Mesh(new THREE.BoxGeometry(2, 2, 2), new THREE.ShaderMaterial({ uniforms: U, side: THREE.BackSide, depthWrite: false, vertexShader: 'varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: BOX }));
  room.add(walls); renderer.autoClear = true;
  const layers = []; for (const [i, s] of [size, size, 256].entries()) { U.uSet.value = i; renderer.autoClear = true; layers.push(pmrem.fromScene(room, 0, 0.1, 10, { size: s })); await pause(); }
  renderer.autoClear = true; const env = pmrem.fromScene(room, 0, 0.1, 10, { size });
  pmrem.dispose(); walls.material.dispose(); walls.geometry.dispose(); renderer.autoClear = false;
  layers.forEach((l, i) => { U['tLayer' + i] = val(l.texture); });

  const pass = {
    view: shader(SKYVIEW), mix: shader(MIX), waves: shader(WAVES, { defines: { WAVES: mobile ? 32 : 64 } }),
    clouds: shader(CLOUDS, { defines: { STEPS: mobile ? 16 : 26, VOXELS: N, WEAVE: '3.' } }),
    weave: shader(WEAVER, { defines: { WEAVE: '3.' }, blending: THREE.CustomBlending, blendSrc: THREE.ConstantAlphaFactor, blendDst: THREE.OneMinusConstantAlphaFactor }),
  };

  // ---- the two meshes. Layer 1 keeps them out of the mirror.
  camera.layers.enable(1);
  const dome = new THREE.Mesh(tri, new THREE.ShaderMaterial({ uniforms: U, ...DOME, depthWrite: false })); dome.renderOrder = 10;
  const nx = mobile ? 40 : 80, ny = mobile ? 28 : 40, grid = new THREE.PlaneGeometry(2.1, 1, nx, ny); grid.translate(0, 0.5, 0);
  const sea = new THREE.Mesh(grid, new THREE.ShaderMaterial({ uniforms: U, ...SEA, transparent: true, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.SrcAlphaFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneFactor })); sea.renderOrder = -8;
  for (const m of [dome, sea]) { m.frustumCulled = false; m.layers.set(1); scene.add(m); }

  // ---- waves
  let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  function spectrum(lo, hi, slope, length, spread) {
    const list = [], g = 3.2;
    while (list.length < pass.waves.defines.WAVES) {
      const u = (list.length + rnd()) / pass.waves.defines.WAVES, k = lo * (hi / lo) ** u, a = 1.95 + (rnd() + rnd() + rnd() - 1.5) * spread, x = Math.round(k * Math.cos(a)), y = Math.round(k * Math.sin(a)); if (!x && !y) continue;
      const m = Math.hypot(x, y); list.push({ v: new THREE.Vector4(x, y, 0, slope / (m * Math.PI * 2 * Math.sqrt(pass.waves.defines.WAVES / 2))), w: Math.sqrt((g * m * Math.PI * 2) / length), p: rnd() * 6.283 });
    }
    return { list, v: list.map((q) => q.v) };
  }
  const long = spectrum(1.6, mobile ? 14 : 22, 0.050, 23, 1.5), short = spectrum(3, mobile ? 26 : 46, 0.052, 5.3, 2.4);
  const roll = (s, rt, time) => { for (const q of s.list) q.v.z = q.p - ((q.w * time) % 6.2831853); U.uWave.value = s.v; draw(pass.waves, rt); };

  // ---- the hour
  const now = new Float32Array(width), get = (k, i = 0) => now[FIELD[k][0] + i], rgb = (k, to) => to.setRGB(get(k), get(k, 1), get(k, 2));
  let hour = -1, want = 12, aspect = 0, settled = 0, fresh = true, presence = 1;
  const light = { dir: v3().set(-3.4, 5.2, 8).normalize(), color: col(), intensity: 1, rimDir: v3().set(-0.75, 0.35, -0.55).normalize(), rimColor: col(), rimIntensity: 1, night: 0 };
  const sun = { ndc: v3(), visible: 0, color: col() }, tmp = v3(), key = col(), fill = col(), zenith = col(), glow = col(), rim = col(), white = new THREE.Color(1, 1, 1);
  const aim = (to, e, a) => { const t = a * Math.min(1, aspect / 1.6), c = Math.cos(e * RAD); return to.set((c * t) / Math.hypot(1, t), Math.sin(e * RAD), -c / Math.hypot(1, t)); };

  // Three faces per frame while the hour moves, the other three in the next frame. A jump paints all six.
  let half6 = 0, owed = false;
  function blend(from, to) {
    const top = Math.log2(size) - 3; for (let lod = 0; lod <= top; lod++) { env.viewport.set(0, 0, size >> lod, size >> lod); U.uLod.value.set(lod, lod, (lod / top) * 5); for (let f = from; f < to; f++) { U.uFace.value = f; draw(pass.mix, env, f, lod); } }
  }
  function applyHour(jump) {
    sampleDay(hour, now); const e = get('sun'), night = THREE.MathUtils.smoothstep(-e, 4, 14), gain = Math.exp(get('gain'));
    aim(U.uSun.value, e, get('sun', 1)); aim(U.uMoon.value, get('moon'), get('moon', 1)); const bySun = e > -4.5; U.uLamp.value.copy(bySun ? U.uSun.value : U.uMoon.value);
    const up = bySun ? THREE.MathUtils.smoothstep(e, -4.4, -1) : get('moonE') / gain; U.uLampE.value.set(1, bySun ? 1 : 1.25, bySun ? 1 : 1.6).multiplyScalar(up);
    U.uGap.value = bySun ? up : Math.min(1, get('moonE') / 0.3); U.uSunE.value.setScalar(gain); U.uMoonE.value = get('moonE') / gain; U.uMoonL.value.set(0.72, 0.88, 1.1).multiplyScalar(get('moonE') * THREE.MathUtils.smoothstep(get('moon'), -1, 2));
    U.uGain.value = gain; U.uSat.value = get('sat'); rgb('tint', U.uTint.value); U.uCover.value = get('cover'); U.uThick.value = get('thick'); U.uHaze.value = get('haze'); U.uChop.value = get('chop'); U.uStars.value = get('stars'); rgb('sea', U.uBody.value);
    U.uTurn.value = (hour / 24) * Math.PI * 2; U.uFog.value = 0.0011 * get('haze');
    draw(pass.view, view);

    rgb('key', key); rgb('fill', fill); rgb('zenith', zenith); rgb('glow', glow); rgb('rim', rim);
    const L = U.uLayer.value, put = (i, c, k) => L[i].set(c.r, c.g, c.b).multiplyScalar(k), kI = get('keyI'), fI = get('fillI'), gI = get('glowI');
    put(0, key, kI); put(1, tint(key, 0.5), kI * 0.92); put(2, fill, fI); put(3, tint(key, 0.35), kI * 0.8); put(4, fill, fI * 0.8); put(5, glow, gI); put(6, zenith, 1.1); put(7, glow, gI * 1.5); put(8, rim, get('rimI') * 1.5);
    blend(jump ? 0 : half6, jump ? 6 : half6 + 3); half6 = 3 - half6; owed = !jump;

    light.color.copy(key); light.intensity = 0.35 + 3.0 * kI; light.rimColor.copy(rim); light.rimIntensity = get('rimI'); light.night = night;
    light.dir.set(-3.4 + 1.6 * Math.sin((hour / 12) * Math.PI), 5.2 - 0.9 * Math.cos((hour / 12) * Math.PI), 8).normalize();
    sun.color.copy(rim);
  }
  const mixed = col(), tint = (c, k) => mixed.copy(c).lerp(white, k);

  // ---- the mirror
  const eye = new THREE.PerspectiveCamera(), M = new THREE.Matrix4(), flipY = new THREE.Matrix4().makeScale(1, -1, 1), crop = new THREE.Matrix4(), plane = new THREE.Plane(), clip = new THREE.Vector4(), corner = new THREE.Vector4(), normal = v3();
  eye.matrixAutoUpdate = eye.matrixWorldAutoUpdate = false;
  const black = new THREE.Color(0), wasClear = col();
  function reflect() {
    const n = normal, o = U.uOrigin.value, k = 2 * n.dot(o), c = U.uCrop.value;
    M.set(1 - 2 * n.x * n.x, -2 * n.x * n.y, -2 * n.x * n.z, k * n.x, -2 * n.x * n.y, 1 - 2 * n.y * n.y, -2 * n.y * n.z, k * n.y, -2 * n.x * n.z, -2 * n.y * n.z, 1 - 2 * n.z * n.z, k * n.z, 0, 0, 0, 1);
    U.uMirrorVP.value.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    // Only the part of the frame below the contact line can show the mirror image, so the small target covers only that.
    const x0 = tmp.set(-3.3, waterY, 1).project(camera).x, x1 = tmp.set(3.3, waterY, 1).project(camera).x, y1 = tmp.set(0, waterY, -0.9).project(camera).y + 0.03, y0 = Math.min(-1.5, y1 - 0.5);
    c.set((x0 + x1) / 2, (y0 + y1) / 2, (x1 - x0) / 2, (y1 - y0) / 2);
    crop.set(1 / c.z, 0, 0, -c.x / c.z, 0, -1 / c.w, 0, c.y / c.w, 0, 0, 1, 0, 0, 0, 0, 1);
    eye.projectionMatrix.multiplyMatrices(crop, camera.projectionMatrix).multiply(flipY);
    eye.matrixWorld.multiplyMatrices(M, camera.matrixWorld).multiply(flipY); eye.matrixWorldInverse.copy(eye.matrixWorld).invert();
    // The near plane becomes the surface of the water, so the wet part of the bracelet does not show.
    plane.setFromNormalAndCoplanarPoint(n, o).applyMatrix4(eye.matrixWorldInverse); clip.set(plane.normal.x, plane.normal.y, plane.normal.z, plane.constant - 0.012); eye.projectionMatrixInverse.copy(eye.projectionMatrix).invert();
    corner.set(Math.sign(clip.x), Math.sign(clip.y), 1, 1).applyMatrix4(eye.projectionMatrixInverse); clip.multiplyScalar(2 / clip.dot(corner)); const e = eye.projectionMatrix.elements; e[2] = clip.x; e[6] = clip.y; e[10] = clip.z + 1; e[14] = clip.w; eye.projectionMatrixInverse.copy(eye.projectionMatrix).invert();
    const shadow = renderer.shadowMap.autoUpdate, a = renderer.getClearAlpha(); renderer.getClearColor(wasClear); renderer.shadowMap.autoUpdate = false; renderer.setClearColor(black, 0);
    renderer.setRenderTarget(mirror); renderer.clear(); renderer.render(scene, eye); renderer.setClearColor(wasClear, a); renderer.shadowMap.autoUpdate = shadow;
  }

  let waterY = -2.45, watch = null; const axis = v3();
  function place() {
    normal.set(0, 1, -SLOPE).normalize(); const o = U.uOrigin.value.set(0, waterY, 0); U.uSea.value.set(1, 0, 0, 0, normal.y, -normal.z, 0, normal.z, normal.y);
    tmp.set(0, normal.z, -normal.y).multiplyScalar(1e4).add(camera.position).project(camera); U.uSkyline.value = tmp.y; U.uPixel.value = (2 * HALF) / renderer.getDrawingBufferSize(half).y;
    watch ??= scene.getObjectByName('watch'); if (!watch) return;
    // The bracelet leaves the case near its back and runs down along the -Y axis of the watch.
    axis.set(0, -1, 0).transformDirection(watch.matrixWorld); const s = watch.localToWorld(tmp.set(0, 0, -0.45)), t = (waterY - s.y) / Math.min(axis.y, -0.2);
    U.uContact.value.set(s.x + axis.x * t, s.z + axis.z * t, 1.0, 0.18);
  }
  const half = new THREE.Vector2(); let lastTurn = -9, every = 1, count = 0; // `every` 2 draws the mirror in each second frame, 0 stops it

  function beforeRender(dt, time) {
    const rt = renderer.getRenderTarget(), clear = renderer.autoClear; renderer.autoClear = false;
    const a = camera.aspect, step = Math.abs(want - hour), turned = !(step <= 0.004) || a !== aspect, drift = step < 0.02 && a === aspect && time - lastTurn > 2; aspect = a; const jump = fresh || step > 0.1; if (turned) { hour = want; lastTurn = time; } place();
    // A real clock only drifts. It updates the light every few seconds, and the sky keeps its detail.
    U.uTime.value = time; U.uPresence.value = presence;
    if (turned) { applyHour(jump); if (!drift) { settled = 0; fresh = jump; } } else if (owed) { blend(half6, half6 + 3); half6 = 3 - half6; owed = false; }
    if (presence > 0.001) {
      // The clouds travel with the clock hands. 56 km is one period of the noise, so midnight does not jump.
      U.uWind.value.set(time * 0.006 + (hour / 24) * 112, time * 0.002);
      // A moving hour marches the whole small picture. A resting hour settles for four frames, then marches a quarter of it, and 36 frames make the full sky.
      const rest = settled > 3, n = Math.max(0, settled - 4), i = ORDER[Math.floor(n / 4) % 9], h = march.height / 4, y = (n % 4) * h; U.uWeave.value.set(i % 3, Math.floor(i / 3)); U.uSpread.value = rest ? 0 : 1;
      // Every round starts the march at a new depth, and so does every pixel of a block. Then the rounds average to smooth clouds, not to a weave.
      U.uSeed.value = rest ? (Math.floor(n / 36) * 0.61803 + i / 9) % 1 : (settled * 0.61803) % 1;
      march.scissorTest = sky.scissorTest = rest; march.scissor.set(0, y, march.width, h); sky.scissor.set(0, y * W, sky.width, h * W);
      pass.weave.blendAlpha = rest ? Math.max(1 / (3 + Math.floor(n / 36)), 0.12) : fresh ? 1 : 0.6; fresh = false; settled++; draw(pass.clouds, march); draw(pass.weave, sky);
    }
    roll(long, swell, time); roll(short, ripple, time);
    if (sea.visible && every > 0 && count++ % every === 0) reflect();
    renderer.setRenderTarget(rt); renderer.autoClear = clear;
    const s = get('sun') > -2 ? U.uSun.value : U.uMoon.value, e = s.y; tmp.set(s.x, normal.y * s.y - normal.z * s.z, normal.z * s.y + normal.y * s.z);
    sun.ndc.copy(tmp.multiplyScalar(1e3).add(camera.position)).project(camera);
    const off = Math.max(Math.abs(sun.ndc.x), Math.abs(sun.ndc.y)); sun.visible = presence * THREE.MathUtils.smoothstep(e, -0.012, 0.012) * (1 - THREE.MathUtils.smoothstep(off, 1, 1.6)) * (get('sun') > -2 ? 1 : Math.min(1, get('moonE') * 3));
  }

  renderer.setRenderTarget(null); renderer.autoClear = true;
  await warm(Object.values(pass).map((m) => new THREE.Mesh(tri, m)), flat, march, undefined, new THREE.Scene());
  return {
    setHour(h) { want = ((h % 24) + 24) % 24; }, setPresence(p) { presence = p; dome.visible = sea.visible = p > 0.001; },
    set mirrorEvery(n) { every = n; }, light, environment: env.texture, cube: env.texture, sun, get waterY() { return waterY; }, set waterY(y) { waterY = y; }, beforeRender,
  };
}
