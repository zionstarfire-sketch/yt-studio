// Koo's world: soft-lit, textured, detailed 3D sets (no ink outlines: only characters get those).
import * as T from 'three';
import { RoundedBoxGeometry } from '/node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js';

let seed = 11; export const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const pick = a => a[Math.floor(rnd() * a.length)];
const cache = new Map();
export const M = (col, rough = .75, extra) => { const k = col + ':' + rough; if (extra) return new T.MeshStandardMaterial({ color: col, roughness: rough, ...extra });
  return cache.get(k) || (cache.set(k, new T.MeshStandardMaterial({ color: col, roughness: rough })), cache.get(k)); };
export function canvasTex(w, h, draw, rx = 1, ry = 1) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 8; return t; }
const speckle = (g, w, h, n, a = .08) => { for (let i = 0; i < n; i++) { g.fillStyle = rnd() < .5 ? `rgba(0,0,0,${a * rnd()})` : `rgba(255,255,255,${a * rnd()})`; g.beginPath(); g.arc(rnd() * w, rnd() * h, 1 + rnd() * 3, 0, 7); g.fill(); } };
export function add(p, geo, mat, x = 0, y = 0, z = 0, cast = true) { const m = new T.Mesh(geo, typeof mat === 'number' ? M(mat) : mat); m.position.set(x, y, z); m.castShadow = cast; m.receiveShadow = true; p.add(m); return m; }
export const box = (p, w, h, d, mat, x, y, z, r = .12) => add(p, new RoundedBoxGeometry(w, h, d, 4, Math.min(r, w / 2.01, h / 2.01, d / 2.01)), mat, x, y, z);
export const sph = (p, a, mat, x, y, z, s = [1, 1, 1]) => { const m = add(p, new T.SphereGeometry(a, 24, 18), mat, x, y, z); m.scale.set(...s); return m; };
export const cyl = (p, r1, r2, h, mat, x, y, z, n = 24) => add(p, new T.CylinderGeometry(r1, r2, h, n), mat, x, y, z);
function instanced(p, geo, mat, list, cast = false) { const m = new T.InstancedMesh(geo, mat, list.length), o = new T.Object3D(), c = new T.Color();
  list.forEach((d, i) => { o.position.set(d.x, d.y, d.z); o.rotation.set(d.rx || 0, d.ry || 0, d.rz || 0); o.scale.set(d.sx || d.s || 1, d.sy || d.s || 1, d.sz || d.s || 1); o.updateMatrix(); m.setMatrixAt(i, o.matrix); m.setColorAt(i, c.set(d.c)); });
  m.castShadow = cast; m.receiveShadow = true; p.add(m); return m; }

export function skyTexture(rain) { return canvasTex(16, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h);
  (rain ? ['#4e6684', '#8aa0b8', '#c3ccd4'] : ['#3d8fe0', '#8cc8f4', '#e9f4f8']).forEach((c, i) => gr.addColorStop([0, .45, .75][i], c)); g.fillStyle = gr; g.fillRect(0, 0, w, h); }); }

// ---------------- town pieces
export function tree(p, x, z, s, y = 0) { const g = new T.Group(); g.position.set(x, y, z); g.scale.setScalar(s); p.add(g);
  cyl(g, .22, .34, 2.6, 0x7b5238, 0, 1.3, 0, 10);
  const leaves = []; for (let i = 0; i < 90; i++) { const a = rnd() * Math.PI * 2, b = Math.acos(2 * rnd() - 1), r = 1.35 + rnd() * .35;
    leaves.push({ x: r * Math.sin(b) * Math.cos(a), y: 3.6 + r * Math.cos(b) * .85, z: r * Math.sin(b) * Math.sin(a), s: .42 + rnd() * .3, c: pick([0x4f9a3c, 0x63ad45, 0x7cc04e, 0x458c3a]) }); }
  sph(g, 1.4, 0x4f9a3c, 0, 3.6, 0); instanced(g, new T.IcosahedronGeometry(1, 1), new T.MeshStandardMaterial({ roughness: .9, flatShading: false }), leaves, true); }

