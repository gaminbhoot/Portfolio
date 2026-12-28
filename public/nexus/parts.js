// The electronics and motors, modelled in mm. y is up, the front looks to +z. 1 scene unit = 100 mm.
import * as T from 'three';
import { RoundedBoxGeometry, mergeGeometries, mergeVertices } from 'three';
import { toon } from './ink.js';

export const C = { bone: '#fbf1d8', red: '#c2371f', sea: '#2f7f79', slate: '#4a4440', dark: '#2c2623', steel: '#c9c4b8', silver: '#e9e4d6', gold: '#e2a52b', copper: '#d9762e', blue: '#2c5f9e', plum: '#7a3f78', leaf: '#3c8a5b', white: '#fffaf0', wire: '#1f1a18' };
let ids = 1;
const HALF = Math.PI / 2;

// Gives a geometry the two things the ink needs: a colour and a number. Different numbers get a line between them.
export function tag(g, color, id = ids++, creases = true) {
  const n = g.attributes.position.count, c = new T.Color(color), rgb = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) c.toArray(rgb, i * 3);
  g.setAttribute('color', new T.BufferAttribute(rgb, 3));
  g.setAttribute('aid', new T.BufferAttribute(new Float32Array(n).fill(creases ? id : -id), 1));
  return g;
}

const box = (w, h, d, r = 0.6) => new RoundedBoxGeometry(w, h, d, Math.min(w, h, d) < 2.6 ? 1 : 2, Math.min(r, w / 2.01, h / 2.01, d / 2.01));
const cyl = (r, h, r2 = r, n = r < 2.2 ? 12 : r < 5 ? 20 : 36) => new T.CylinderGeometry(r2, r, h, n);
const lathe = (pts, n = 40) => new T.LatheGeometry(pts.map(([x, y]) => new T.Vector2(x, y)), n);
const wire = (pts, r = 1.1) => new T.TubeGeometry(new T.CatmullRomCurve3(pts.map((p) => new T.Vector3(...p))), 16, r, 6);
function board(w, d, h, { r = 3, hole = 0, inset = 4 } = {}) {
  const s = new T.Shape(), x = w / 2, y = d / 2;
  s.moveTo(-x + r, -y).lineTo(x - r, -y).quadraticCurveTo(x, -y, x, -y + r).lineTo(x, y - r).quadraticCurveTo(x, y, x - r, y).lineTo(-x + r, y).quadraticCurveTo(-x, y, -x, y - r).lineTo(-x, -y + r).quadraticCurveTo(-x, -y, -x + r, -y);
  if (hole) for (const a of [-1, 1]) for (const b of [-1, 1]) s.holes.push(new T.Path().absarc(a * (x - inset), b * (y - inset), hole, 0, 7, true));
  return new T.ExtrudeGeometry(s, { depth: h, bevelEnabled: false, curveSegments: 10 }).rotateX(HALF).translate(0, h, 0);
}

