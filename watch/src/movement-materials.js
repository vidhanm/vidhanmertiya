// Finishes of the movement: Geneva stripes, perlage, snailing, black polish, jewels. Each one keeps its bevels bright.
import * as THREE from 'three';
import { patch, std, worn } from './materials.js';
import { arcText, toTexture } from './textures.js';
import { PERSON } from './data.js';

export const swing = { value: 0 }; // angle of the balance, for its spring
const HALF = 1.55;

// Red: the bridges. Green: the rotor. Both are engraved, and then filled with colour.
function engraving(px) {
  const c = document.createElement('canvas'); c.width = c.height = px; const g = c.getContext('2d'), u = px / (2 * HALF), name = `${PERSON.first} ${PERSON.last}`.toUpperCase(), deg = Math.PI / 180;
  g.fillStyle = '#000'; g.fillRect(0, 0, px, px); g.translate(px / 2, px / 2); g.globalCompositeOperation = 'lighter';
  // `a` is the angle from +X, as in movement.py.
  const put = (color, text, r, a, size, flip, spacing = 0.16) => { g.fillStyle = color; arcText(g, text, r * u, (90 - a) * deg, size * u, { spacing, weight: 600, flip }); };
  put('#f00', PERSON.first.toUpperCase(), 1.335, 218.5, 0.082, true); put('#f00', PERSON.last.toUpperCase(), 1.335, 245.5, 0.082, true);
  put('#f00', 'TEN PROJECTS', 1.345, 65.8, 0.062, false); put('#f00', 'INDIA MADE', 1.345, 36, 0.062, false);
  put('#0f0', name, 1.312, 270, 0.165, true, 0.26); put('#0f0', 'TEN PROJECTS', 1.312, 214, 0.085, true, 0.2); put('#0f0', 'INDIA MADE', 1.312, 326, 0.085, true, 0.2);
  return toTexture(c, { srgb: false });
}

// `face` is 1 on the flat top, `bevel` is 1 on a polished edge.
const FACE = 'vec3 on = toPart(normalize(vNormal)); float face = smoothstep(.93, .985, abs(on.z)), bevel = (1. - face) * smoothstep(.12, .35, abs(on.z)), side = 1. - face - bevel;';
const PRINT = `uniform sampler2D uPrint;`;
const FILL = (ch, color) => `
  vec2 pu = vObj.xy / ${(2 * HALF).toFixed(2)} + .5; float cutIn = texture2D(uPrint, pu).${ch} * step(.9, toPart(normalize(vNormal)).z);
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(${color}), cutIn);`;

