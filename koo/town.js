// The approved town street (from shot-town.html) as a set the episode can use: townShot() -> { group, update(t) }
import * as T from 'three';
import { GLTFLoader } from '/node_modules/three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from '/node_modules/three/examples/jsm/libs/meshopt_decoder.module.js';
import { createKoo } from './koo.js';
import { M, add, box, sph, cyl, canvasTex, house, bunting, mountains, clouds, rnd } from './world.js';
export async function townShot() {
const sc = new T.Group(); const clamp = x => Math.min(1, Math.max(0, x));
// ground: grass strip, kerb, pale road with a stop line, paved square; houses face the camera
const flatten = (w, d, mat, x, y, z) => add(sc, new T.PlaneGeometry(w, d).rotateX(-Math.PI / 2), mat, x, y, z, false);
flatten(500, 400, M(0x86c043, 1), 0, -.08, -150);
const tiles = (rx, ry) => new T.MeshStandardMaterial({ roughness: .85, map: canvasTex(512, 512, g => { g.fillStyle = '#a89a94'; g.fillRect(0, 0, 512, 512); for (let y = 0; y < 8; y++) for (let x = -1; x < 6; x++) { g.fillStyle = `hsl(${18 + rnd() * 14},22%,${70 + rnd() * 10}%)`; g.fillRect(x * 102 + (y % 2) * 51 + 3, y * 64 + 3, 96, 58); } }, rx, ry) });
flatten(90, 11, M(0xb3adc0, .9), 0, 0, .5);
flatten(.5, 9.5, M(0xfdfbf4, .8), 1.6, .02, .5).rotation.y = -.25;
flatten(90, 14, tiles(14, 2.4), 0, .08, -12);
flatten(90, 8, tiles(14, 1.4), 0, .08, 10);
for (let x = -30; x <= 30; x += 2) { box(sc, 1.9, .42, .55, 0xe9e2d6, x, .16, -5.1, .12); box(sc, 1.9, .42, .55, 0xe9e2d6, x, .16, 6.1, .12); }
// houses
const iron = M(0x39405a, .5);
const fronts = [['#f4c795', '#c4573c', 0x4f9a86], ['#f2a9ad', '#b94f3a', 0x8a5a4a], ['#f7e7b0', '#cf6a3e', 0x4a78b8], ['#cfe0c8', '#a84a3c', 0x3f7f5c], ['#d5cbee', '#c4573c', 0x6f5aa0]];
let hx = -27; for (let i = 0; i < 8; i++) { const [wall, roof, sh] = fronts[i % 5], w = 6.6 + rnd() * 1.4, h = 8.2 + rnd() * 2.4, x = hx + w / 2, z = -18.5 - (i % 2) * 1.2;
  house(sc, x, z, w, h, wall, roof, sh);
  for (let y = 4; y < h - .6; y += 2.2) { const by = y - .95; box(sc, w * .8, .2, .9, 0xe9e2d6, x, by, z + 2.9, .06); box(sc, w * .8, .08, .08, iron, x, by + .85, z + 3.3, .03); for (let px = -w * .4; px <= w * .4; px += .32) box(sc, .06, .8, .06, iron, x + px, by + .45, z + 3.3, .02); }
  hx += w + .25; }
house(sc, -14, -34, 7, 12, '#f7e7b0', '#6d5f8f', 0x4a78b8); house(sc, 4, -36, 8, 13, '#f2a9ad', '#b94f3a', 0x3f7f5c);
cyl(sc, 0, 2.6, 6, 0x56607c, 13, 16, -34, 6); box(sc, 3.4, 13, 3.4, 0xefe2c8, 13, 6.5, -34);
// big smooth round trees on straight trunks
const leaf = [0x77b83c, 0x8ccc48, 0x66a834].map(c => new T.MeshStandardMaterial({ color: c, roughness: .8 }));
const roundTree = (x, z, s) => { cyl(sc, .28 * s, .42 * s, 4.6 * s, 0x8c6242, x, 2.3 * s, z, 12);
  [[0, 6, 0, 1.9, 0], [-1.4, 5.2, .2, 1.3, 2], [1.45, 5.3, .1, 1.35, 1], [.6, 7.2, .3, 1.25, 1], [-.7, 6.9, .5, 1.15, 0], [.1, 5, 1.1, 1.2, 2]].forEach(([a, b, c, r2, m]) => sph(sc, r2 * s, leaf[m], x + a * s, b * s, z + c * s));
  cyl(sc, .85 * s, .85 * s, .12, 0x7a6a5a, x, .15, z, 24); };
[[-13, -9, 1], [-3.5, -11, .92], [13.5, -9.5, 1.08]].forEach(t => roundTree(...t));
// bunting on posts
for (const x of [-20, -8, 6, 20]) cyl(sc, .09, .12, 9, 0x39405a, x, 4.5, -6, 8);
for (const [a, c] of [[-20, -8], [-8, 6], [6, 20]]) bunting(sc, a, c, 9, -6);
// wooden barrier in front of the crowd
for (const [a, c] of [[-16, -3], [5, 18]]) { for (let x = a; x <= c; x += 1.6) box(sc, .24, 1.7, .24, 0xc08a52, x, .9, -6.2, .07); for (const y of [.9, 1.55]) box(sc, c - a + .4, .2, .14, 0xd9a566, (a + c) / 2, y, -6.05, .05); }
mountains(sc, -150); clouds(sc);

// ---------- CC0 models (Kenney): load once, then place copies sized by height
const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder), library = {};
await Promise.all(['car-kit__firetruck', 'car-kit__suv-luxury', 'fantasy-town-kit__stall-red', 'fantasy-town-kit__stall-green', 'fantasy-town-kit__fountain-round-detail', 'fantasy-town-kit__cart-high', 'fantasy-town-kit__lantern', 'city-kit-suburban__planter']
  .map(async n => library[n.split('__')[1]] = (await loader.loadAsync(`/koo/assets/kenney/${n}.glb`)).scene));