class Kit {
  list = []; group = new T.Group();
  add(g, color, p = [0, 0, 0], r = [0, 0, 0], id) {
    g = g.index ? g.toNonIndexed() : g;
    for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
    this.last = id ?? ids++;
    g.applyMatrix4(new T.Matrix4().compose(new T.Vector3(...p), new T.Quaternion().setFromEuler(new T.Euler(...r)), new T.Vector3(1, 1, 1)));
    this.list.push(tag(g, color, this.last));
    return this;
  }
  row(n, step, make, color, p, axis = 0) { // many small equal pieces that share one line
    const id = ids++;
    for (let i = 0; i < n; i++) { const q = [...p]; q[axis] += (i - (n - 1) / 2) * step; this.add(make(), color, q, [0, 0, 0], id); }
    return this;
  }
  // Print on a surface. `draw` gets a canvas context of w x d, 10 pixels to the mm.
  print(w, d, p, r, draw) {
    const c = document.createElement('canvas'); c.width = w * 10; c.height = d * 10;
    const x = c.getContext('2d'); x.scale(10, 10); x.textAlign = 'center'; x.textBaseline = 'middle';
    draw(x, w, d);
    const map = new T.CanvasTexture(c); map.colorSpace = T.SRGBColorSpace; map.anisotropy = 8;
    const g = tag(new T.PlaneGeometry(w, d), '#fff', this.last);
    g.applyMatrix4(new T.Matrix4().compose(new T.Vector3(...p), new T.Quaternion().setFromEuler(new T.Euler(...r)), new T.Vector3(1, 1, 1))).scale(0.01, 0.01, 0.01);
    this.group.add(new T.Mesh(g, toon({ map, transparent: true, alphaTest: 0.5 })));
    return this;
  }
  done() {
    const mesh = new T.Mesh(mergeVertices(mergeGeometries(this.list).scale(0.01, 0.01, 0.01), 1e-5), toon());
    mesh.castShadow = mesh.receiveShadow = true;
    this.group.add(mesh);
    return this.group;
  }
}
const FLAT = [-HALF, 0, 0];
const chip = (k, w, d, h, x, y, z, pins = 0, color = C.dark) => {
  if (pins) for (const s of [-1, 1]) {
    k.row(pins, (w - 1.5) / pins, () => box(0.6, 0.6, 1.8, 0.1), C.silver, [x, y + 0.4, z + s * (d / 2 + 0.5)]);
    k.row(pins, (d - 1.5) / pins, () => box(1.8, 0.6, 0.6, 0.1), C.silver, [x + s * (w / 2 + 0.5), y + 0.4, z], 2);
  }
  return k.add(box(w, h, d, 0.5), color, [x, y + h / 2, z]);
};
const plug = (k, x, y, z, turn = 0, n = 4) => { // a white connector with its pins
  const w = n * 1.5 + 2;
  k.add(box(w, 4, 5, 0.6), C.white, [x, y + 2, z], [0, turn, 0]);
  k.add(box(w - 2, 2.2, 1.2, 0.2), C.dark, [x + Math.sin(turn) * 2.3, y + 2.1, z + Math.cos(turn) * 2.3], [0, turn, 0]);
};

export function controller() {
  const k = new Kit();
  k.add(board(38, 38, 1.8, { hole: 2, inset: 4 }), C.sea, [0, -7, 0]);
  chip(k, 12, 9, 1.6, 0, -5.2, 0, 0, C.slate);
  for (const a of [-1, 1]) for (const b of [-1, 1]) {
    k.add(cyl(3.1, 9, 3.1, 24), C.red, [a * 15, -2.2, b * 15]);
    k.add(cyl(2.9, 2, 2.9, 24), C.red, [a * 15, 4.6, b * 15]).add(cyl(1.5, 3, 1.5, 6), C.steel, [a * 15, 6, b * 15]);
  }
  k.add(board(38, 38, 1.8, { hole: 1.6, inset: 4 }), C.sea, [0, 1.6, 0]);
  chip(k, 11, 11, 1.9, -1, 3.4, 1, 9);
  k.print(9, 9, [-1, 5.36, 1], FLAT, (x) => { x.fillStyle = '#f2e6c8'; x.beginPath(); x.moveTo(4.5, 1.4); x.lineTo(7.2, 5.2); x.lineTo(5.4, 5.2); x.lineTo(5.4, 7.6); x.lineTo(3.6, 7.6); x.lineTo(3.6, 5.2); x.lineTo(1.8, 5.2); x.fill(); });
  chip(k, 4, 4, 1.4, 9.5, 3.4, -4, 0, C.slate); chip(k, 5, 3.4, 1.3, -11, 3.4, -5, 0); chip(k, 3.4, 5, 1.3, 9.6, 3.4, 4.5, 0);
  k.add(box(9.4, 3.4, 7.6, 1.6), C.silver, [0, 5, 16.4]).add(box(7.4, 1.6, 1, 0.7), C.dark, [0, 5, 20]);
  plug(k, 0, 3.4, -15.6, Math.PI, 6); plug(k, -16, 3.4, 1, -HALF, 5); plug(k, 16, 3.4, 0, HALF, 5);
  k.row(5, 2.2, () => box(1.3, 0.8, 2, 0.2), C.gold, [-1, 3.7, -9.6]).row(4, 2.4, () => box(1.4, 1.2, 0.9, 0.2), C.copper, [-1, 3.9, 10]);
  k.add(cyl(1, 1.4, 1, 14), C.red, [10.4, 4, 9.6]).add(cyl(1, 1.4, 1, 14), C.gold, [-10.4, 4, 9.6]).add(box(3, 1.8, 2, 0.3), C.steel, [-11, 4.2, -9.6]);
  return k.done();
}