const plaster = c => canvasTex(256, 256, (g, w, h) => { g.fillStyle = c; g.fillRect(0, 0, w, h); speckle(g, w, h, 900, .1); });
const roofTex = c => canvasTex(256, 256, (g, w, h) => { g.fillStyle = c; g.fillRect(0, 0, w, h); for (let y = 0; y < 8; y++) for (let x = -1; x < 9; x++) { const ox = x * 32 + (y % 2) * 16;
  g.fillStyle = `rgba(0,0,0,${.05 + rnd() * .16})`; g.fillRect(ox + 1, y * 32, 30, 30); g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.ellipse(ox + 16, y * 32 + 30, 15, 6, 0, 0, Math.PI); g.fill(); } }, 2, 2);

export function house(p, x, z, w, h, wall, roof, shutter, ry = 0) { const g = new T.Group(); g.position.set(x, 0, z); g.rotation.y = ry; p.add(g); const d = 5, f = d / 2;
  box(g, w, h, d, new T.MeshStandardMaterial({ map: plaster(wall), roughness: .9 }), 0, h / 2, 0, .1);
  box(g, w + .15, .6, d + .15, 0xb9a894, 0, .3, 0);
  const rh = 2.4, shape = new T.Shape([new T.Vector2(-w / 2 - .45, 0), new T.Vector2(w / 2 + .45, 0), new T.Vector2(0, rh)]);
  const rm = new T.MeshStandardMaterial({ map: roofTex(roof), roughness: .8 }); rm.map.repeat.set(.45, .45);
  add(g, new T.ExtrudeGeometry(shape, { depth: d + .7, bevelEnabled: true, bevelSize: .08, bevelThickness: .08 }), rm, 0, h, -d / 2 - .35);
  box(g, .7, 1.7, .7, 0xb5644a, w * .26, h + 1.5, 0); box(g, .9, .2, .9, 0x8a4a38, w * .26, h + 2.4, 0);
  const glass = M(0x6f9fc4, .12, { metalness: .4 });
  const cols = w > 5 ? [-.3, 0, .3] : [-.25, .25];
  for (let y = 4; y < h - .6; y += 2.2) for (const c of cols) { const wx = c * w;
    box(g, 1.15, 1.45, .2, 0xf6efe2, wx, y, f); box(g, .9, 1.2, .1, glass, wx, y, f + .1, .03); box(g, .06, 1.2, .08, 0xf6efe2, wx, y, f + .18, .02);
    for (const s of [-1, 1]) { box(g, .42, 1.45, .12, shutter, wx + s * .8, y, f + .06); for (let k = -2; k <= 2; k++) box(g, .34, .05, .06, shutter, wx + s * .8, y + k * .24, f + .14, .01); }
    box(g, 1.4, .3, .45, 0x9a5b3e, wx, y - .9, f + .2);
    for (let i = 0; i < 9; i++) sph(g, .13 + rnd() * .08, pick([0x4f9a3c, 0x63ad45, 0xe5483b, 0xff8fb1, 0xffd45c]), wx - .55 + i * .14, y - .68 + rnd() * .12, f + .25); }
  box(g, 1.5, 2.5, .2, 0x7a4a32, -w * .22, 1.25, f); sph(g, .1, M(0xd9b45c, .3, { metalness: .8 }), -w * .22 + .5, 1.3, f + .15);
  box(g, 2, 1.7, .2, 0xf6efe2, w * .2, 1.55, f); box(g, 1.75, 1.45, .1, glass, w * .2, 1.55, f + .1);
  const aw = pick([0xe5483b, 0x2f8f8a, 0xe0a020]); for (let i = 0; i < 7; i++) { const s = box(g, .36, .1, 1.1, i % 2 ? 0xf6efe2 : aw, w * .2 - 1.08 + i * .36, 2.75, f + .5, .04); s.rotation.x = .45; } }

