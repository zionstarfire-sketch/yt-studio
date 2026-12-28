// Speed: merge everything that never moves into one mesh per material, so thousands of draw calls become a few.
// The picture is the same. Moving things are found by playing the video's timeline and watching positions.
import * as T from 'three';
import { mergeGeometries } from '/node_modules/three/examples/jsm/utils/BufferGeometryUtils.js';
export function bake(groups, play, end) {
  const meshes = groups.flatMap(g => { const l = []; g.traverse(o => { if (o.isMesh && !o.isInstancedMesh && !o.isSkinnedMesh && !o.children.length && !Array.isArray(o.material) && !o.material.transparent && !o.material.isShaderMaterial) l.push([o, g]); }); return l; });
  const state = o => { let v = true; for (let p = o; p.parent; p = p.parent) if (!groups.includes(p)) v &&= p.visible; return v + o.matrixWorld.elements.map(x => x.toFixed(4)).join(); };
  let first; const moving = new Set();
  for (let t = 0; t < end; t += .1) { play(t); groups.forEach(g => g.updateMatrixWorld(true)); const now = meshes.map(([o]) => state(o)); if (!first) first = now; else now.forEach((s, i) => s !== first[i] && moving.add(i)); }
  play(0); groups.forEach(g => g.updateMatrixWorld(true));
  const bins = new Map();
  meshes.forEach(([o, g], i) => { if (moving.has(i) || !first[i].startsWith('true') || o.matrixWorld.determinant() < 0) return; const m = o.material;
    const key = [g.id, m.type, m.color?.getHex(), m.map?.uuid, m.roughness, m.metalness, m.side, m.emissive?.getHex(), m.vertexColors, m.flatShading, m.opacity, o.castShadow, o.receiveShadow, !!o.geometry.attributes.color, o.renderOrder].join('|');
    (bins.get(key) || bins.set(key, []).get(key)).push([o, g]); });
  for (const list of bins.values()) { if (list.length < 2) continue;
    const [o0, g] = list[0], inv = g.matrixWorld.clone().invert(), keep = ['position', 'normal', 'uv', ...(o0.material.vertexColors ? ['color'] : [])];
    const geos = list.map(([o]) => { let q = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone(); for (const n of Object.keys(q.attributes)) if (!keep.includes(n)) q.deleteAttribute(n);
      for (const n of keep) { const a = q.attributes[n], size = a ? a.itemSize : (n === 'uv' ? 2 : 3), arr = new Float32Array(q.attributes.position.count * size); if (a) for (let i = 0; i < a.count; i++) for (let k = 0; k < size; k++) arr[i * size + k] = a.getComponent(i, k); q.setAttribute(n, new T.BufferAttribute(arr, size)); }
      q.morphAttributes = {}; q.clearGroups(); return q.applyMatrix4(inv.clone().multiply(o.matrixWorld)); });
    const merged = new T.Mesh(mergeGeometries(geos), o0.material); merged.castShadow = o0.castShadow; merged.receiveShadow = o0.receiveShadow; merged.renderOrder = o0.renderOrder; g.add(merged); list.forEach(([o]) => o.removeFromParent()); }
}