export function speedControl() {
  const k = new Kit();
  k.add(board(20, 44, 1.6, { r: 2 }), C.plum, [0, -1, 0]);
  const id = ids++;
  for (let r = 0; r < 3; r++) for (const s of [-1, 1]) {
    k.add(box(6.4, 2, 5.6, 0.4), C.dark, [s * 5, 1.6, 9 - r * 7.4]);
    k.add(box(4.4, 0.5, 1.4, 0.1), C.silver, [s * 5, 2.4, 11 - r * 7.4], [0, 0, 0], id);
  }
  chip(k, 7, 7, 1.6, 0, 0.6, -14, 6);
  k.row(3, 6, () => box(3.6, 0.9, 4, 0.3), C.gold, [0, 0.8, 19]);
  [[-6, C.red], [0, C.gold], [6, C.blue]].forEach(([x, c]) => {
    k.add(wire([[x, 2, 19], [x * 1.1, 3, 26], [x * 1.25, 1, 33], [x * 1.3, 1, 40]], 1.6), c);
    k.add(cyl(2.1, 8, 2.1, 20), C.gold, [x * 1.3, 1, 43], [HALF, 0, 0]);
  });
  k.add(cyl(5, 15, 5, 32), C.blue, [0, 5.4, -27], [0, 0, HALF]).add(cyl(4.3, 0.8, 4.3, 32), C.silver, [7.8, 5.4, -27], [0, 0, HALF]).add(cyl(5.15, 1.2, 5.15, 32), C.dark, [-6, 5.4, -27], [0, 0, HALF]);
  k.add(wire([[-6, 1, -20], [-7, 1, -32], [-5, 2, -42], [-4, 1, -52]], 2), C.red).add(wire([[6, 1, -20], [7, 1, -32], [5, 2, -42], [4, 1, -52]], 2), C.wire);
  return k.done();
}

export function gps() {
  const k = new Kit();
  k.add(lathe([[0, -7], [19, -7], [22, -5], [22, 2], [20.5, 4], [18, 4], [18, 1], [0, 1]], 48), C.slate);
  k.add(cyl(18, 1.2, 18, 48), C.leaf, [0, 1.4, 0]);
  k.add(box(24, 4.4, 24, 0.8), '#ecd3a0', [0, 4.2, 0]).add(box(19, 0.7, 19, 0.3), C.silver, [0, 6.6, 0]).add(cyl(1.3, 1, 1.3, 18), C.gold, [2, 7.2, 1.6]);
  for (const a of [0, 1, 2, 3]) k.add(cyl(1.7, 1.4, 1.7, 6), C.steel, [Math.cos(a * HALF + 0.785) * 0 + [15.2, 0, -15.2, 0][a], 2.4, [0, 15.2, 0, -15.2][a]]);
  k.add(cyl(0.9, 1.4, 0.9, 12), C.blue, [11, 2.4, -11.4]).add(cyl(0.9, 1.4, 0.9, 12), C.red, [-11, 2.4, -11.4]);
  k.add(new T.ConeGeometry(3.4, 6, 3).scale(1, 1, 0.4), C.red, [0, -1.4, 23], [HALF, 0, 0]);
  k.add(box(9, 5, 5, 1), C.dark, [0, -3, -22]);
  [C.red, C.gold, C.leaf, C.wire].forEach((c, i) => k.add(wire([[-3 + i * 2, -3, -23], [-4 + i * 2.4, -4, -32], [-2 + i * 1.6, -2, -42], [-3 + i * 2, -3, -50]], 0.9), c));
  k.add(box(10, 4, 6, 0.6), C.white, [0, -2.6, -52]);
  return k.done();
}

