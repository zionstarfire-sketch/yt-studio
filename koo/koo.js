// Koo: toon 3D character with ink outlines and drawn faces. createKoo() -> { root, set(state) }
import * as T from 'three';
import { RoundedBoxGeometry } from '/node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js';

export const INK = 0x2a1470;
const ramp = new T.DataTexture(new Uint8Array([150,150,150,255,215,215,215,255,255,255,255,255,255,255,255,255]), 4, 1);
ramp.needsUpdate = true; ramp.minFilter = ramp.magFilter = T.NearestFilter;
const mats = new Map();
export const M = c => mats.get(c) || (mats.set(c, new T.MeshToonMaterial({ color: c, gradientMap: ramp })), mats.get(c));
const inkMat = w => new T.ShaderMaterial({ side: T.BackSide, uniforms: { c: { value: new T.Color(INK) } },
  vertexShader: `void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position+normalize(normal)*${w.toFixed(3)},1.);}`,
  fragmentShader: 'uniform vec3 c;void main(){gl_FragColor=vec4(c,1.);\n#include <colorspace_fragment>\n}' });
export const O = inkMat(.085), Othin = inkMat(.035);
// flat white head with a soft lavender rim, unaffected by scene lights
const headMat = (rim, lit) => new T.ShaderMaterial({ vertexShader: 'varying vec3 n;void main(){n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  uniforms: { rim: { value: new T.Vector3(...rim) }, lit: { value: new T.Vector3(...lit) } },
  fragmentShader: 'uniform vec3 rim,lit;varying vec3 n;void main(){float k=smoothstep(.05,.5,dot(normalize(n),normalize(vec3(.35,.45,.8))));gl_FragColor=vec4(mix(rim,lit,k),1.);\n#include <colorspace_fragment>\n}' });
const skinMat = headMat([.66,.62,.86], [.985,.98,1]), yellowMat = headMat([.82,.47,.07], [1,.76,.19]); // linear colour values
export function add(p, geo, col, x = 0, y = 0, z = 0, o = O, rz = 0) {
  const m = new T.Mesh(geo, M(col)); m.position.set(x, y, z); m.rotation.z = rz; m.castShadow = m.receiveShadow = true;
  if (o) m.add(new T.Mesh(geo, o)); p.add(m); return m;
}
export const S = (a, sx = 1, sy = 1, sz = 1) => new T.SphereGeometry(a, 48, 32).scale(sx, sy, sz);
export const C = (a, b) => new T.CapsuleGeometry(a, b, 12, 32);
export const B = (w, h, d, r) => new RoundedBoxGeometry(w, h, d, 6, r);
export function tube(p, pts, rad, col, o = O) {
  const v = pts.map(a => new T.Vector3(...a)), g = new T.TubeGeometry(new T.CatmullRomCurve3(v), 32, rad, 16);
  add(p, g, col, 0, 0, 0, o); for (const q of [v[0], v[v.length - 1]]) add(p, S(rad), col, q.x, q.y, q.z, o);
}