export function bunting(p, x0, x1, y, z) { const n = Math.round((x1 - x0) / .75), flags = [];
  for (let i = 0; i <= n; i++) { const k = i / n, x = x0 + (x1 - x0) * k, yy = y - Math.sin(k * Math.PI) * 1.3; flags.push({ x, y: yy - .3, z, rz: Math.PI, c: [0xe5483b, 0xffd45c, 0x35c2a0, 0x4f86e0, 0xff8fb1][i % 5] }); }
  instanced(p, new T.ConeGeometry(.28, .55, 3).scale(1, 1, .12), new T.MeshStandardMaterial({ roughness: .7 }), flags);
  p.add(new T.Line(new T.BufferGeometry().setFromPoints(flags.map(f => new T.Vector3(f.x, f.y + .3, f.z))), new T.LineBasicMaterial({ color: 0x554433 }))); }

export function lamp(p, x, z) { cyl(p, .12, .18, 5.5, M(0x2f3a44, .4, { metalness: .6 }), x, 2.75, z, 10); box(p, .8, .9, .8, M(0x2f3a44, .4), x, 5.9, z); sph(p, .3, M(0xfff0b0, .4, { emissive: 0xffd45c, emissiveIntensity: .6 }), x, 5.85, z + .3); cyl(p, 0, .7, .5, 0x2f3a44, x, 6.55, z, 4); }

export function mountains(p, z, y = 0) { for (let i = 0; i < 11; i++) { const h = 22 + rnd() * 22, r = 20 + rnd() * 14, x = -130 + i * 26 + rnd() * 10, zz = z - rnd() * 20;
  add(p, new T.ConeGeometry(r, h, 9), M(pick([0x7f96b4, 0x8ba3bd, 0x718aa8]), 1), x, y + h / 2 - 2, zz, false); add(p, new T.ConeGeometry(r * .3, h * .3, 9), M(0xf4f7fb, 1), x, y + h * .85 - 1.9, zz, false); } }
export function clouds(p) { for (const [x, y, z] of [[-45, 34, -100], [18, 42, -110], [60, 30, -95]]) for (let i = 0; i < 9; i++) sph(p, 3 + rnd() * 3, M(0xffffff, 1, { emissive: 0x99aabb, emissiveIntensity: .35 }), x + (i - 4) * 3, y + rnd() * 2.5, z + rnd() * 3, [1, .7, .7]).castShadow = false; }

export function townSet({ streets = true } = {}) { const g = new T.Group();
  const cobble = canvasTex(512, 512, (c, w, h) => { c.fillStyle = '#8f8578'; c.fillRect(0, 0, w, h); for (let y = 0; y < 16; y++) for (let x = -1; x < 16; x++) { const l = 62 + rnd() * 14; c.fillStyle = `hsl(32,16%,${l}%)`; c.beginPath(); c.roundRect(x * 32 + (y % 2) * 16 + 2, y * 32 + 2, 28, 28, 9); c.fill(); } speckle(c, w, h, 1500); }, 9, 5);
  add(g, new T.PlaneGeometry(400, 300).rotateX(-Math.PI / 2), M(0x7fb655, 1), 0, -.06, -100, false);
  if (streets) { add(g, new T.PlaneGeometry(90, 26).rotateX(-Math.PI / 2), new T.MeshStandardMaterial({ map: cobble, roughness: .85 }), 0, 0, 0, false);
    for (let x = -30; x <= 30; x += 1.6) { box(g, 1.5, .25, .6, 0xd8cfc0, x, .12, -8.3, .08); } }
  const walls = ['#f3c98f', '#f0e2b4', '#e9a7a0', '#b9d8c8', '#c4cdee', '#f6d9a2'], roofs = ['#c0563c', '#a8482f', '#5d7896', '#b8603a'], shut = [0x3f7f8c, 0x6f9a4a, 0x8a5a9e, 0xb5483a, 0x3f6fb0];
  let x = -30; for (let i = 0; i < 10; i++) { const w = 4.6 + rnd() * 2, h = 5.4 + rnd() * 3.4; house(g, x + w / 2, -12.5 - rnd() * 1.5, w, h, walls[i % 6], pick(roofs), pick(shut)); x += w + .5; }
  for (let i = 0; i < 9; i++) house(g, -40 + i * 10 + rnd() * 3, -24 - rnd() * 6, 6, 8 + rnd() * 4, pick(walls), pick(roofs), pick(shut), (rnd() - .5) * .5);
  // church tower
  box(g, 4, 17, 4, 0xe4d6bd, 7, 8.5, -30); add(g, new T.ConeGeometry(3.2, 7, 4).rotateY(Math.PI / 4), M(0x5d7896), 7, 20.5, -30); add(g, new T.CircleGeometry(1.2, 32), M(0xfffaf0), 7, 14, -27.9);
  for (const [tx, tz, s] of [[-17, -8, 1.25], [-9.5, -9.5, .9], [11, -8.5, 1.1], [19, -7, 1.35], [-27, -5, 1.3], [28, -10, 1.2]]) tree(g, tx, tz, s);
  if (streets) { bunting(g, -22, -2, 10, -7); bunting(g, -2, 20, 10, -7); lamp(g, -12.5, -6.5); lamp(g, 8, -6.5);
    for (const [bx, bz] of [[-6.5, -7], [14.5, -6]]) { cyl(g, .9, .65, 1.1, 0xb8704a, bx, .55, bz); for (let i = 0; i < 40; i++) sph(g, .2, pick([0x4f9a3c, 0x63ad45, 0xe5483b, 0xffd45c, 0xff8fb1]), bx + (rnd() - .5) * 1.5, 1.2 + rnd() * .5, bz + (rnd() - .5) * 1.2); }
    for (const bx of [-2, 3.2]) { for (const s of [-1, 1]) box(g, .2, .9, .9, 0x2f3a44, bx + s * 1.5, .45, -7.2); for (let k = 0; k < 3; k++) box(g, 3.4, .15, .28, 0xa8704a, bx, .95, -7.55 + k * .34); box(g, 3.4, .28, .12, 0xa8704a, bx, 1.6, -7.75); } }
  mountains(g, -120); clouds(g); return g; }