export function lora() {
  const k = new Kit();
  k.add(board(27, 46, 1.6, { r: 2, hole: 1.4, inset: 3 }), C.blue, [0, -1, 0]);
  k.add(box(17, 3.4, 20, 0.8), C.silver, [0, 2.3, 2]);
  k.print(15, 18, [0, 4.06, 2], FLAT, (x, w, d) => {
    x.strokeStyle = x.fillStyle = '#2c2018'; x.lineWidth = 0.5; x.font = '5.4px "Almendra SC"'; x.fillText('LoRa', w / 2, 5);
    for (const r of [2, 3.6, 5.2]) { x.beginPath(); x.arc(w / 2, 15, r, -2.5, -0.64); x.stroke(); }
    x.beginPath(); x.arc(w / 2, 15, 0.7, 0, 7); x.fill();
  });
  for (const s of [-1, 1]) k.row(9, 3.4, () => cyl(1, 2, 1, 12), C.gold, [s * 11.6, 0.6, 0], 2);
  k.row(6, 2.8, () => box(2.5, 5, 2.5, 0.3), C.dark, [0, 3, -19.4]).row(6, 2.8, () => box(0.7, 6, 0.7, 0.1), C.gold, [0, 7.6, -19.4]);
  chip(k, 4, 3, 1.2, -6, 0.6, -11.5); k.row(3, 2.6, () => box(1.4, 1, 0.9, 0.2), C.copper, [4, 1.1, -11.5]);
  k.add(box(8, 5, 6, 0.8), C.gold, [0, 2.6, 21]).add(cyl(3.6, 9, 3.6, 6), C.gold, [0, 3, 28], [HALF, 0, 0]);
  k.add(cyl(4.4, 9, 4.2, 28), C.dark, [0, 3, 36], [HALF, 0, 0]).add(cyl(4.2, 6, 3.4, 28), C.slate, [0, 3, 43.5], [HALF, 0, 0]).add(cyl(3.4, 40, 2.6, 28), C.dark, [0, 3, 66], [HALF, 0, 0]).add(new T.SphereGeometry(2.6, 20, 12), C.red, [0, 3, 86]);
  return k.done();
}

export function videoSender() {
  const k = new Kit();
  k.add(board(34, 34, 1.8, { r: 3 }), C.dark, [0, -5, 0]).add(box(32, 5, 32, 1), C.red, [0, -0.6, 0]);
  k.row(8, 4, () => box(1.5, 7, 31, 0.4), C.red, [0, 5, 0]);
  k.add(lathe([[8.6, 7], [10.4, 7], [10.4, 10.4], [8.6, 10.4], [8.6, 7]], 36), C.dark).add(cyl(8.6, 1, 8.6, 32), C.slate, [0, 8, 0]).add(cyl(3, 3, 3, 24), C.gold, [0, 9.4, 0]);
  const id = ids++;
  for (let i = 0; i < 7; i++) { const a = i * 0.8976; k.add(box(5.4, 0.6, 2.6, 0.2), C.bone, [Math.cos(a) * 5.4, 9.2, Math.sin(a) * 5.4], [0.5, -a, 0], id); }
  plug(k, -8, -3.2, -16, Math.PI, 5); k.add(cyl(1.3, 2, 1.3, 14), C.gold, [10, -2, -16.6], [HALF, 0, 0]).add(box(2.4, 1.4, 1.4, 0.3), C.sea, [5, -2.4, -16.6]);
  k.add(cyl(3.4, 8, 3.4, 6), C.gold, [0, -1, 20], [HALF, 0, 0]).add(cyl(4, 5, 4, 6), C.gold, [0, -1, 25.6], [HALF, 0, 0]);
  k.add(wire([[0, -1, 27], [0, -1, 36], [0, 1, 44], [0, 2, 52]], 1.5), C.wire);
  k.add(lathe([[0, 11], [5, 10], [10, 7], [13, 2], [13.4, -1], [12, -2.4], [0, -2.4]], 44), C.bone, [0, 2, 55], [HALF, 0, 0]).add(cyl(13.7, 1.8, 13.7, 44), C.red, [0, 2, 53.4], [HALF, 0, 0]);
  return k.done();
}

export function camera() {
  const k = new Kit();
  k.add(box(19, 19, 14, 2), C.slate, [0, 0, -4]).add(box(15, 15, 3, 1), C.dark, [0, 0, 4]);
  k.add(cyl(7.2, 6, 7.2, 40), C.dark, [0, 0, 8], [HALF, 0, 0]);
  k.add(lathe([[5.4, 0], [8.4, 0], [8.8, 1], [8.8, 5], [8, 6], [6, 6], [5.4, 3], [5.4, 0]], 44), C.gold, [0, 0, 10], [HALF, 0, 0]);
  k.add(new T.SphereGeometry(6.6, 32, 16, 0, 7, 0, 1).translate(0, -3.4, 0), C.blue, [0, 0, 11.6], [HALF, 0, 0]);
  for (const s of [-1, 1]) k.add(cyl(2, 3, 2, 6), C.steel, [s * 10.4, 0, -4], [0, 0, HALF]);
  k.add(box(9, 4, 3, 0.6), C.white, [0, -4, -12]);
  [C.red, C.wire, C.gold].forEach((c, i) => k.add(wire([[-2 + 2 * i, -4, -13], [-3 + 3 * i, -5, -22], [-2 + 2 * i, -3, -32]], 0.9), c));
  return k.done();
}

