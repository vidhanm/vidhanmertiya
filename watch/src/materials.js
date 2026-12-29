import * as THREE from 'three';
import { TIER } from './tier.js';

export const shared = {
  uTime: { value: 0 }, uLume: { value: 0 }, uBrush: { value: 1 }, uLamp: { value: 1 },
  uPick: { value: 0 }, uWater: { value: 0 }, uPip: { value: 0 },
  uClosed: { value: 1 },                                  // 1: the watch is closed. 0: each part hangs alone.
  uSeat: { value: 0 },                                    // the same for the movement: 1 while its parts sit together
  uHands: { value: new THREE.Vector4() },                 // angles of the hour, minute, second and 24-hour hands
  uCount: { value: new THREE.Vector2() },                 // angles of the project hand and the year hand
  uDay: { value: 0 },                                     // angle of the day and night disc
};

// Desktop shadows. BasicShadowMap gives the raw depth, so the filter can measure how far away the caster is:
// a hand that lies close to the dial has a sharp shadow, and the shadow gets softer with height.
const SOFT = /* glsl */`
  float keyLit = 1.; // the shadow of the key light, which the occlusion reads too
  #if defined(USE_SHADOWMAP) && defined(SHADOWMAP_TYPE_BASIC)
    const mat2 GOLDEN = mat2(-.737369, .675490, -.675490, -.737369); // the next tap of a Vogel disk
    float reach(int i, int n){ return sqrt((float(i) + .5) / float(n)); }
    float softShadow(sampler2D map, vec3 c, float size, float spread){
      // The plane of the receiver gives the depth at each tap, so a wide filter needs almost no bias.
      vec3 dx = dFdx(c), dy = dFdy(c); float det = dx.x * dy.y - dx.y * dy.x; det = abs(det) < 1e-13 ? 1e-13 : det;
      vec2 slope = clamp(vec2(dy.y * dx.z - dx.y * dy.z, dx.x * dy.z - dy.x * dx.z) / det, -1.2, 1.2);
      const float WIDEST = .0125;
      #ifdef DIAL
        const int SEEK = 8, TAPS = 14;
      #else
        const int SEEK = 5, TAPS = 7;
      #endif
      float phi = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) * 6.2831853, gap = 0., n = 0.; vec2 tap = vec2(cos(phi), sin(phi));
      for (int i = 0; i < SEEK; i++) {
        vec2 o = tap * reach(i, SEEK) * WIDEST; tap = GOLDEN * tap; float d = c.z + dot(slope, o) - textureLod(map, c.xy + o, 0.).r;
        if (d > 0.) { gap += d; n++; }
      }
      if (n < .5) return 1.;
      float w = min(gap / n * spread, WIDEST), lit = 0.;
      if (w * size < 2.5) {
        w = max(w, .7 / size);
        for (int i = 0; i < 5; i++) {
          vec2 o = tap * reach(i, 5) * w, q = (c.xy + o) * size - .5, f = fract(q); ivec2 t = ivec2(floor(q)); tap = GOLDEN * tap;
          vec4 z = vec4(texelFetch(map, t, 0).r, texelFetch(map, t + ivec2(1, 0), 0).r, texelFetch(map, t + ivec2(0, 1), 0).r, texelFetch(map, t + ivec2(1, 1), 0).r);
          vec4 s = step(vec4(c.z + dot(slope, o)), z); lit += mix(mix(s.x, s.y, f.x), mix(s.z, s.w, f.x), f.y) * .2;
        }
      } else for (int i = 0; i < TAPS; i++) { vec2 o = tap * reach(i, TAPS) * w; tap = GOLDEN * tap; lit += step(c.z + dot(slope, o), textureLod(map, c.xy + o, 0.).r) / float(TAPS); }
      return lit;
    }
  #endif
`;
const HARD = /float depth = textureLod\( shadowMap, shadowCoord\.xy, 0\.0 \)\.r;[\s\S]*?#endif/, chunk = THREE.ShaderChunk;
if (!HARD.test(chunk.shadowmap_pars_fragment)) throw new Error('three has a new shadow shader: update HARD in materials.js');
chunk.shadowmap_pars_fragment = SOFT + chunk.shadowmap_pars_fragment.replace(HARD, 'shadow = softShadow( shadowMap, shadowCoord.xyz, shadowMapSize.x, shadowRadius );')
  .replaceAll('return mix( 1.0, shadow, shadowIntensity );', 'return keyLit = mix( 1.0, shadow, shadowIntensity );');

