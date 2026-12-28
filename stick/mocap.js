// Real human motion (CMU motion capture) sampled as joint positions in metres.
import * as T from 'three';
import { GLTFLoader } from '/node_modules/three/examples/jsm/loaders/GLTFLoader.js';
const N = ['root', 'lowerback', 'thorax', 'lowerneck', 'head', 'head_end', 'lhumerus', 'lradius', 'lwrist', 'lfingers', 'rhumerus', 'rradius', 'rwrist', 'rfingers', 'lfemur', 'ltibia', 'lfoot', 'ltoes', 'rfemur', 'rtibia', 'rfoot', 'rtoes'];
export async function clip(name) {
  const g = await new GLTFLoader().loadAsync(`/stick/mocap/${name}.glb`), mix = new T.AnimationMixer(g.scene), a = g.animations[0]; mix.clipAction(a).play();
  const dur = a.duration, fps = 60, n = Math.floor(dur * fps), frames = [], v = new T.Vector3(), node = Object.fromEntries(N.map(k => [k, g.scene.getObjectByName(k)]));
  for (let i = 0; i < n; i++) { mix.setTime(i / fps); g.scene.updateMatrixWorld(true); const J = {}; for (const k of N) { node[k].getWorldPosition(v); J[k] = [v.x, v.y, v.z]; } frames.push(J); }
  // floor at zero, height 1.75 m
  const floor = Math.min(...frames.map(J => Math.min(J.ltoes[1], J.rtoes[1], J.lfoot[1], J.rfoot[1]))), f0 = frames[0], len = (a, b) => Math.hypot(...[0, 1, 2].map(i => f0[a][i] - f0[b][i]));
  const tall = len('head_end', 'lowerneck') + len('lowerneck', 'thorax') + len('thorax', 'lowerback') + len('lowerback', 'root') + len('lfemur', 'ltibia') + len('ltibia', 'lfoot'), k = 1.68 / tall;
  for (const J of frames) for (const key of N) J[key] = [J[key][0] * k, (J[key][1] - floor) * k + .03, J[key][2] * k];
  const at = t => { const x = Math.min(n - 1.001, Math.max(0, t * fps)), i = Math.floor(x), u = x - i, o = {}; for (const key of N) o[key] = frames[i][key].map((p, j) => p + (frames[i + 1][key][j] - p) * u); return o; };
  return { at, dur, frames };
}