export function battery() {
  const k = new Kit();
  const id = ids++;
  for (const x of [-20.5, 0, 20.5]) for (const y of [-10, 10]) {
    k.add(cyl(10.6, 112, 10.6, 36), C.gold, [x, y, 0], [HALF, 0, 0], id);
    for (const s of [-1, 1]) k.add(cyl(9.6, 3, 9.6, 36), C.bone, [x, y, s * 57], [HALF, 0, 0]).add(cyl(4, 2, 4, 24), C.silver, [x, y, s * 59], [HALF, 0, 0]);
  }
  k.add(box(41, 38, 111.6, 0.5), C.gold, [0, 0, 0], [0, 0, 0], id).add(box(62, 20, 111.6, 0.5), C.gold, [0, 0, 0], [0, 0, 0], id);
  k.add(box(40, 1.4, 62, 0.5), C.bone, [0, 20.6, 8]);
  k.print(38, 60, [0, 21.4, 8], FLAT, (x, w, d) => {
    x.strokeStyle = x.fillStyle = '#2c2018'; x.lineWidth = 0.8; x.strokeRect(2, 2, w - 4, d - 4); x.lineWidth = 0.35; x.strokeRect(3.6, 3.6, w - 7.2, d - 7.2);
    x.font = '9px "Almendra SC"'; x.fillText('Battery', w / 2, 50);
    x.fillStyle = '#c2371f'; x.lineWidth = 0.9; x.lineJoin = 'round'; x.beginPath(); for (const [a, b] of [[22, 8], [10, 28], [18, 28], [14, 43], [28, 21], [20, 21], [24, 8]]) x.lineTo(a, b); x.closePath(); x.fill(); x.stroke();
  });
  for (const z of [-38]) k.add(box(68, 46, 12, 4), C.dark, [0, 0, z]).add(box(16, 4, 15, 1), C.steel, [0, 23.4, z]);
  k.add(wire([[-7, 6, -58], [-8, 10, -70], [-4, 12, -80], [-4, 10, -88]], 2.4), C.red).add(wire([[7, 6, -58], [8, 10, -70], [4, 12, -80], [4, 10, -88]], 2.4), C.wire);
  k.add(box(17, 9, 15, 1.6), C.gold, [0, 10, -94]).add(box(14, 6, 6, 0.8), C.copper, [0, 10, -102]);
  return k.done();
}

// Two pieces, so that the bell can lift and show the copper.
export function motor(color = C.red) {
  const s = new Kit(), b = new Kit();
  s.add(cyl(12, 2.4, 11, 40), C.slate, [0, 1.2, 0]);
  const arm = ids++, coil = ids++;
  for (let i = 0; i < 4; i++) { const a = i * HALF + 0.785; s.add(box(8, 2, 5, 1), C.slate, [Math.cos(a) * 11.4, 1, Math.sin(a) * 11.4], [0, -a, 0], arm).add(cyl(1.4, 1.2, 1.4, 6), C.steel, [Math.cos(a) * 13, 2.4, Math.sin(a) * 13]); }
  s.add(cyl(4.6, 13, 4.6, 28), C.steel, [0, 8, 0]);
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6, at = (r, y) => [Math.cos(a) * r, y, Math.sin(a) * r];
    s.add(box(4.6, 6.8, 3.2, 1.4), C.copper, at(7.2, 8), [0, -a, 0], coil + (i % 2) * 0).add(box(1.5, 6, 4.9, 0.4), C.steel, at(10.2, 8), [0, -a, 0]);
  }
  ids++;
  [[-3, C.red], [0, C.gold], [3, C.blue]].forEach(([x, c]) => s.add(wire([[x, 3, -9], [x, 1.6, -15], [x * 1.3, 0, -22]], 1.1), c));
  s.add(cyl(1.5, 24, 1.5, 18), C.silver, [0, 14, 0]);
  b.add(lathe([[12.4, 4], [14, 4], [14, 15], [13, 17], [12.4, 17], [12.4, 4]], 48), color).add(lathe([[14.05, 5], [14.5, 5.3], [14.5, 6.7], [14.05, 7]], 48), C.gold);
  const spoke = ids++;
  b.add(cyl(5, 3, 4.4, 30), color, [0, 17.4, 0], [0, 0, 0], spoke);
  for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; b.add(box(9.4, 1.8, 3.4, 0.6), color, [Math.cos(a) * 8.6, 16.6, Math.sin(a) * 8.6], [0, -a, 0], spoke); }
  for (let i = 0; i < 14; i++) { const a = i * Math.PI / 7; b.add(box(0.9, 7, 4.4, 0.2), C.silver, [Math.cos(a) * 11.9, 9, Math.sin(a) * 11.9], [0, -a, 0]); }
  b.add(cyl(3, 2.4, 3, 6), C.gold, [0, 20, 0]);
  return { stator: s.done(), bell: b.done() };
}