// The map covers the closed watch closely, and grows when the watch opens. `half` is in centimetres.
// PCSS reads shadow.radius as the penumbra, in map widths, for one unit of depth. 0.25 is the tangent of half the angle of the lamp.
export function fitShadow(light, half) {
  const s = light.shadow, c = s.camera; if (c.right === half) return;
  c.left = c.bottom = -half; c.right = c.top = half; c.updateProjectionMatrix();
  s.radius = (0.25 * (c.far - c.near)) / (2 * half); s.bias = -0.0015 / (c.far - c.near); s.normalBias = 0.002;
}

const NOISE = /* glsl */`
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
  return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y); }
float soft(float width){ return 1. - smoothstep(.3, 1., width); } // 1 while a detail is wider than a pixel`;

// Baked occlusion darkens the light of the environment. Metal bounces light into its corners, so a corner keeps a cool tint.
const OCCLUSION = /* glsl */`
  #ifdef MOVE
    float occ = pow(clamp(mix(vAo.y, vAo.x, uSeat), 0., 1.), 1.6) * cover;
  #else
    float occ = pow(clamp(mix(vAo.y, vAo.x, uClosed), 0., 1.), 1.6) * cover;
  #endif
  #if NUM_DIR_LIGHTS > 0
    // The key light is also the largest soft box of the environment, so its shadow takes a part of that light too.
    float hidden = (1. - keyLit) * saturate(dot(geometryNormal, directionalLights[0].direction) * 2.);
    occ *= 1. - .30 * hidden; reflectedLight.indirectSpecular *= 1. - .50 * hidden; reflectedLight.indirectDiffuse *= 1. - .30 * hidden;
    #ifdef USE_CLEARCOAT
      clearcoatSpecularIndirect *= 1. - .40 * hidden;
    #endif
  #endif
  float occV = saturate(dot(geometryNormal, geometryViewDir));
  const vec3 DEEP = vec3(.030, .046, .070);
  reflectedLight.indirectDiffuse *= mix(DEEP, vec3(1.), computeMultiBounceOcclusion(occ, material.diffuseContribution));
  reflectedLight.indirectSpecular *= mix(DEEP, vec3(1.), computeMultiBounceOcclusion(computeSpecularOcclusion(occV, occ, material.roughness), material.specularColorBlended));
  reflectedLight.directSpecular *= mix(.35, 1., occ); reflectedLight.directDiffuse *= mix(.6, 1., occ);
  #ifdef USE_CLEARCOAT
    clearcoatSpecularIndirect *= computeSpecularOcclusion(saturate(dot(geometryClearcoatNormal, geometryViewDir)), occ, .2);
  #endif`;

// Adds GLSL to a standard material. `vObj` is the position in the space of the part, and `toView` turns a direction of that space.
export function patch(m, { uniforms = {}, vertex = '', vertexPars = '', pars = '', color = '', rough = '', normal = '', emissive = '', physical = '', light = '' }, key) {
  if (!m.isMeshPhysicalMaterial) physical = '';
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, shared, uniforms);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 ao;\nvarying vec3 vObj;\nvarying vec2 vAo;\n' + vertexPars)
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvObj = position; vAo = ao.xy;\n' + vertex);
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vObj;\nvarying vec2 vAo;\nuniform mat3 normalMatrix;\nuniform vec4 uHands;\nuniform vec2 uCount;\nuniform float uDay,uTime,uLume,uBrush,uLamp,uPick,uWater,uPip,uClosed,uSeat;\n${NOISE}\n#define toView(v) (normalMatrix * (v))\n#define toPart(v) ((v) * normalMatrix)\n${pars}`)
      .replace('#include <color_fragment>', `#include <color_fragment>\nfloat cover = 1.;\n${color}`)
      .replace('#include <metalnessmap_fragment>', `#include <metalnessmap_fragment>\n${rough}`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\n${normal}`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\n${emissive}`)
      .replace('#include <lights_physical_fragment>', `#include <lights_physical_fragment>\n${physical}`)
      .replace('#include <aomap_fragment>', `${light}\n${OCCLUSION}`);
  };
  m.customProgramCacheKey = () => key;
  return m;
}