// ---------------- garden at mosquito scale, with the town far away
export function gardenSet() { const g = new T.Group(); const Y = -8;
  const town = townSet({ streets: false }); town.position.set(0, Y - 4, -55); town.scale.setScalar(1.1); g.add(town);
  add(g, new T.PlaneGeometry(200, 60).rotateX(-Math.PI / 2), M(0x5f9c3f, 1), 0, Y, -5, false);
  const blade = new T.ConeGeometry(.3, 1, 5, 6); blade.translate(0, .5, 0); { const a = blade.attributes.position; for (let i = 0; i < a.count; i++) { const y = a.getY(i); a.setX(i, a.getX(i) + y * y * .9); a.setZ(i, a.getZ(i) * .35); } blade.computeVertexNormals(); }
  const list = []; for (let i = 0; i < 1500; i++) { const front = i < 90, x = (rnd() - .5) * 70, z = front ? 6 + rnd() * 8 : -28 + rnd() * 30;
    const h = front ? 2.5 + rnd() * 3 : 3 + rnd() * rnd() * 9; list.push({ x, y: Y, z, ry: rnd() * 7, rz: (rnd() - .5) * .3, sx: 1 + rnd(), sy: h, sz: 1 + rnd(), c: pick([0x4f9a3c, 0x63ad45, 0x82c24f, 0x3f8437, 0x9ccc58]) }); }
  instanced(g, blade, new T.MeshStandardMaterial({ roughness: .8, side: T.DoubleSide }), list);
  const petal = new T.SphereGeometry(1, 24, 16).scale(1.9, 1, .22); petal.translate(1.8, 0, 0);
  g.userData.flowers = [[-12, 1, -9, 0xff7fa8, 1], [12, 3.5, -12, 0xffc933, 1.15], [21, -2, -6, 0xb993ff, .8], [-22, 4, -16, 0xffffff, 1.1], [3, -4, -17, 0xff8a4c, .9]].map(([x, y, z, col, s]) => { const f = new T.Group(); f.position.set(x, y, z); f.scale.setScalar(s); g.add(f);
    add(f, new T.TubeGeometry(new T.CatmullRomCurve3([new T.Vector3(.8, -13, -1), new T.Vector3(-.4, -6, -.6), new T.Vector3(0, 0, -.3)]), 20, .35, 10), M(0x3f8437));
    for (let k = 0; k < 10; k++) { const pm = add(f, petal, M(col, .6), 0, 0, (k % 2) * .25); pm.rotation.set(0, -.18, k / 10 * Math.PI * 2); }
    sph(f, 1.5, 0xe08a1e, 0, 0, .3, [1, 1, .55]); for (let k = 0; k < 60; k++) { const a = k * 2.4, r = 1.35 * Math.sqrt(k / 60); sph(f, .17, 0xffd45c, Math.cos(a) * r, Math.sin(a) * r, 1.05 - r * r * .25); } return f; });
  for (const [x, z, s] of [[-17, -1, 1.3], [17, -3, 1], [-7, -12, .8]]) { const m = new T.Group(); m.position.set(x, Y, z); m.scale.setScalar(s); g.add(m); cyl(m, .7, 1, 3, 0xf3e6cc, 0, 1.5, 0);
    add(m, new T.SphereGeometry(2.3, 28, 14, 0, 7, 0, Math.PI / 2).scale(1, .8, 1), M(0xe5483b, .45), 0, 2.8, 0); for (let k = 0; k < 9; k++) { const a = k * 2.1, b = .35 + (k % 3) * .32; sph(m, .28, 0xfff6e8, Math.sin(b) * Math.cos(a) * 2.3, 2.8 + Math.cos(b) * 1.84, Math.sin(b) * Math.sin(a) * 2.3, [1, .5, 1]); } }
  for (let i = 0; i < 35; i++) sph(g, .5 + rnd() * 1.3, pick([0xb6ada0, 0x9d958a, 0xcfc6b8]), (rnd() - .5) * 60, Y, -20 + rnd() * 26, [1, .55, 1]);
  // ladybirds, snail, butterflies, dandelions
  for (const [x, y, z, s2] of [[-9, -1.5, -3, 1], [13, -2.5, 1, .8]]) { const b = new T.Group(); b.position.set(x, y, z); b.scale.setScalar(s2); b.rotation.set(.5, .4, 0); g.add(b);
    add(b, new T.SphereGeometry(1.3, 32, 16, 0, 7, 0, Math.PI / 2).scale(1, .8, 1.2), M(0xe5483b, .3)); sph(b, .6, 0x222233, 0, .2, 1.6); box(b, .08, .1, 2.8, 0x222233, 0, 1.04, -.1, .03);
    for (const [a, c] of [[-.6, -.6], [.6, -.2], [-.55, .6], [.55, .8]]) sph(b, .26, 0x222233, a, .85, c, [1, .5, 1]); for (const d of [-1, 1]) { sph(b, .13, 0xffffff, d * .3, .45, 2.1); cyl(b, .05, .05, 1, 0x222233, d * .35, .8, 2, 6).rotation.z = -d * .5; } }
  { const sn = new T.Group(); sn.position.set(8, -5.2, 3); g.add(sn); sph(sn, 1.5, 0xc98a52, 0, 1.4, 0, [1, 1, .6]); for (const [r2, c] of [[1.1, 0xa86a3a], [.65, 0xc98a52], [.3, 0x8a5430]]) add(sn, new T.TorusGeometry(r2, .12, 10, 40), M(c), 0, 1.4, .85);
    sph(sn, .7, 0xe8d29a, 0, .2, 0, [3.2, .7, 1]); sph(sn, .65, 0xe8d29a, 2, .9, 0); for (const d of [-.3, .3]) { cyl(sn, .08, .08, 1.2, 0xe8d29a, 2.2 + d, 1.8, 0, 8); sph(sn, .2, 0x222233, 2.2 + d, 2.45, 0); } }
  for (const [x, y, z, col] of [[-15, 7, -6, 0x4fb0f0], [9, 11, -9, 0xff9d3b], [19, 5, -4, 0xb993ff]]) { const b = new T.Group(); b.position.set(x, y, z); b.rotation.set(.2, .3, .25); g.add(b); cyl(b, .13, .13, 1.6, 0x33253a, 0, 0, 0, 8);
    for (const d of [-1, 1]) { sph(b, 1, M(col, .5), d * 1.05, .45, 0, [1, .85, .1]); sph(b, .7, M(col, .5), d * .8, -.55, 0, [1, .8, .1]); sph(b, .28, 0xffffff, d * 1.3, .6, .12, [1, 1, .2]); } }
  for (const [x, y, z] of [[-5, 1, -13], [17, 8, -15], [-25, -1, -8]]) { cyl(g, .15, .2, y - Y, 0x4f8a37, x, (y + Y) / 2, z, 8); sph(g, .5, 0xd9c9a0, x, y, z); for (let i = 0; i < 90; i++) { const a = rnd() * 7, b2 = Math.acos(2 * rnd() - 1); sph(g, .13, 0xffffff, x + 1.5 * Math.sin(b2) * Math.cos(a), y + 1.5 * Math.cos(b2), z + 1.5 * Math.sin(b2) * Math.sin(a)); } }
  return g; }