// The mini rover, from its packed parts: one per colour.
export function miniRover(parts) {
  const tint = { shell: C.bone, dark: C.dark, rubber: C.wire, rim: C.steel, seam: C.dark, ice: C.sea, red: C.red };
  const g = new T.Group();
  for (const { name, position, normal, index } of parts) {
    const b = new T.BufferGeometry(); b.setAttribute('position', new T.BufferAttribute(position, 3)); b.setAttribute('normal', new T.BufferAttribute(normal, 3)); b.setIndex(new T.BufferAttribute(index, 1));
    const m = new T.Mesh(tag(b, tint[name], undefined, false), toon()); m.castShadow = m.receiveShadow = true; g.add(m);
  }
  return g;
}

// The main rover. Its final shape is still open, so this is a sketch: six wheels, a deck, the laptop, and the mini rover on its back.
export function mainRover(small) {
  const k = new Kit();
  for (const z of [-520, 0, 520]) for (const s of [-1, 1]) {
    k.add(cyl(170, 130, 170, 40), C.dark, [s * 470, 170, z], [0, 0, HALF]).add(cyl(96, 140, 96, 28), C.steel, [s * 470, 170, z], [0, 0, HALF]).add(cyl(34, 152, 34, 6), C.gold, [s * 470, 170, z], [0, 0, HALF]);
    const knobs = ids++; for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; k.add(box(136, 26, 34, 6), C.wire, [s * 470, 170 + Math.cos(a) * 172, z + Math.sin(a) * 172], [a, 0, 0], knobs); }
  }
  k.add(box(700, 210, 1480, 50), C.bone, [0, 265, 0]).add(box(860, 50, 1560, 24), C.sea, [0, 390, 0]);
  for (const s of [-1, 1]) k.add(box(26, 60, 1360, 10), C.red, [s * 408, 436, -30]).add(cyl(46, 26, 46, 28), C.gold, [s * 230, 285, 748], [HALF, 0, 0]).add(cyl(34, 30, 34, 28), C.white, [s * 230, 285, 750], [HALF, 0, 0]);
  k.add(box(250, 60, 20, 8), C.dark, [0, 285, 744]).add(cyl(12, 330, 9), C.steel, [-330, 580, -640]).add(new T.SphereGeometry(26, 20, 12), C.red, [-330, 752, -640]);
  k.add(box(460, 26, 320, 10), C.steel, [0, 428, 360]); k.row(9, 42, () => box(32, 8, 150, 4), C.dark, [0, 444, 330]);
  k.add(box(460, 300, 20, 10), C.dark, [0, 570, 556], [0.28, 0, 0]).add(box(416, 252, 8, 4), '#9fc9bd', [0, 571, 543], [0.28, 0, 0]);
  const g = k.done(), rider = small.clone(); rider.position.set(0, 4.15, -3.4); rider.scale.setScalar(2.1); g.add(rider);
  return g;
}

// A cloud of a few balls. One number for all of them, so only the outline and the folds get ink.
export function cloud(seed) {
  const k = new Kit(), id = ids++;
  for (let i = 0; i < 9; i++) {
    const u = i / 8 * 2 - 1, a = Math.abs(Math.sin(seed * 9.1 + i * 4.7)), r = 62 + 62 * (1 - u * u) + 26 * a;
    k.add(new T.SphereGeometry(r, 24, 16), C.white, [u * 270, r * 0.55 + (i % 2) * 34 * (1 - u * u), Math.sin(seed + i * 2.2) * 50], [0, 0, 0], id);
  }
  return k.done();
}