function faceTexture(mood) {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 814;
  const g = c.getContext('2d'); g.translate(512, c.height / 2); g.lineCap = g.lineJoin = 'round';
  const ink = '#2a1470';
  const line = (p, w) => { g.strokeStyle = ink; g.lineWidth = w; g.beginPath(); g.moveTo(p[0], p[1]); g.quadraticCurveTo(p[2], p[3], p[4], p[5]); g.stroke(); };
  const el = (x, y, a, b, col, s = 0, e = 7) => { g.fillStyle = col; g.beginPath(); g.ellipse(x, y, a, b, 0, s, e); g.fill(); };
  for (const s of [-1, 1]) {
    el(s * 330, 120, 92, 48, 'rgba(240,110,120,.45)');
    const x = s * 230;
    if (mood === 'sleep') { line([x - 90, -10, x, 45, x + 90, -10], 30); line([x - 80, -150, x, -175, x + 80, -150], 30); }
    else if (mood === 'flat') { line([x - 105, -45, x, -45, x + 105, -45], 32); el(x, -42, 60, 62, ink, 0, Math.PI); el(x + 20, -15, 13, 13, '#fff'); line([x - 90, -150, x, -160, x + 90, -150], 32); }
    else if (mood === 'smug') { line([x - 105, -40, x, -48, x + 105, -40], 30); el(x + 18, 2, 52, 44, ink); el(x + 36, -6, 14, 14, '#fff'); line([x - 95, -150, x, -175, x + 95, s > 0 ? -200 : -140], 34); }
    else { const k = mood === 'wow' ? 1.15 : 1, up = mood === 'wow' ? -40 : 0;
      el(x, -10, 74 * k, 104 * k, ink); el(x + 24, -48, 27, 33, '#fff'); el(x - 24, 34, 12, 14, '#fff'); line([x - 80, -165 + up, x, -190 + up * 1.5, x + 80, -170 + up], 30); }
  }
  if (mood === 'wow') { el(0, 175, 56, 72, ink); el(0, 205, 34, 30, '#ee6f7a'); }
  else if (mood === 'flat') line([-60, 170, 0, 165, 60, 170], 30);
  else if (mood === 'smug') line([-85, 165, 20, 215, 110, 130], 32);
  else if (mood === 'sleep') el(0, 170, 26, 20, ink);
  else { g.fillStyle = ink; g.beginPath(); g.moveTo(-105, 130); g.quadraticCurveTo(0, 160, 105, 130); g.quadraticCurveTo(70, 255, 0, 255); g.quadraticCurveTo(-70, 255, -105, 130); g.fill(); el(0, 225, 48, 22, '#ee6f7a'); }
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t;
}