// A phone gets the plain metal model for all parts except the dial and the bezel, where lacquer makes the look.
export const std = ({ rich, ...o }) => {
  if (TIER > 2 || (rich && TIER > 1)) return new THREE.MeshPhysicalMaterial(o);
  const { anisotropy, clearcoat, clearcoatRoughness, specularIntensity, ...plain } = o; return new THREE.MeshStandardMaterial(plain);
};

// Fine grain that fades when a stroke is smaller than a pixel, so it does not shimmer.
const brushed = (axis) => ({
  rough: `
    ${axis === 'circular'
      ? 'vec2 bq = vec2(length(vObj.xy) * 150., abs(atan(vObj.y, vObj.x)) * 5.);'
      : 'vec2 bq = vec2((vObj.x + vObj.z * .73) * 130., vObj.y * 2.2);'}
    float bf = 1. - smoothstep(.35, 1.1, fwidth(bq.x));
    float bn = (vnoise(bq) * .6 + vnoise(bq * vec2(2.7, 1.6)) * .4 - .5) * bf * uBrush;
    roughnessFactor = clamp(roughnessFactor + bn * .24, .05, 1.);`,
  normal: `
    vec3 bdir = ${axis === 'circular' ? 'vec3(normalize(vObj.xy + 1e-5), 0.)' : 'vec3(1., 0., .3)'};
    normal = normalize(normal + toView(bdir) * bn * .085);`,
});

// What a year on the wrist does to polished steel: hairlines, faint smudges, and a surface that is not perfectly flat.
export const worn = (hair, smudge) => ({
  rough: `
    vec2 wq = vec2(dot(vObj, vec3(.83, .42, .90)), dot(vObj, vec3(-.39, .87, 1.10))); float wf = soft(length(fwidth(wq)) * 300.);
    float wm = vnoise(wq * 2.7 + 7.), wn = vnoise(wq * 8.1 + wm * 2.);
    float hair = 0.;
    if (wf > 0.) {
      vec2 w1 = vec2(dot(wq, vec2(.91, .41)), dot(wq, vec2(-.41, .91))), w2 = vec2(dot(wq, vec2(.33, -.94)), dot(wq, vec2(.94, .33)));
      hair = smoothstep(.90, .99, vnoise(w1 * vec2(2.3, 390.))) * smoothstep(.35, .7, wn) + smoothstep(.92, .99, vnoise(w2 * vec2(3.1, 330.))) * smoothstep(.5, .8, wm);
    }
    hair *= wf * uBrush;
    roughnessFactor += hair * ${hair} + smoothstep(.42, .85, wm * .6 + wn * .4) * ${smudge};`,
  normal: `normal = normalize(normal + toView(vec3(wm - .5, wn - .5, .5 - wm)) * .010 + toView(vec3(.4, .9, .2)) * hair * .03);`,
});

// Soft contact shadows of the hands under the light of the environment, which the shadow map cannot give.
const HANDS = /* glsl */`
  float under(vec2 p, float a, float from, float to, float w, float h){
    vec2 d = vec2(-sin(a), cos(a)); float x = length(p - d * clamp(dot(p, d), from, to));
    return (1. - smoothstep(w * .4, w + h * 1.7, x)) * w / (w + h * .8); }
  float handCover(vec2 p, float drop){
    float r = length(p);
    return (1. - .70 * under(p, uHands.x, 0., .72, .075, .050 + drop)) * (1. - .70 * under(p, uHands.y, 0., 1.18, .060, .082 + drop))
      * (1. - .60 * under(p, uHands.z, -.36, 1.38, .012, .115 + drop))
      * (1. - .55 * (1. - smoothstep(.09, .17, r))); }`;

const PRINT = /* glsl */`uniform sampler2D uPrint;
  // Pad printing leaves a film of paint with a thickness: it has an edge, and it throws a hair of shadow.
  float printEdge(vec4 ink, vec2 p, vec3 L, out vec2 tilt){
    tilt = -vec2(dFdx(ink.a), dFdy(ink.a)) * soft(fwidth(p.x) * 240.);
    return texture2D(uPrint, (p + L.xy / max(L.z, .3) * .0032) / 3. + .5).a * (1. - ink.a) * soft(fwidth(p.x) * 220.); }`;
const KEY = /* glsl */`
  #if NUM_DIR_LIGHTS > 0
    vec3 keyDir = toPart(directionalLights[0].direction);
  #else
    vec3 keyDir = vec3(0., 0., 1.);
  #endif
  vec3 eyeDir = toPart(normalize(vViewPosition));`;