export function movementMaterials({ mobile }) {
  const print = { value: engraving(mobile ? 1024 : 2048) }, M = {};
  const names = new Map(), same = (code, key) => { const text = JSON.stringify({ ...code, uniforms: 0 }); if (!names.has(text)) names.set(text, key); return names.get(text); }; // the same code is one program
  const make = (key, look, code) => { const m = patch(std({ metalness: 1, ...look }), code, 'mv-' + same(code, key)); m.defines.MOVE = ''; M[key] = m; };

  make('bridge', { color: 0xc4c7ce, roughness: 0.2 }, {
    uniforms: { uPrint: print }, pars: PRINT, color: FILL('r', '1., .60, .16'),
    rough: `${FACE}
      const vec2 SD = vec2(.819, .574); vec2 sp = vec2(dot(vObj.xy, SD), dot(vObj.xy, vec2(-SD.y, SD.x))); float st = sp.x / .155, sn = fract(st) - .5, sw = soft(fwidth(st) * 2.5);
      float sq = (sp.y + sn * sn * .13) * 210., sg = (vnoise(vec2(sq, floor(st) * 7. + sn * 2.)) * .65 + vnoise(vec2(sq * 2.3, floor(st) * 3.)) * .35 - .5) * soft(fwidth(sq) * .8);
      roughnessFactor = mix(mix(.05, .32, side), .21 + .20 * sg, face); roughnessFactor = mix(roughnessFactor, .30, cutIn);`,
    normal: `normal = normalize(normal + face * (1. - cutIn) * toView(vec3(SD * sn * .25 * sw + vec2(-SD.y, SD.x) * sg * .13, 0.)) + vec3(dFdx(cutIn), dFdy(cutIn), 0.) * .5);`,
  });
  make('plate', { color: 0xa2a5ad, roughness: 0.34 }, {
    pars: `float perl(vec2 p, out vec2 g){ vec2 q = p * 8.4, id = floor(q); float best = -1e9, r = 0.; g = vec2(0.);
      for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 c = id + vec2(float(x), float(y)); vec2 o = q - c - vec2(.5 + .5 * mod(c.y, 2.), .5); float l = length(o), rank = c.x + c.y * 97.;
        if (l < .74 && rank > best) { best = rank; r = l; g = o / max(l, .01); } }
      return r; }`,
    rough: `${FACE} vec2 pg; float pr = perl(vObj.xy, pg), ring = vnoise(vec2(pr * 46., 3.)); roughnessFactor = mix(mix(.07, .30, side), .24 + .22 * ring, face);`,
    normal: `float pf = 1. - smoothstep(.3, 1., fwidth(pr) * 46.); normal = normalize(normal + face * toView(vec3(pg * (sin(pr * 70.) * .07 * pf + pr * .11 * soft(fwidth(pr) * 4.)), 0.)));`,
  });
  const lathe = { // a circular grain on the face, bright bevels
    rough: `${FACE} float wr = length(vObj.xy), wn = vnoise(vec2(wr * 260., 1.)) * (1. - smoothstep(.4, 1.2, fwidth(wr) * 260.)); roughnessFactor = mix(mix(.07, .26, side), .15 + .20 * wn, face);`,
    normal: `normal = normalize(normal + face * toView(vec3(normalize(vObj.xy + 1e-5) * (wn - .5) * .10, 0.)));`,
  };
  make('brass', { color: 0xf7bd62, roughness: 0.2 }, lathe); make('violet', { color: 0xc01f78, roughness: 0.2 }, lathe); make('rhodium', { color: 0xd6d8dd, roughness: 0.2 }, lathe); make('balance', { color: 0xffb98a, roughness: 0.16 }, lathe);
  const snail = {
    rough: `${FACE} float wr = length(vObj.xy), wa = atan(vObj.y, vObj.x), sl = (wa + wr * 5.) * 95., sf = soft(fwidth(wr) * 140.) * step(.02, wr), wn = (vnoise(vec2(sl, wr * 9.)) - .5) * sf;
      roughnessFactor = mix(mix(.06, .28, side), .20 + .16 * wn, face);`,
    normal: `vec2 wd = normalize(vObj.xy + 1e-5); normal = normalize(normal + face * toView(vec3(vec2(-wd.y, wd.x) * (wn * .30 + .10 * sin(wa * 2. + wr * 9.)) + wd * wn * .10, 0.)));`,
  };
  make('snail', { color: 0xc9ccd3, roughness: 0.2 }, snail); make('gold_snail', { color: 0xffbe5c, roughness: 0.2 }, snail);
  make('steel_polished', { color: 0xd9dbe0, roughness: 0.06 }, worn('.16', '.05'));
  make('steel_brushed_part', { color: 0xc6c8ce, roughness: 0.25 }, {
    rough: `${FACE} float bq = dot(vObj.xy, vec2(.5, .866)) * 240., bn = (vnoise(vec2(bq, dot(vObj.xy, vec2(-.866, .5)) * 4.)) - .5) * soft(fwidth(bq) * .8); roughnessFactor = mix(mix(.05, .22, side), .24 + .22 * bn, face);`,
    normal: `normal = normalize(normal + face * toView(vec3(.5, .866, 0.)) * bn * .14);`,
  });
  make('gold_part', { color: 0xffbd58, roughness: 0.10 }, {});
  make('blued', { color: 0x4a86ea, roughness: 0.17 }, {});
  make('spring', { color: 0x8fa3c4, roughness: 0.18 }, {});
  // One end of the spring turns with the balance and the other end stays at its stud, so the coils wind and unwind.
  make('hairspring', { color: 0x4a7cff, roughness: 0.16 }, {
    uniforms: { uSwing: swing }, vertexPars: 'uniform float uSwing;\n',
    vertex: `float hr = length(position.xy), hs = clamp((hr - .040) / .175, 0., 1.), ha = -uSwing * hs, hk = 1. - .055 * uSwing * sin(3.14159 * hs); transformed.xy = mat2(cos(ha), sin(ha), -sin(ha), cos(ha)) * position.xy * hk;`,
  });
  make('rotor', { color: 0xf5b75a, roughness: 0.2 }, {
    uniforms: { uPrint: print }, pars: PRINT, color: FILL('g', '.012, .030, .11'),
    rough: `${FACE} float wr = length(vObj.xy), ra = (atan(vObj.y, vObj.x) + .16 * sin(wr * 7.)) * 13., rs = fract(ra) - .5, rn = (vnoise(vec2(wr * 230., floor(ra) * 5. + rs * 3.)) - .5) * soft(fwidth(wr) * 190.);
      roughnessFactor = mix(mix(mix(.06, .26, side), .20 + .18 * rn, face), .34, cutIn);`,
    normal: `vec2 wd = normalize(vObj.xy + 1e-5); normal = normalize(normal + face * (1. - cutIn) * toView(vec3(vec2(-wd.y, wd.x) * rs * .42 + wd * rn * .12, 0.)) + vec3(dFdx(cutIn), dFdy(cutIn), 0.) * .5);`,
  });
  make('rotor_web', { color: 0xc4c7ce, roughness: 0.2 }, snail);
  // Light enters a ruby at the top and gathers at the side that is far from the lamp.
  make('ruby', { color: 0x7a0216, metalness: 0, roughness: 0.03, clearcoat: 1, clearcoatRoughness: 0.02 }, {
    light: `
      #if NUM_DIR_LIGHTS > 0
        vec3 rn = toPart(normal), rl = toPart(directionalLights[0].direction); float glow = pow(saturate(.55 - .9 * dot(rn.xy, rl.xy)), 2.) + .25 * (1. - saturate(rn.z));
        totalEmissiveRadiance += vec3(1., .035, .11) * directionalLights[0].color * glow * .24;
      #endif`,
  });
  return M;
}