export function createKoo({ hoodie = 0xf5a814, hoodie2 = 0xd98a06, shoes = 0xe5483b, extras = true, tuft = extras, yellow = false, lift = 0, build = 1, hat = null, hair = null } = {}) {
  const HOOD = hoodie, HOOD2 = hoodie2, SKIN = yellow ? 0xffd84a : 0xfffaf2, DARK = 0x2c2a38;
  const root = new T.Group();
  const pivot = (x, y, z, parent = root) => { const g = new T.Group(); g.position.set(x, y, z); parent.add(g); return g; };
  const upper = pivot(0, lift, 0);
  add(upper, new T.LatheGeometry([[0,0],[.66,.03],[.72,.25],[.6,.85],[.42,1.18],[0,1.25]].map(a => new T.Vector2(...a)), 48), HOOD, 0, 1.3, 0).scale.set(build, 1, 1 + (build - 1) * .6);
  const legs = [-1, 1].map(s => { const g = pivot(s * .34 * build, 1.42 + lift, 0); const L = (1.05 + lift) / 1.05; tube(g, [[0,0,0],[s*.02,-.55*L,0],[s*.04,-1.05*L,0]], .23 * build, 0x34324a); add(g, S(.34,1.05,.7,1.35), shoes, s*.08, -1.18 - lift, .12); return g; });
  const arms = [-1, 1].map(s => { const g = pivot(s * .5 * build * build, 2.28, 0, upper); tube(g, [[0,0,0],[s*.45,-.36,.1],[s*.52,-.86,.2]], .18 * build * build, HOOD); add(g, S(.24 * build), SKIN, s*.52, -1.06, .22); return g; });
  add(upper, S(.86,1.15,.7,.8), HOOD2, 0, 2.35, -.5);
  add(upper, new T.TorusGeometry(.56,.19,20,48).rotateX(Math.PI/2), HOOD, 0, 2.5, 0);
  add(upper, B(.9,.45,.14,.07), HOOD2, 0, 1.62, .68, Othin);
  for (const x of [-.22,.22]) tube(upper, [[x,2.38,.68],[x*1.1,2.1,.8],[x*1.2,1.85,.76]], .035, 0xffffff, null);
  if (extras) { add(upper, new T.TorusGeometry(.8,.1,16,64).rotateX(Math.PI/2+.25), DARK, 0, 2.62, .05);
  for (const x of [-.82,.82]) { add(upper, S(.34,.7,1,1), DARK, x, 2.55, .38); add(upper, S(.2,.6,1,1), 0x35c2a0, x*1.18, 2.55, .38, Othin); } }

  const head = pivot(0, 2.7, 0, upper), hy = 1.25; // neck pivot
  add(head, S(1.42,1.04,.98,.9), SKIN, 0, hy, 0).material = yellow ? yellowMat : skinMat;
  const tex = Object.fromEntries(['happy','flat','smug','wow','sleep'].map(m => [m, faceTexture(m)]));
  const faceMat = new T.MeshBasicMaterial({ map: tex.flat, transparent: true });
  const face = new T.Mesh(new T.PlaneGeometry(2.2, 1.75), faceMat); face.position.set(0, hy - .17, 1.33); head.add(face);
  if (tuft) { tube(head, [[-.15,hy+1.3,.3],[0,hy+1.8,.35],[.45,hy+1.95,.35],[.7,hy+1.73,.3]], .13, 0x2b2233);
  tube(head, [[-.38,hy+1.29,.25],[-.45,hy+1.6,.3],[-.25,hy+1.77,.3]], .1, 0x2b2233);
  const pl = !tuft ? { rotation: {} } : add(head, B(.46,.17,.05,.02), 0xf2a27e, .82, hy+.77, 1.0, Othin, -.6); pl.rotation.y = .6; }
  if (hair !== null) { add(head, new T.SphereGeometry(1.5, 40, 20, 0, 7, 0, 1.15).scale(1.07,.98,.94), hair, 0, hy, -.06).rotation.x = -.25; add(head, S(.6), hair, 0, hy+1.3, -.5); }
  if (hat !== null) { add(head, new T.CylinderGeometry(.85,1.0,.7,32), hat, 0, hy+1.45, 0); add(head, new T.CylinderGeometry(1.75,1.75,.14,40), hat, 0, hy+1.1, 0); }

  // insect form: antennae + wings
  const feelers = [-1, 1].map(s => { const g = pivot(s*.75, hy+1.05, .2, head); tube(g, [[0,0,0],[s*.25,.6,0],[s*.75,.85,.1]], .06, DARK); add(g, S(.17), 0x7a5cd6, s*.8, .86, .1); return g; });
  const wingGeo = new T.CircleGeometry(1, 48).scale(1.6, .62, 1).translate(1.55, 0, 0);
  const wingMat = new T.MeshBasicMaterial({ color: 0xd6f1ff, transparent: true, opacity: .72, side: T.DoubleSide, depthWrite: false });
  const wings = [-1, 1].map(s => { const side = pivot(s*.35, 2.15, -.7, upper); side.scale.x = s; const g = pivot(0, 0, 0, side);
    g.add(new T.Mesh(wingGeo, wingMat));
    g.add(new T.LineLoop(new T.BufferGeometry().setFromPoints(Array.from({length:48}, (_, i) => { const a = i/48*Math.PI*2; return new T.Vector3(1.55+1.6*Math.cos(a), .62*Math.sin(a), 0); })), new T.LineBasicMaterial({ color: INK })));
    return g; });

  function set({ mood = 'flat', armL = 0, armR = 0, legL = 0, legR = 0, tilt = 0, nod = 0, insect = 0, flap = 0.5 } = {}) {
    if (faceMat.map !== tex[mood]) faceMat.map = tex[mood];
    arms[0].rotation.z = -armL; arms[1].rotation.z = armR; legs[0].rotation.x = legL; legs[1].rotation.x = legR;
    head.rotation.z = tilt; head.rotation.x = nod;
    for (const f of feelers) { f.visible = insect > 0; f.scale.setScalar(Math.max(insect, .001)); }
    for (const w of wings) { w.parent.visible = insect > 0; w.scale.setScalar(Math.max(insect, .001)); w.rotation.z = flap; }
  }
  set();
  return { root, set };
}