// The disc of the 6 o'clock dial lies under a shaped opening. This gives the shade below the edge of that opening (see aperture() in watch.py).
const OPENING = /* glsl */`
  float opening(vec2 p){
    float c = cos(uDay), s = sin(uDay); p = vec2(c * p.x - s * p.y, s * p.x + c * p.y);
    float d = min(.274 - length(p), length(vec2(abs(p.x) - .170, p.y + .020)) - .096);
    return mix(.16, 1., smoothstep(-.012, .050, abs(p.x) < .074 ? min(d, p.y + .078) : d)); }`;

export function buildMaterials({ dialTex, bezelTex, backTex, wallTex }) {
  const M = {};
  M.steel_polished = patch(std({ color: 0xd9dbe0, metalness: 1, roughness: 0.055 }), worn('.30', '.075'), 'polished');
  M.steel_linear = patch(std({ color: 0xb9bbc0, metalness: 1, roughness: 0.30, anisotropy: 0.75 }), brushed('linear'), 'linear');
  M.steel_circular = patch(std({ color: 0xb9bbc0, metalness: 1, roughness: 0.30, anisotropy: 0.7 }), brushed('circular'), 'circular');
  M.white_gold = patch(std({ color: 0xe8e8ec, metalness: 1, roughness: 0.09 }), worn('.16', '.05'), 'gold');
  // A hand has a satin face, so that it stays bright against the dial, and polished bevels.
  M.hand = patch(std({ color: 0xdcdde2, metalness: 1, roughness: 0.09 }), {
    rough: `vec3 on = toPart(normalize(vNormal)); float face = smoothstep(.93, .985, on.z), hs = vObj.x * 420.;
      float hn = vnoise(vec2(hs, vObj.y * 9.)) * soft(fwidth(hs) * .8); roughnessFactor = mix(.09, .34 + .16 * hn, face);`,
    normal: `normal = normalize(normal + toView(vec3(1., 0., 0.)) * (hn - .5) * .10 * face);`,
  }, 'hand');

  M.dial = patch(std({ rich: 1, color: 0x0f3c7c, metalness: 0.92, roughness: 0.30, clearcoat: 0.42, clearcoatRoughness: 0.05, anisotropy: 0.62 }), {
    uniforms: { uPrint: { value: dialTex } },
    pars: `${PRINT}\n${HANDS}
      const float CUT = .0038; // depth of the laser cut
      vec2 waveField(vec2 p){
        float wob = .62 * sin(p.x * 5.4 + .5 * sin(p.y * 1.7) + uTime * 1.4 * uWater) + .16 * sin(p.x * 11.3 - uTime * uWater);
        return vec2(p.y * 7.6 + wob, .62 * 5.4 * cos(p.x * 5.4 + uTime * 1.4 * uWater));
      }
      float slot(float x, float a){ x = fract(x); return smoothstep(.30 - a, .30 + a, x) * (1. - smoothstep(.72 - a, .72 + a, x)); }`,
    color: `${KEY}
      vec2 wf = waveField(vObj.xy); float waa = fwidth(wf.x) * .75 + .004, near = soft(waa * 4.);
      // The floor of a cut lies deeper, so the eye and the light reach it at a different point. Between them stands the wall.
      vec2 grad = vec2(wf.y, 7.6);
      float eyeShift = -dot(grad, eyeDir.xy) / max(eyeDir.z, .3) * CUT, sunShift = dot(grad, keyDir.xy) / max(keyDir.z, .3) * CUT;
      float open = slot(wf.x, waa), groove = open * slot(wf.x + eyeShift, waa), wall = open - groove;
      float shade = groove * (1. - slot(wf.x + eyeShift + sunShift, waa + .012));
      vec4 ink = texture2D(uPrint, vObj.xy / 3. + .5); vec2 inkTilt; float inkShade = printEdge(ink, vObj.xy, keyDir, inkTilt);
      float rad = length(vObj.xy), ang = atan(vObj.y, vObj.x);
      float rays = (vnoise(vec2(ang * 150., rad * 2.)) * .6 + vnoise(vec2(ang * 410., rad * 5. + 9.)) * .4) - .5; rays *= soft(fwidth(ang) * 90.);
      diffuseColor.rgb *= mix(1.20, .20, smoothstep(.40, 1.50, rad)) * (1. + rays * .5);
      diffuseColor.rgb *= mix(1., .74, groove) * (1. - .38 * shade * near) * (1. - .55 * inkShade);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.30, .46, .70) * mix(1., .25, smoothstep(.6, 1.45, rad)), wall * near * .38);
      diffuseColor.rgb = mix(diffuseColor.rgb, ink.rgb / max(ink.a, .001) * .90, ink.a);
      cover = handCover(vObj.xy, 0.) * (1. - .35 * groove) * (1. - .4 * inkShade);`,
    rough: `roughnessFactor = mix(mix(roughnessFactor + rays * .16, .46, groove), .42, ink.a); metalnessFactor *= 1. - ink.a;`,
    normal: `
      float edge = .045, ex = fract(wf.x);
      float up = smoothstep(.30 - edge, .30, ex) * (1. - smoothstep(.30, .30 + edge * .4, ex)), dn = smoothstep(.72 - edge * .4, .72, ex) * (1. - smoothstep(.72, .72 + edge, ex));
      vec2 wg = normalize(grad); float wk = (up - dn) * .46 * (1. - ink.a) * soft(waa * 3.);
      vec2 tang = vec2(-vObj.y, vObj.x) / max(rad, .05);
      normal = normalize(normal + toView(vec3(wg * wk + tang * rays * .13 * (1. - ink.a) * (1. - groove), 0.)) + vec3(inkTilt * .8, 0.));`,
    emissive: `totalEmissiveRadiance += mix(vec3(.75, .06, .03), vec3(.07, .50, .86), smoothstep(.2, .7, ink.b / max(ink.r, .01))) * ink.a * uLume * .42;`,
    physical: `material.clearcoat *= 1. - ink.a * .7; material.anisotropy *= 1. - max(ink.a, groove); material.alphaT = mix(pow2(material.roughness), 1., pow2(material.anisotropy));`,
  }, 'dial');

  M.dial.shadowSide = THREE.DoubleSide; // an open sheet, so it has no back that could cast

  // A small dial: azurage, the fine concentric grooves that make the light turn like a record.
  M.subdial = patch(std({ rich: 1, color: 0x0b2a58, metalness: 1, roughness: 0.24, clearcoat: 0.25, clearcoatRoughness: 0.06, anisotropy: 0.72 }), {
    uniforms: { uPrint: { value: dialTex } }, pars: `${PRINT}\n${HANDS}`,
    color: `${KEY}
      bool six = abs(vObj.x) < .40 && vObj.y < -.30; vec2 sc = six ? vec2(0., -.745) : vec2(sign(vObj.x) * .745, 0.), sq = vObj.xy - sc; float sr = length(sq);
      float az = sr / .0062, azf = soft(fwidth(az) * .8), azs = fract(az) - .5;
      vec4 ink = texture2D(uPrint, vObj.xy / 3. + .5); vec2 inkTilt; float inkShade = printEdge(ink, vObj.xy, keyDir, inkTilt);
      diffuseColor.rgb *= mix(1., .45, smoothstep(.24, .39, sr)) * (1. - .45 * azf * smoothstep(.30, .5, abs(azs))) * (1. - .6 * inkShade);
      // The counters have a silver ring with dark numerals, like a chronograph.
      float band = six ? 0. : smoothstep(.205, .205 + fwidth(sr) + .001, sr), groove2 = six ? 0. : 1. - smoothstep(.002, .005 + fwidth(sr), abs(sr - .205));
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.70, .72, .75) * (1. - .16 * azf * smoothstep(.30, .5, abs(azs))) * (1. - .5 * inkShade), band) * (1. - .6 * groove2);
      diffuseColor.rgb = mix(diffuseColor.rgb, mix(ink.rgb / max(ink.a, .001) * .90, vec3(.006, .012, .035), band), ink.a);
      cover = handCover(vObj.xy, .04) * (1. - .4 * inkShade);
      if (!six) cover *= (1. - .75 * under(sq, vObj.x > 0. ? uCount.x : uCount.y, -.08, .29, .020, .016)) * (1. - .7 * (1. - smoothstep(.030, .075, sr)));`,
    rough: `roughnessFactor = mix(roughnessFactor, .42, ink.a); metalnessFactor *= 1. - ink.a;`,
    normal: `normal = normalize(normal + toView(vec3(sq / max(sr, .001) * azs * .75 * azf * (1. - ink.a), 0.)) + vec3(inkTilt * .8, 0.));`,
    emissive: `totalEmissiveRadiance += vec3(.07, .50, .86) * ink.a * uLume * .46;`,
    physical: `material.clearcoat *= 1. - ink.a * .7; material.anisotropy *= (1. - ink.a) * mix(1., .55, azf); material.alphaT = mix(pow2(material.roughness), 1., pow2(material.anisotropy));`,
  }, 'subdial');
  M.subdial.shadowSide = THREE.DoubleSide;

  // Day: translucent enamel over engine-turned rays. Night: aventurine glass with gold stars. The disc turns, so +Y is always noon.
  const STARS = [[-.215, -.075, .013], [-.150, -.050, .008], [-.105, -.235, .012], [-.235, -.160, .009], [.110, -.055, .010], [.180, -.090, .014], [.235, -.175, .008], [.130, -.240, .010], [.055, -.262, .008], [-.045, -.060, .007], [.262, -.060, .007], [-.165, -.215, .007]];
  M.sky = patch(std({ color: 0xffffff, metalness: 1, roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.03 }), {
    uniforms: { uStars: { value: STARS.map((s) => new THREE.Vector3(...s)) } }, pars: `${OPENING}\nuniform vec3 uStars[${STARS.length}];`,
    color: `${KEY}
      cover = opening(vObj.xy);
      float dayside = smoothstep(-.010, .010, vObj.y); vec2 dq = vObj.xy - vec2(0., .164); float da = atan(dq.x, dq.y), dl = length(dq);
      float turnF = soft(fwidth(dl) * 90.), rose = sin(da * 36. + sin(dl * 95.) * .9);
      vec3 dayC = mix(vec3(.62, .74, .80), vec3(.16, .36, .55), smoothstep(.05, .30, dl)); dayC = mix(vec3(.70, .47, .33), dayC, smoothstep(.0, .10, vObj.y)) * (.86 + .14 * rose * turnF);
      vec2 fc = vObj.xy * 95., fi = floor(fc), fo = fract(fc) - vec2(h21(fi + 3.), h21(fi + 8.)) * .7 - .15; float fr = h21(fi);
      float fleck = step(.55, fr) * (1. - smoothstep(.04, .16, length(fo))) * soft(fwidth(fc.x) * .9), spark = pow(.5 + .5 * sin(fr * 90. + dot(eyeDir, vec3(37., 29., 11.)) * (2. + fr * 3.)), 4.);
      float star = 0.;
      for (int i = 0; i < ${STARS.length}; i++) { vec2 q = abs(vObj.xy - uStars[i].xy) / uStars[i].z; float aa = fwidth(vObj.x) / uStars[i].z; star = max(star, 1. - smoothstep(.0, .05 + aa, sqrt(q.x) + sqrt(q.y) - 1.)); }
      star *= 1. - dayside;
      diffuseColor.rgb = mix(vec3(.010, .026, .085) + vec3(.9, .62, .30) * fleck * (.12 + .88 * spark), dayC, dayside);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1., .74, .36), star);`,
    rough: `roughnessFactor = mix(mix(.34, .33, dayside), .16, star);`,
    normal: `
      vec2 dd = dq / max(dl, .001), dt = vec2(dd.y, -dd.x);
      normal = normalize(normal + toView(vec3(dt * cos(da * 36. + sin(dl * 95.) * .9) * .10 + dd * cos(dl * 95.) * .03, 0.)) * dayside * turnF);`,
    emissive: `totalEmissiveRadiance += vec3(.14, .85, .64) * star * uLume * .8;`,
  }, 'sky');
  M.gold = patch(std({ color: 0xffc061, metalness: 1, roughness: 0.17 }), {
    pars: OPENING, color: 'cover = opening(vObj.xy);',
    rough: `vec2 gq = vObj.xy - vec2(0., .164); float gr = length(gq), ga = atan(gq.y, gq.x), gface = 1. - smoothstep(.043, .046, gr), gf = soft(fwidth(gr) * 160.);
      float g1 = ga * 18. + gr * 150., g2 = ga * 18. - gr * 150.; roughnessFactor += (.10 * abs(sin(g1 * .5)) * gface + .08) * gf;`,
    normal: `vec2 gd = gq / max(gr, .001), gt = vec2(-gd.y, gd.x);
      normal = normalize(normal + toView(vec3((gd + gt) * cos(g1) + (gt - gd) * cos(g2), 0.)) * .13 * gface * gf * smoothstep(.003, .012, gr));`,
  }, 'sungold');
  M.moon = patch(std({ color: 0xeef0f4, metalness: 1, roughness: 0.12 }), {
    pars: OPENING, color: 'cover = opening(vObj.xy);',
    rough: `vec2 mq = (vObj.xy + vec2(0., .164)) / .072; float mf = soft(fwidth(mq.x) * 5.);
      float sea = smoothstep(.46, .66, vnoise(mq * 1.9 + 4.3) * .65 + vnoise(mq * 4.7 + 1.7) * .35);
      vec2 mt = vec2(0.); for (int i = 0; i < 7; i++) { float fi = float(i); vec2 c = vec2(h21(vec2(fi, 2.)), h21(vec2(fi, 5.))) * 1.5 - .75; float s = .07 + .13 * h21(vec2(fi, 9.)); vec2 o = mq - c; float l = length(o) / s; mt += o / max(length(o), .01) * (smoothstep(.55, .85, l) - smoothstep(.85, 1.25, l) * 1.) * step(l, 1.25); }
      roughnessFactor += .20 * sea; diffuseColor.rgb *= 1. - .34 * sea;`,
    normal: `normal = normalize(normal + toView(vec3(mt, 0.)) * .10 * mf);`,
    emissive: `totalEmissiveRadiance += vec3(.12, .80, .60) * uLume * .42 * (1. - .5 * sea);`,
  }, 'moon');

  // The inner wall carries an engraving, cut by a laser: a rough, dark floor with a bright edge.
  M.wall = patch(std({ color: 0xb9bbc0, metalness: 1, roughness: 0.26, anisotropy: 0.7 }), {
    uniforms: { uPrint: { value: wallTex } }, pars: 'uniform sampler2D uPrint;',
    color: `float wa = atan(vObj.x, vObj.y) * 1.2732395; vec2 wu = vec2(wa, (vObj.z - .078) / .147); vec2 wx = vec2(dFdx(vObj.x) * vObj.y - dFdx(vObj.y) * vObj.x, dFdy(vObj.x) * vObj.y - dFdy(vObj.y) * vObj.x) / dot(vObj.xy, vObj.xy) * 1.2732395;
      float cutIn = step(0., wu.y) * step(wu.y, 1.) * textureGrad(uPrint, wu, vec2(wx.x, dFdx(wu.y)), vec2(wx.y, dFdy(wu.y))).r; diffuseColor.rgb *= mix(1., .16, cutIn);`,
    rough: 'roughnessFactor = mix(roughnessFactor, .55, cutIn);',
    normal: 'normal = normalize(normal + vec3(dFdx(cutIn), dFdy(cutIn), 0.) * .5);',
  }, 'wall');

  M.bezel_insert = patch(std({ rich: 1, color: 0x030a1e, metalness: 0.0, roughness: 0.30, specularIntensity: 0.3, clearcoat: 1, clearcoatRoughness: 0.03 }), {
    uniforms: { uPrint: { value: bezelTex } },
    pars: 'uniform sampler2D uPrint;',
    color: `
      float bk = texture2D(uPrint, vObj.xy / 3.9 + .5).r;
      // The floor of each letter lies deeper, so one wall is in the shade and the other wall takes the light.
      ${KEY} vec2 dip = vObj.xy - (eyeDir.xy / max(eyeDir.z, .35)) * .010; float deep = bk * texture2D(uPrint, dip / 3.9 + .5).r;
      float lit = texture2D(uPrint, (dip + keyDir.xy / max(keyDir.z, .35) * .012) / 3.9 + .5).r, grain = vnoise(vObj.xy * 210.) * soft(fwidth(vObj.x) * 210.);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.16, .17, .20), bk); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.72, .73, .71) * (.92 + .16 * grain) * mix(.42, 1., lit), deep);`,
    rough: 'roughnessFactor = mix(roughnessFactor, .42, bk);',
    // The words are engraved and filled, so the lacquer dips at their edges.
    normal: 'normal = normalize(normal + vec3(dFdx(bk), dFdy(bk), 0.) * .35);',
    emissive: `
      float top = smoothstep(.965, .985, dot(normalize(vObj.xy), vec2(sin(uPick), cos(uPick))));
      totalEmissiveRadiance += bk * (vec3(.05, .46, .74) * uLume * .72 + vec3(1., .93, .78) * top * .55 * uLamp);`,
    physical: 'material.clearcoat *= 1. - bk * .6;',
  }, 'bezel');

  // Glow paint is a translucent, grainy filling: light wraps around its dome and comes out at the thin edge.
  const filling = (extra = '', glow = '.07, .50, .86') => ({
    rough: `vec3 on = toPart(normalize(vNormal)); float thin = 1. - smoothstep(.55, .99, on.z), lf = soft(fwidth(vObj.x) * 260.), lg = (vnoise(vObj.xy * 260.) * .6 + vnoise(vObj.xy * 90. + 5.) * .4 - .5) * lf;
      diffuseColor.rgb *= (1. + lg * .22) * (1. - .6 * uLume); roughnessFactor += lg * .3;`,
    normal: `normal = normalize(normal + toView(vec3(vnoise(vObj.xy * 230. + 3.) - .5, vnoise(vObj.xy * 230. + 19.) - .5, 0.)) * .22 * lf);`,
    emissive: `totalEmissiveRadiance += vec3(${glow}) * uLume * .98 * (1. - .42 * thin + lg * .35)${extra};`,
    light: `
      #if NUM_DIR_LIGHTS > 0
        float wn = dot(normal, directionalLights[0].direction);
        reflectedLight.directDiffuse += diffuseColor.rgb * directionalLights[0].color * RECIPROCAL_PI * (saturate((wn + .7) / 1.7) - saturate(wn)) * .55 * vec3(.92, 1., .78);
      #endif
      reflectedLight.indirectDiffuse *= 1. + thin * vec3(.55, .75, .35);`,
  });
  M.lume = patch(std({ color: 0xc6ccb8, metalness: 0, roughness: 0.55, clearcoat: 0.5, clearcoatRoughness: 0.3 }), filling(), 'lume');
  M.lume_hand = patch(std({ color: 0xc6ccb8, metalness: 0, roughness: 0.55, clearcoat: 0.5, clearcoatRoughness: 0.3 }), filling('', '.08, .84, .46'), 'lumehand'); // green, so the minutes stand apart from the hours
  M.pip = patch(std({ color: 0xb4bda6, metalness: 0, roughness: 0.4, clearcoat: 1 }), filling(' + vec3(9., .25, .08) * uPip', '.08, .84, .46'), 'pip');
  M.red = patch(std({ color: 0xc41208, metalness: 0, roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.08 }), {}, 'bare');

  M.blued = patch(std({ color: 0x1230a0, metalness: 1, roughness: 0.16 }), {}, 'bare');
  M.gasket = patch(std({ color: 0x050505, roughness: 0.8 }), {}, 'bare');
  M.back_ring = patch(std({ color: 0xb9bbc0, metalness: 1, roughness: 0.30, anisotropy: 0.6 }), {
    ...brushed('circular'), uniforms: { uPrint: { value: backTex } }, pars: 'uniform sampler2D uPrint;',
    // The back is seen from behind, so its print is mirrored in object space.
    color: `float bk = texture2D(uPrint, vec2(-vObj.x, vObj.y) / 3.5 + .5).r * step(vObj.z, -.5); diffuseColor.rgb *= mix(1., .10, bk);`,
  }, 'backring');
  if (TIER > 2) for (const m of [M.dial, M.subdial, M.sky]) m.defines.DIAL = ''; // the full shadow filter
  return M;
}

export function crystalMaterial(cube) {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uEnv: { value: cube }, uRot: { value: new THREE.Matrix3() }, uGain: { value: 1 } },
    vertexShader: `varying vec3 vN, vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `uniform samplerCube uEnv; uniform mat3 uRot; uniform float uGain; varying vec3 vN, vW;
      void main(){
        vec3 v = normalize(vW - cameraPosition), n = normalize(vN); if (dot(n, v) > 0.) n = -n;
        vec3 r = uRot * reflect(v, n); r.x *= -1.;
        float f = .0035 + .85 * pow(1. - abs(dot(n, v)), 5.);
        vec3 c = textureLod(uEnv, r, 0.).rgb;
        // The anti-reflective coating leaves a violet cast.
        gl_FragColor = vec4(c * f * mix(vec3(.55, .70, 1.30), vec3(1.), smoothstep(.01, .2, f)) * uGain, 1.);
      }`,
  });
}