function model(name, height, x, z, ry = 0, y = 0) { const m = library[name].clone(true), box3 = new T.Box3().setFromObject(m), k = height / (box3.max.y - box3.min.y), g = new T.Group();
  m.scale.setScalar(k); m.position.y = -box3.min.y * k; m.traverse(o => { if (o.isMesh) o.castShadow = o.receiveShadow = true; }); g.add(m); g.position.set(x, y, z); g.rotation.y = ry; sc.add(g); return g; }
const truck = model('firetruck', 4.6, -9, -.6, 1.2);
model('suv-luxury', 2.9, 14.2, -2.6, -1.9);
model('stall-red', 5.4, -7, -10, .2); model('stall-green', 5.4, 9.5, -10.5, -.25);
model('fountain-round-detail', 1.8, -1.2, -9.5);
model('cart-high', 2.6, -15.5, -9, .8);
for (const x of [-16.5, 16.5]) model('lantern', 6.5, x, -4.6);
for (const x of [-15, -8, 0, 7, 15]) model('planter', .9, x, -14.6);
for (const x of [-11, 10.5]) model('planter', 1, x, 8.2);

// ---------- small details
const sign = (text, bg, x, y, z) => { const t = canvasTex(512, 128, g => { g.fillStyle = bg; g.fillRect(0, 0, 512, 128); g.strokeStyle = '#fff6e8'; g.lineWidth = 10; g.strokeRect(10, 10, 492, 108); g.fillStyle = '#fff6e8'; g.font = 'bold 62px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 256, 68); });
  box(sc, 4.2, 1.1, .25, 0x5a3a2a, x, y, z - .15, .08); add(sc, new T.PlaneGeometry(4, .95), new T.MeshStandardMaterial({ map: t, roughness: .7 }), x, y, z, false); };
sign('BOULANGERIE', '#b9483a', -6.5, 3.5, -15.4); sign('CAFÉ DU COIN', '#2f7f74', 0, 3.5, -15.4); sign('FLEURS', '#7a54a8', 8, 3.5, -15.4);
for (const [x, z, c] of [[4.6, -10.8, 0xd8402a], [13, -10.2, 0xf2a51f]]) { cyl(sc, .09, .09, 3.4, 0x39405a, x, 1.7, z, 8); add(sc, new T.ConeGeometry(2, .9, 10), M(c, .6), x, 3.7, z); cyl(sc, .9, .9, .12, 0xf6efe2, x, 1.25, z);
  for (const d of [-1.3, 1.3]) { box(sc, .8, .14, .8, 0x8c6242, x + d, .85, z + .2); box(sc, .14, 1.1, .8, 0x8c6242, x + d * 1.3, 1.35, z + .2); cyl(sc, .06, .06, .85, 0x39405a, x + d, .42, z + .2, 6); } }
for (let i = 0; i < 260; i++) { const x = -26 + rnd() * 52, z = [-4.45, 5.45][i % 2] + (rnd() - .5) * .25;
  sph(sc, .1 + rnd() * .14, [0x5fa534, 0x6fb53c, 0x4f9530][i % 3], x, .12, z, [1, .8, 1]); if (i % 4 === 0) sph(sc, .09, [0xffffff, 0xffd45c, 0xff8fb1][i % 3], x, .32, z); }
for (const [x, z] of [[-6, 1.8], [11, -.5]]) { cyl(sc, .9, .9, .03, 0x8d89a0, x, .02, z, 32); cyl(sc, .68, .68, .03, 0x9d99b0, x, .03, z, 32); }
cyl(sc, .55, .45, 1.5, 0x3f7f5c, -4.4, .75, -5.6); cyl(sc, .62, .62, .18, 0x2f6448, -4.4, 1.6, -5.6);
const birds = [[-2.5, 4.2], [-1.4, 5], [8.2, 4.4]].map(([x, z]) => { const b = new T.Group(); b.position.set(x, 0, z); sc.add(b); sph(b, .28, 0x8f96ad, 0, .38, 0, [1.35, 1, 1]); sph(b, .16, 0x6f7690, .32, .66, 0); add(b, new T.ConeGeometry(.06, .16, 8), M(0xf2a51f), .52, .64, 0).rotation.z = -Math.PI / 2; for (const d of [-.08, .08]) cyl(b, .025, .025, .22, 0xf2a51f, d, .11, 0, 6); return b; });

// people
const person = (o, x, z, ry, s) => { const p = createKoo({ extras: false, ...o }); p.root.position.set(x, .12, z); p.root.rotation.y = ry; p.root.scale.setScalar(s); sc.add(p.root); return p; };
const looks = [[0x3f9a6a, 0x6b3f2a, null], [0xd8608a, 0x2b1a4a, null], [0x8a5ac8, null, 0xe8c56a], [0xd8402a, 0xe0a040, null], [0x35a0c8, null, 0x6b3f2a], [0xe0a020, 0x3a2620, null]];
const crowd = [-13.5, -11.2, -8.8, -6.2, 7, 9.4, 11.8, 14.6].map((x, i) => { const [h, hair, hat] = looks[i % 6]; return { p: person({ hoodie: h, hoodie2: h, hair, hat, shoes: 0x3a3350 }, x, -7.4 - (i % 2) * .8, -x * .03, .68 + (i % 3) * .05, ''), m: i % 2 ? 'wow' : 'happy' }; });

const update = t => {
  const stop = 1 - (1 - clamp(t / 3)) ** 3; truck.position.set(-27 + 15 * stop, t < 3 ? Math.abs(Math.sin(t * 14)) * .08 : 0, -.9);
  birds.forEach((b, n) => { b.rotation.z = -Math.max(0, Math.sin(t * 5 + n * 2)) * .35; b.position.y = t > 1 ? Math.sin(clamp((t - 1) / .5) * Math.PI) * .7 : 0; });
  crowd.forEach(({ p, m }, n) => { const hop = t > 1; p.root.position.y = .12 + (hop ? Math.abs(Math.sin((t - 1) * 7 + n)) * .3 : 0); p.set({ mood: hop ? m : 'happy', armL: hop && n % 2 ? 2.2 : 0, armR: hop && !(n % 2) ? 2.2 : 0, tilt: Math.sin(t * 2 + n) * .06 }); });
};
return { group: sc, update };
}