// ---------------- bedroom
export function roomSet() { const g = new T.Group();
  const wood = canvasTex(512, 512, (c, w, h) => { for (let i = 0; i < 8; i++) { c.fillStyle = `hsl(28,48%,${48 + rnd() * 12}%)`; c.fillRect(i * 64, 0, 64, h); c.strokeStyle = 'rgba(70,35,10,.22)'; for (let k = 0; k < 7; k++) { const x = i * 64 + 6 + rnd() * 52; c.beginPath(); c.moveTo(x, 0); c.bezierCurveTo(x + 9, 170, x - 9, 340, x, 512); c.stroke(); }
    c.fillStyle = 'rgba(50,25,5,.55)'; c.fillRect(i * 64, 0, 3, h); c.fillRect(i * 64, rnd() * 500, 64, 3); } }, 6, 4);
  add(g, new T.PlaneGeometry(70, 45).rotateX(-Math.PI / 2), new T.MeshStandardMaterial({ map: wood, roughness: .55 }), 0, 0, 8, false);
  const paper = canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#a9c9cf'; c.fillRect(0, 0, w, h); c.fillStyle = '#b8d5da'; c.fillRect(0, 0, 100, h); c.fillStyle = 'rgba(255,255,255,.5)'; for (const [x, y] of [[50, 60], [180, 190]]) { c.beginPath(); c.arc(x, y, 7, 0, 7); c.fill(); } speckle(c, w, h, 500); }, 14, 7);
  const wallM = new T.MeshStandardMaterial({ map: paper, roughness: .95 });
  add(g, new T.PlaneGeometry(70, 32), wallM, 0, 16, -9, false);
  box(g, 70, 3.2, .3, 0xf1e7d6, 0, 1.6, -8.85); box(g, 70, .3, .55, 0xffffff, 0, 3.3, -8.75); for (let x = -34; x <= 34; x += 3) box(g, 2.2, 2.1, .15, 0xe7dac4, x, 1.55, -8.68);
  // window with a view
  const view = canvasTex(512, 384, (c, w, h) => { const s = c.createLinearGradient(0, 0, 0, h); s.addColorStop(0, '#5aa8ee'); s.addColorStop(1, '#e8f5fb'); c.fillStyle = s; c.fillRect(0, 0, w, h);
    c.fillStyle = '#8ba3bd'; c.beginPath(); c.moveTo(0, 260); c.lineTo(130, 120); c.lineTo(250, 250); c.lineTo(370, 100); c.lineTo(512, 260); c.lineTo(512, 384); c.lineTo(0, 384); c.fill();
    for (let i = 0; i < 9; i++) { const x = i * 62; c.fillStyle = ['#f3c98f', '#e9a7a0', '#f0e2b4'][i % 3]; c.fillRect(x, 270, 50, 80); c.fillStyle = '#b8563c'; c.beginPath(); c.moveTo(x - 5, 272); c.lineTo(x + 25, 232); c.lineTo(x + 55, 272); c.fill(); }
    for (let i = 0; i < 30; i++) { c.fillStyle = i % 2 ? '#4f9a3c' : '#63ad45'; c.beginPath(); c.arc(i * 19, 350 + rnd() * 20, 26, 0, 7); c.fill(); } });
  add(g, new T.PlaneGeometry(8, 6), new T.MeshBasicMaterial({ map: view }), 3.5, 9.2, -8.8, false);
  for (const [w, h, x, y] of [[8.8, .45, 3.5, 12.3], [8.8, .45, 3.5, 6.1], [.45, 6.4, -.7, 9.2], [.45, 6.4, 7.7, 9.2], [.2, 6, 3.5, 9.2], [8, .2, 3.5, 9.2]]) box(g, w, h, .45, 0xfffaf2, x, y, -8.65, .1);
  box(g, 9.4, .35, 1.2, 0xfffaf2, 3.5, 5.85, -8.3);
  cyl(g, .12, .12, 12.4, M(0x8a5a3c, .4), 3.5, 13.1, -8.1).rotation.z = Math.PI / 2;
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) cyl(g, .26, .42, 8.2 - (i % 2) * .1, M(0xe8795a, .9), 3.5 + s * (4.3 + i * .36), 8.9, -8.1 + (i % 2) * .22, 12);
  // plant on the sill
  cyl(g, .45, .32, .7, 0xc9704a, 6.2, 6.4, -8); for (let i = 0; i < 14; i++) { const l = sph(g, .42, pick([0x4f9a3c, 0x63ad45]), 6.2 + (rnd() - .5) * .9, 7 + rnd() * .9, -8 + (rnd() - .5) * .4, [.55, 1, .2]); l.rotation.z = (rnd() - .5) * 1.6; }
  // bookshelves
  for (const y of [8.2, 11.4]) { box(g, 7.6, .3, 1.4, 0x8a5a3c, -13, y, -8.2); let x = -16.6; while (x < -10.6) { const w = .28 + rnd() * .3, h = 1.5 + rnd() * 1.1; box(g, w, h, 1, pick([0xe5483b, 0x2f8f8a, 0xe0a020, 0x6b5bb0, 0xf1e7d6, 0x3f6fb0]), x + w / 2, y + .15 + h / 2, -8.2, .05); x += w + .05; } sph(g, .65, y > 9 ? 0x35a58a : 0xffc933, -10, y + .8, -8.2); }
  // star posters and a framed picture
  box(g, 3.6, 4.6, .2, 0x2b3566, -6, 10, -8.8); for (let i = 0; i < 24; i++) sph(g, .05 + rnd() * .06, M(0xffffff, 1, { emissive: 0xffffff, emissiveIntensity: .5 }), -7.5 + rnd() * 3, 8.1 + rnd() * 3.8, -8.65);
  sph(g, .8, 0xf08a4c, -5.6, 10.3, -8.7, [1, 1, .15]); add(g, new T.TorusGeometry(1.2, .08, 8, 40), M(0xffd45c), -5.6, 10.3, -8.55).rotation.set(1.2, -.35, 0);
  box(g, 4, 2.8, .25, 0x8a5a3c, 14, 10.5, -8.8); box(g, 3.5, 2.3, .1, 0xbfe3d0, 14, 10.5, -8.65);
  // bed
  const bed = new T.Group(); bed.position.set(-4.5, 0, -1); g.add(bed);
  const bw = M(0x9a6440, .5);
  box(bed, 9, 1.1, 5, bw, 0, .8, 0, .25); box(bed, 8.6, .75, 4.6, 0xfffaf2, 0, 1.7, 0, .35);
  for (const [x, h] of [[-4.7, 5], [4.7, 3]]) for (const z of [-2.45, 2.45]) { cyl(bed, .26, .3, h, bw, x, h / 2, z, 16); sph(bed, .42, bw, x, h + .2, z); }
  box(bed, .35, 2.4, 4.8, bw, -4.7, 3, 0); box(bed, 1.9, .85, 3.4, M(0xffffff, .9), -3.1, 2.4, 0, .4);
  const quilt = canvasTex(256, 256, (c) => { const cs = ['#2f9c84', '#3fb39a', '#f1e7d6', '#e8a33c']; for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { c.fillStyle = cs[(x + y * 3) % 4]; c.fillRect(x * 64, y * 64, 64, 64); c.strokeStyle = 'rgba(0,0,0,.25)'; c.setLineDash([6, 5]); c.strokeRect(x * 64 + 6, y * 64 + 6, 52, 52); } speckle(c, 256, 256, 700); }, 1.5, 1.2);
  box(bed, 5.6, 1.45, 4.95, new T.MeshStandardMaterial({ map: quilt, roughness: .95 }), 1.5, 2.35, 0, .65);
  // nightstand + lamp
  box(g, 2.8, 2.9, 2.8, 0xa8754c, 3.6, 1.45, -3, .15); for (const y of [.9, 2.1]) { box(g, 2.4, .95, .15, 0xb8855a, 3.6, y, -1.55); sph(g, .13, M(0xd9b45c, .3, { metalness: .8 }), 3.6, y, -1.38); }
  cyl(g, .5, .65, .2, 0x3f6fb0, 4.5, 3, -3.6); cyl(g, .09, .09, 2, 0x3f6fb0, 4.5, 4, -3.6); add(g, new T.CylinderGeometry(.6, 1.05, 1.1, 24, 1, true), M(0xffe0a0, .9, { emissive: 0xffb84d, emissiveIntensity: .5, side: T.DoubleSide }), 4.5, 5.2, -3.6);
  // rug, desk chair, toys
  for (const [r, c, y] of [[6.5, 0xe8795a, .03], [5.3, 0xf1e7d6, .05], [4, 0xe0a020, .07], [2.6, 0xf1e7d6, .09]]) { const m = cyl(g, r, r, .04, M(c, 1), 3.5, y - .03, 4, 64); m.scale.z = .65; m.castShadow = false; }
  box(g, 7, .4, 3.4, 0xc98f5c, 13.5, 4, -6.5); for (const x of [10.4, 16.6]) box(g, .4, 4, 3, 0xb27a4a, x, 2, -6.5);
  box(g, 2.6, 1.7, .25, 0x2c3440, 13.5, 5.3, -7); box(g, 2.3, 1.4, .1, M(0x6fd0e8, .2, { emissive: 0x2f8fb0, emissiveIntensity: .6 }), 13.5, 5.3, -6.85);
  box(g, 2.6, .4, 2.6, 0x3f6fb0, 12, 2.4, -3.6); box(g, 2.6, 3, .4, 0x3f6fb0, 12, 4, -2.5); cyl(g, .18, .18, 2.2, 0x2c3440, 12, 1.2, -3.6);
  cyl(g, .7, .7, 2.4, M(0xf4efe6, .4), -12.5, 1.9, 1); add(g, new T.ConeGeometry(.72, 1.3, 24), M(0xe5483b, .4), -12.5, 3.75, 1); sph(g, .32, 0x6fb8e8, -12.5, 2.3, 1.62, [1, 1, .4]); for (let i = 0; i < 3; i++) { const a = i * 2.1; box(g, .2, 1.1, .7, 0xe5483b, -12.5 + Math.cos(a) * .75, .9, 1 + Math.sin(a) * .75).rotation.y = -a; }
  // floor props beside the shrink spot
  const shoe = new T.Group(); shoe.position.set(6.6, 0, 4.5); shoe.rotation.y = -.5; g.add(shoe); sph(shoe, 1, 0x4f6fb0, 0, .5, 0, [1, .65, 1.9]); box(shoe, 1.9, .28, 3.8, 0xfffaf2, 0, .14, 0, .12); add(shoe, new T.TorusGeometry(.55, .2, 12, 32), M(0x3a558a), 0, 1.05, -.7).rotation.x = 1.55; for (let i = 0; i < 4; i++) box(shoe, .9, .08, .12, 0xfffaf2, 0, 1.12 - i * .06, .1 + i * .35);
  cyl(g, .55, .55, .14, M(0xffc531, .25, { metalness: .85 }), 1.5, .09, 4.6, 40);
  const bk = box(g, 2.6, .5, 1.8, 0xe0567a, -.6, .27, 3.2, .06); bk.rotation.y = .4; box(g, 2.4, .36, 1.7, 0xfffaf2, -.5, .27, 3.24, .02).rotation.y = .4;
  cyl(g, .13, .13, 2.8, M(0xff9d3b, .4), 4.2, .15, 2.4, 6).rotation.set(0, .5, Math.PI / 2);
  for (const [x, z, c] of [[-2.5, 6, 0xe5483b], [-1.4, 6.6, 0x35c2a0], [-2.2, 7.1, 0xffc933]]) box(g, .8, .8, .8, c, x, .4, z, .12).rotation.y = rnd() * 2;
  return g; }
