// The chart under the aircraft: one long sheet, tinted and inked on canvases, with landmarks that stand up from it.
// World units, x to the right, z towards the reader.
import * as T from 'three';
import { landmarks } from './popups.js';

const SHEET = { w: 60, z0: -34, z1: 162 };
const INK = '#3d2413', RED = '#9c2a17', TAU = Math.PI * 2;
let s = 7; const rnd = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
const ran = (a, b) => a + (b - a) * rnd();

// The way of the aircraft over the chart.
export const wayX = (z) => 5.5 * Math.sin(z * 0.062) + 2 * Math.sin(z * 0.151 + 1);

const hash = (x, y) => { const v = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return v - Math.floor(v); };
const soft = (x, y) => { const i = Math.floor(x), j = Math.floor(y), f = x - i, g = y - j, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g); return (hash(i, j) * (1 - u) + hash(i + 1, j) * u) * (1 - v) + (hash(i, j + 1) * (1 - u) + hash(i + 1, j + 1) * u) * v; };
const land = (x, z) => soft(x * 0.075, z * 0.075) * 0.62 + soft(x * 0.17 + 9, z * 0.17) * 0.26 + soft(x * 0.45, z * 0.45 + 5) * 0.12;
const coastX = (z) => 16.5 + 3.6 * Math.sin(z * 0.055 + 0.6) + 1.7 * Math.sin(z * 0.16) + 0.9 * (soft(z * 0.45, 3) - 0.5) + 0.7 * (soft(z * 1.3, 8) - 0.5); // sea to the right of this
const riverX = (z) => -13 + 5 * Math.sin(z * 0.05 + 2) + 2 * Math.sin(z * 0.17);
const FORD = 71, crossZ = (x) => FORD + 1.8 * Math.sin(x * 0.28) + 0.7 * Math.sin(x * 0.7); // one arm of the river crosses to the sea
const hills = (x) => Math.max(0, Math.min(1, (-x - 15) / 8)); // the land climbs to the left
const wood = (x, z) => soft(x * 0.13 + 50, z * 0.13);

const NAMES = [['Sea of Crosswinds', 22.2, 34, 1.5, 1.35], ['Propwash Bay', 21.6, 92, 1.15, 1.3], ['Thermal Downs', -7.5, 32, 1, 0.1], ['Lost Signal Wood', 9.5, 52, 0.95, -0.12], ['Sonar Hollow', -6, 63.5, 0.9, 0.08], ['Rover Reach', -5.5, 88, 0.95, -0.08], ['Cape Aileron', 11.8, 105, 0.9, 0.12], ['The High Lift Range', -21.5, 58, 1.2, 1.45], ['Waypoint End', 9.5, 128, 0.95, 0.06], ['Tailwind Vale', -6, 129, 1, -0.06]];

// The washes: a small picture of colour alone, which turns soft and wet-edged when it is drawn large.
function washes() {
  const q = 8, w = SHEET.w * q, h = (SHEET.z1 - SHEET.z0) * q, c = document.createElement('canvas'); c.width = w; c.height = h;
  const x = c.getContext('2d'), image = x.createImageData(w, h), p = image.data, mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t), lim = (v) => Math.max(0, Math.min(1, v));
  const PAPER = [233, 211, 163], GRASS = [186, 187, 122], LEAF = [140, 158, 98], ROCK = [196, 150, 100], SEA = [128, 172, 163], DEEP = [94, 146, 146];
  for (let j = 0, k = 0; j < h; j++) for (let i = 0; i < w; i++, k += 4) {
    const X = i / q - SHEET.w / 2, Z = j / q + SHEET.z0, off = X - coastX(Z) + 0.5 * (soft(X * 1.4, Z * 1.4) - 0.5), blot = soft(X * 0.3 + 30, Z * 0.3) * 0.6 + soft(X * 1.1, Z * 1.1 + 40) * 0.4, grain = 0.93 + 0.14 * hash(i, j);
    let col;
    if (off > 0) col = mix(mix(DEEP, SEA, lim(off / 1.6)), PAPER, 0.12 + 0.34 * blot + 0.12 * lim(off / 9 - 0.6)); // darkest where the brush stopped at the shore
    else {
      const e = land(X, Z), lean = land(X + 0.5, Z + 0.3) - land(X - 0.5, Z - 0.3), up = hills(X) * 0.75 + lim((e - 0.56) * 4) * 0.6;
      col = mix(PAPER, GRASS, lim(0.72 - up) * (0.3 + 0.62 * blot)); col = mix(col, LEAF, lim((wood(X, Z) - 0.56) * 7) * (1 - lim(up)) * 0.62); col = mix(col, ROCK, lim(up) * (0.25 + 0.5 * blot));
      const d = lean * 3.4; col = col.map((v) => v * (1 + Math.max(-0.17, Math.min(0.1, d))));
      if (off > -0.7) col = mix(col, ROCK, 0.42 * (1 + off / 0.7));
    }
    for (let n = 0; n < 3; n++) p[k + n] = col[n] * grain; p[k + 3] = 255;
  }
  x.putImageData(image, 0, 0);
  return c;
}

function contours() {
  const lines = [], q = 0.42;
  for (let L = 0.3, n = 0; L < 0.8; L += 0.075, n++) {
    const path = new Path2D();
    for (let z = SHEET.z0 + 2; z < SHEET.z1 - 2; z += q) for (let x = -26; x < Math.min(26, coastX(z) - 0.8); x += q) {
      const a = land(x, z) - L, b = land(x + q, z) - L, c = land(x + q, z + q) - L, d = land(x, z + q) - L, p = [];
      if (a > 0 !== b > 0) p.push([x + q * a / (a - b), z]);
      if (b > 0 !== c > 0) p.push([x + q, z + q * b / (b - c)]);
      if (c > 0 !== d > 0) p.push([x + q * d / (d - c), z + q]);
      if (d > 0 !== a > 0) p.push([x, z + q * a / (a - d)]);
      for (let i = 0; i + 1 < p.length; i += 2) { path.moveTo(...p[i]); path.lineTo(...p[i + 1]); }
    }
    lines.push([path, n % 3 === 0]);
  }
  return lines;
}

// What stands where. Kinds are pictures in popups.js.
function plan(stops) {
  const things = [], free = (x, z, r, sea) => Math.abs(x) + r < 26 && z > SHEET.z0 + 4 && z < SHEET.z1 - 4 && (sea ? x - r > coastX(z) + 0.6 : x + r < coastX(z) - 0.4 && Math.abs(x - wayX(z)) > 2.6 + r && Math.abs(x - riverX(z)) > 1 + r * 0.7 && !(x > riverX(z) && Math.abs(z - crossZ(x)) < 1 + r * 0.6))
    && things.every((t) => Math.hypot(t.x - x, (t.z - z) * 1.5) > (t.r + r) * 0.86) && stops.every((t) => Math.abs(t.x - x) > 5 + r || Math.abs(t.z - 1.4 - z) > 3 + r * 0.5) && NAMES.every(([, nx, nz, , turn]) => Math.abs(turn) > 1 ? Math.abs(nx - x) > 1 + r * 0.5 || Math.abs(nz - z) > 8 : Math.abs(nx - x) > 4 + r || Math.abs(nz - 0.3 - z) > 1 + r * 0.4);
  const add = (kinds, r, n, size, where = () => true, sea = false) => { for (let i = 0, k = 0; k < n && i < 6000; i++) { const x = ran(-26, 26), z = ran(SHEET.z0, SHEET.z1); if (where(x, z) && free(x, z, r, sea)) { things.push({ kind: kinds[Math.floor(rnd() * kinds.length)], x, z, r, size: size * ran(0.86, 1.18) }); k++; } } };
  for (const [i, kinds] of [['lighthouse', 'house'], ['castle'], ['mill', 'church'], ['mill']].entries()) kinds.forEach((kind, k) => { const t = stops[i], side = (i + k) % 2 ? -1 : 1, x = kind === 'lighthouse' ? coastX(t.z - 4) - 1.4 : t.x + side * 7.6; things.push({ kind, x, z: t.z - 4, r: 2.6, size: kind === 'castle' ? 7 : 5.6 }); });
  add(['castle'], 2.6, 3, 6); add(['peakA', 'peakB', 'peakC'], 2.4, 44, 7.2, (x) => x < -16); add(['peakA', 'peakC', 'hill'], 2.2, 13, 5.2, (x, z) => land(x, z) > 0.53);
  add(['church', 'village'], 2, 11, 4.8); add(['mill'], 1.8, 5, 4.8); add(['pines', 'wood', 'grove'], 1.75, 70, 4.6, (x, z) => wood(x, z) > 0.5); add(['stones'], 1.4, 5, 3.6); add(['house'], 1.1, 18, 3.2); add(['pines', 'grove'], 1.5, 26, 3.8);
  add(['ship'], 1.9, 9, 5, undefined, true); add(['serpent'], 2, 3, 5.4, undefined, true); add(['wave'], 0.7, 60, 1.9, undefined, true);
  for (let i = 0; i < 9; i++) things.push({ kind: 'birds', x: ran(-16, 16), z: SHEET.z0 + 14 + i * 20, r: 0, size: 3, lift: ran(3, 5.5) });
  return things;
}

const thick = (c, points, w, seed = 0) => { for (let i = 1; i < points.length; i++) { c.lineWidth = w * (0.55 + 0.9 * soft(i * 0.21 + seed, seed)); c.beginPath(); c.moveTo(...points[i - 1]); c.lineTo(...points[i]); c.stroke(); } }; // a pen that presses more and less
const along = (a, b, d, f) => { const p = []; for (let v = a; v <= b; v += d) p.push(f(v)); return p; };

function rose(c) {
  c.lineWidth = 0.07; c.fillStyle = 'rgba(240,222,176,.72)'; c.beginPath(); c.arc(0, 0, 5.6, 0, TAU); c.fill();
  for (const r of [5.6, 5.3, 3.9]) { c.beginPath(); c.arc(0, 0, r, 0, TAU); c.stroke(); }
  c.beginPath(); for (let i = 0; i < 72; i++) { const a = i / 72 * TAU, r = i % 6 ? 5.1 : 4.7; c.moveTo(Math.cos(a) * 5.3, Math.sin(a) * 5.3); c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.stroke();
  for (const [n, long, off, tint] of [[8, 3.2, TAU / 16, '#b98a3c'], [4, 4.2, TAU / 8, '#3f7d78'], [4, 6.6, 0, RED]]) for (let i = 0; i < n; i++) {
    c.save(); c.rotate(i / n * TAU + off);
    for (const e of [-1, 1]) { c.beginPath(); c.moveTo(0, -long); c.lineTo(e * long * 0.13, -long * 0.17); c.lineTo(0, 0); c.closePath(); c.fillStyle = e > 0 ? tint : '#f1e0b4'; c.fill(); c.stroke(); }
    c.restore();
  }
  c.fillStyle = INK; c.font = '1.5px "Almendra SC"'; c.fillText('N', 0, -7.4);
}

function draw(c, stops, lines, wash) {
  c.lineCap = c.lineJoin = 'round'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
  s = 99;
  c.drawImage(wash, -SHEET.w / 2, SHEET.z0, SHEET.w, SHEET.z1 - SHEET.z0);
  c.strokeStyle = INK;
  for (const [p, main] of lines) { c.globalAlpha = main ? 0.4 : 0.22; c.lineWidth = main ? 0.07 : 0.045; c.stroke(p); }
  // squares of the survey
  c.globalAlpha = 0.2; c.strokeStyle = RED; c.lineWidth = 0.05; c.beginPath(); for (let z = SHEET.z0 + 5; z < SHEET.z1; z += 12) { c.moveTo(-26, z); c.lineTo(26, z); } for (let x = -24; x < 26; x += 12) { c.moveTo(x, SHEET.z0 + 2); c.lineTo(x, SHEET.z1 - 2); } c.stroke();
  c.globalAlpha = 1; c.strokeStyle = INK;
  // the shore, and the thinner and thinner lines engravers cut beside it
  const shore = along(SHEET.z0 + 1, SHEET.z1 - 1, 0.16, (z) => [coastX(z), z]); thick(c, shore, 0.2, 4);
  for (const [o, w, a] of [[0.34, 0.075, 0.75], [0.75, 0.06, 0.55], [1.28, 0.05, 0.4], [1.95, 0.045, 0.28], [2.8, 0.04, 0.18]]) { c.globalAlpha = a; c.lineWidth = w; c.beginPath(); for (let z = SHEET.z0 + 1; z < SHEET.z1 - 1; z += 0.3) { const x = coastX(z) + o + o * 0.3 * (soft(z * 0.5, o * 9) - 0.5); soft(z * 1.1, o * 5) > 0.2 ? c.lineTo(x, z) : c.moveTo(x, z); } c.stroke(); }
  c.globalAlpha = 1;
  // the river, its arm to the sea, and little brooks from the hills
  const water = (points, wide) => { for (const [w, col, a] of [[wide + 0.24, INK, 1], [wide, '#8db5a9', 1], [wide * 0.5, '#a9c8b8', 0.8]]) { c.globalAlpha = a; c.strokeStyle = col; c.lineWidth = w; c.beginPath(); points.forEach((p) => c.lineTo(...p)); c.stroke(); } c.globalAlpha = 1; c.strokeStyle = INK; };
  for (let i = 0; i < 11; i++) { const z = SHEET.z0 + 10 + i * 17, end = riverX(z); thick(c, along(0, 1, 0.04, (u) => [-26 + (end + 26) * u, z - 5 * (1 - u) + 0.9 * Math.sin(u * 13 + i)]), 0.16, i); }
  const arm = along(0, 1, 0.02, (u) => { const x = riverX(FORD) + (coastX(FORD) + 0.6 - riverX(FORD)) * u; return [x, crossZ(x)]; });
  water(arm, 1); water(along(SHEET.z0 + 2, SHEET.z1 - 2, 0.4, (z) => [riverX(z), z]), 1.25);
  c.strokeStyle = 'rgba(38,72,72,.6)'; c.lineWidth = 0.05; c.beginPath(); for (let z = SHEET.z0 + 4; z < SHEET.z1 - 4; z += 0.9) { const x = riverX(z) + 0.3 * Math.sin(z * 3); c.moveTo(x, z); c.quadraticCurveTo(x + 0.12, z + 0.3, x - 0.04, z + 0.6); } c.stroke();
  c.strokeStyle = INK;
  // fields by the way, ploughed in different directions
  for (let i = 0, k = 0; i < 900 && k < 46; i++) {
    const x = ran(-11, 12), z = ran(SHEET.z0 + 4, SHEET.z1 - 5), w = ran(1.1, 2), h = ran(0.8, 1.4); if (x + w > coastX(z) - 1.2 || Math.abs(x - wayX(z)) < 2 + w || Math.abs(z - FORD) < 5 || Math.abs(x - riverX(z)) < 2.6 || wood(x, z) > 0.53) continue; k++;
    c.save(); c.translate(x, z); c.rotate(ran(-0.4, 0.4)); c.beginPath(); c.moveTo(-w, -h); c.lineTo(w * ran(0.8, 1.1), -h * ran(0.8, 1.1)); c.lineTo(w, h); c.lineTo(-w * ran(0.8, 1.1), h * 0.9); c.closePath(); c.fillStyle = ['rgba(214,170,84,.42)', 'rgba(150,164,92,.4)', 'rgba(190,130,78,.34)'][k % 3]; c.fill(); c.lineWidth = 0.05; c.globalAlpha = 0.7; c.stroke(); c.clip(); c.rotate(ran(0, 3)); c.globalAlpha = 0.34; c.lineWidth = 0.04; c.beginPath(); for (let l = -3; l < 3; l += 0.26) { c.moveTo(-3, l); c.lineTo(3, l + ran(-0.05, 0.05)); } c.stroke(); c.restore();
  }
  // the old road, and its bridge
  for (const [w, col] of [[0.5, 'rgba(74,42,20,.5)'], [0.34, '#ead3a0']]) { c.lineWidth = w; c.strokeStyle = col; c.beginPath(); for (let z = SHEET.z0 + 2; z < SHEET.z1 - 2; z += 0.5) c.lineTo(wayX(z + 5) * 0.55 - 3.4 + 0.6 * Math.sin(z * 0.4), z); c.stroke(); }
  c.strokeStyle = INK; { const z = crossZ(-3), x = wayX(z + 5) * 0.55 - 3.4 + 0.6 * Math.sin(z * 0.4); c.save(); c.translate(x, z); c.fillStyle = '#d8bd86'; c.lineWidth = 0.09; c.beginPath(); c.rect(-0.55, -1.1, 1.1, 2.2); c.fill(); c.stroke(); c.lineWidth = 0.05; c.beginPath(); for (let l = -0.9; l < 1; l += 0.3) { c.moveTo(-0.55, l); c.lineTo(0.55, l); } c.stroke(); c.restore(); }
  // grass, and hatching that makes the high ground rise
  c.globalAlpha = 0.6; c.lineWidth = 0.05; c.beginPath(); for (let i = 0; i < 520; i++) { const x = ran(-26, 18), z = ran(SHEET.z0 + 3, SHEET.z1 - 3); if (x > coastX(z) - 1 || Math.abs(x - riverX(z)) < 1.4) continue; for (let n = -1; n < 2; n++) { c.moveTo(x + n * 0.12, z); c.lineTo(x + n * 0.2, z - 0.34 + Math.abs(n) * 0.08); } } c.stroke();
  c.globalAlpha = 0.34; c.beginPath(); for (let i = 0; i < 5200; i++) { const x = ran(-26, 16), z = ran(SHEET.z0 + 3, SHEET.z1 - 3), dx = land(x + 0.4, z) - land(x - 0.4, z), dz = land(x, z + 0.4) - land(x, z - 0.4), g = Math.hypot(dx, dz); if (g < 0.05 || dx + dz > 0.01 || x > coastX(z) - 1) continue; const l = Math.min(0.8, g * 6); c.moveTo(x, z); c.lineTo(x - dx / g * l, z - dz / g * l); } c.stroke(); c.globalAlpha = 1;
  // small names
  for (const [name, x, z, size, turn] of NAMES) { c.save(); c.translate(x, z); c.rotate(turn); c.font = `italic ${size}px Fell`; c.letterSpacing = `${size * 0.12}px`; c.lineWidth = 0.34; c.strokeStyle = x > 18 ? 'rgba(164,194,180,.7)' : 'rgba(232,212,164,.75)'; c.strokeText(name, 0, 0); c.fillStyle = INK; c.fillText(name, 0, 0); c.restore(); }
  c.letterSpacing = '0px';
  for (const t of stops) {
    c.save(); c.translate(t.x, t.z); c.strokeStyle = RED; c.lineWidth = 0.16; c.setLineDash([0.5, 0.36]); c.beginPath(); c.ellipse(0, 0, 3.4, 1.9, 0, 0, TAU); c.stroke(); c.setLineDash([]);
    c.font = '1.6px "Almendra SC"'; c.lineWidth = 0.5; c.strokeStyle = '#ead4a2'; c.strokeText(t.name, 0, -3); c.fillStyle = INK; c.fillText(t.name, 0, -3); c.restore();
  }
  for (const [x, z, k] of [[21.8, 9, 0.62], [21.5, 121, 0.62]]) { c.save(); c.translate(x, z); c.scale(k, k); c.strokeStyle = INK; rose(c); c.restore(); }
  // the frame, with a scale along it
  const W = 27, a = SHEET.z0 + 1, b = SHEET.z1 - 1; c.strokeStyle = INK;
  c.fillStyle = '#e7cf9c'; for (const x of [-W, W - 1.1]) c.fillRect(x, a, 1.1, b - a); c.fillStyle = 'rgba(231,207,156,1)'; c.fillRect(-W - 4, a - 2, 4, b - a + 4); c.fillRect(W, a - 2, 4, b - a + 4);
  c.lineWidth = 0.2; c.strokeRect(-W, a, 2 * W, b - a); c.lineWidth = 0.07; c.strokeRect(-W + 0.4, a + 0.4, 2 * W - 0.8, b - a - 0.8); c.strokeRect(-W + 1.1, a + 1.1, 2 * W - 2.2, b - a - 2.2);
  c.fillStyle = INK; for (let z = a + 1.1, i = 0; z < b - 2; z += 2, i++) if (i % 2) for (const x of [-W + 0.4, W - 1.1]) c.fillRect(x, z, 0.7, 2);
  // ink lost where the sheet was folded
  for (let z = -28; z < SHEET.z1; z += 14) for (let i = 0; i < 90; i++) { const x = ran(-27, 27), r = ran(0.03, 0.17) * (rnd() > 0.9 ? 2 : 1), y = z + ran(-0.15, 0.15); c.fillStyle = `rgba(240,222,178,${ran(0.35, 0.85)})`; c.beginPath(); for (let k = 0; k < 7; k++) { const g = k / 7 * TAU, q = r * ran(0.4, 1.3); c.lineTo(x + Math.cos(g) * q * 2, y + Math.sin(g) * q); } c.fill(); }
}

export function chart(stops, pixels, maxAniso, small, ready) {
  const things = plan(stops), group = new T.Group(), lines = contours(), wash = washes(), n = 4, span = (SHEET.z1 - SHEET.z0) / n;
  const flat = new T.DataTexture(new Uint8Array([128, 128, 128, 255]), 1, 1); flat.needsUpdate = true;
  const uniforms = { uFold: { value: 0 }, uShift: { value: new T.Vector2() }, uFade: { value: 60 }, uTime: { value: 0 }, uYaw: { value: 0 }, uStand: { value: 1.2 }, uUp: { value: 0 }, uMist: { value: 0 }, creases: { value: flat } };
  const later = [], sheets = [];
  for (let i = 0; i < n; i++) {
    const map = new T.CanvasTexture(document.createElement('canvas')); map.colorSpace = T.SRGBColorSpace; map.anisotropy = maxAniso;
    const paint = () => {
      const c = map.image; c.width = Math.round(SHEET.w * pixels); c.height = Math.round(span * pixels);
      const x = c.getContext('2d'); x.scale(pixels, pixels); x.translate(SHEET.w / 2, -(SHEET.z0 + i * span)); draw(x, stops, lines, wash);
      map.onUpdate = () => { c.width = c.height = 1; map.onUpdate = null; }; map.needsUpdate = true; mesh.userData.ready = true; // the graphics card has it now, so the memory can go
    };
    const g = new T.PlaneGeometry(SHEET.w, span, 1, 56).rotateX(-Math.PI / 2).translate(0, 0, SHEET.z0 + (i + 0.5) * span);
    const m = new T.ShaderMaterial({
      uniforms: { ...uniforms, map: { value: map } }, transparent: true, depthWrite: false,
      // The sheet folds like an accordion across z. uFold is the angle; 0 is flat. uShift is the place under the aircraft.
      vertexShader: `uniform float uFold; uniform vec2 uShift; varying vec2 vUv, vAt; varying float vZ, vSide;
        void main() { vUv = uv; vec3 p = position; vAt = p.xz; float w = 7., q = p.z / w, f = floor(q), t = fract(q); vSide = mod(f, 2.) * 2. - 1.;
          float rel = p.z - uShift.y; p.z = rel * cos(uFold); p.y = (vSide > 0. ? t : 1. - t) * w * sin(uFold); p.x -= uShift.x;
          vec4 v = modelViewMatrix * vec4(p, 1.); vZ = length(p.xz); gl_Position = projectionMatrix * v; }`,
      // It has its own creases, which travel with it, and melts into the bare sheet at its rim and far away.
      fragmentShader: `uniform sampler2D map, creases; uniform float uFold, uFade, uMist; varying vec2 vUv, vAt; varying float vZ, vSide;
        void main() { vec3 t = texture2D(map, vUv).rgb; float lean = texture2D(creases, vAt / 27.).r * 2. - 1.; t = mix(t, vec3(.80, .66, .38), uMist * .8); t *= 1. + lean * (lean < 0. ? .42 : .3);
          float ragged = lean * 1.4 + .5 * sin(vAt.y * 1.3) * sin(vAt.y * .37), rim = smoothstep(29.6 , 27.4, abs(vAt.x) + ragged * .5) * smoothstep(${SHEET.z0.toFixed(1)}, ${(SHEET.z0 + 2).toFixed(1)}, vAt.y + ragged * .5) * smoothstep(${SHEET.z1.toFixed(1)}, ${(SHEET.z1 - 2).toFixed(1)}, vAt.y + ragged * .5);
          float dark = (vSide > 0. ? .42 : .04) * sin(uFold); gl_FragColor = vec4(mix(t, vec3(.2, .1, .03), dark), .93 * rim * (1. - smoothstep(uFade * .5, uFade, vZ)));
          #include <colorspace_fragment>
        }`,
    });
    const mesh = new T.Mesh(g, m); mesh.frustumCulled = false; mesh.renderOrder = -3; mesh.layers.set(1); mesh.userData = { from: SHEET.z0 + i * span, to: SHEET.z0 + (i + 1) * span, ready: false }; group.add(mesh); sheets.push(mesh);
    if (i < 2) paint(); else later.push(paint); // the far half of the chart is painted once the page is open
  }
  const next = () => { const job = later.shift(); if (job) { job(); ready(); setTimeout(next, 350); } }; setTimeout(next, 5200);
  group.add(...landmarks(things, uniforms, small ? 256 : 448, maxAniso));
  const relief = (picture) => { const t = new T.Texture(picture); t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = Math.min(4, maxAniso); t.needsUpdate = true; uniforms.creases.value = t; };
  return { group, sheets, uniforms, relief };
}

// Curls of wind along the way of Vayu. Each knows how far along it is, so the scroll can walk them.
export const WIND = 'M3 23C11 24 18 23 22.5 19.5C28 15 26 6.5 19.5 7C14 7.5 14.5 15 19.8 14';
export function gusts(from, to) {
  const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
  x.translate(64, 64); x.rotate(Math.PI / 2); x.scale(4, 4); x.translate(-16, -16); x.strokeStyle = '#fff'; x.lineWidth = 3.6; x.lineCap = 'round'; x.stroke(new Path2D(WIND));
  const pos = [], uv = [], at = [], idx = [];
  for (let z = from, i = 0; z < to; z += 1.25, i++) {
    const a = Math.atan2(wayX(z + 0.3) - wayX(z), 0.3), side = (i % 2 ? 1 : -1) * 0.52 + 0.12 * Math.sin(i * 2.3), r = 0.62, cx = wayX(z) + Math.cos(a) * side, cz = z - Math.sin(a) * side, n = pos.length / 3;
    for (const [u, v] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { pos.push(cx + r * (u * Math.cos(a) + v * Math.sin(a)), 0, cz + r * (-u * Math.sin(a) + v * Math.cos(a))); uv.push((1 + u * (i % 2 ? 1 : -1)) / 2, (v + 1) / 2); at.push(z); }
    idx.push(n, n + 2, n + 1, n, n + 3, n + 2);
  }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setAttribute('at', new T.Float32BufferAttribute(at, 1)); g.setIndex(idx);
  const m = new T.ShaderMaterial({
    side: T.DoubleSide, transparent: true, depthWrite: false, uniforms: { map: { value: new T.CanvasTexture(c) }, uGo: { value: 0 }, uShift: { value: new T.Vector2() }, uFade: { value: 60 } },
    vertexShader: 'attribute float at; uniform vec2 uShift; varying vec2 vUv; varying float vAt, vD; void main() { vUv = uv; vAt = at; vec3 p = position - vec3(uShift.x, 0., uShift.y); vD = length(p.xz); gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }',
    fragmentShader: 'uniform sampler2D map; uniform float uGo, uFade; varying vec2 vUv; varying float vAt, vD; void main() { float a = texture2D(map, vUv).a * smoothstep(0., .9, uGo - vAt) * (1. - smoothstep(uFade * .55, uFade, vD)); gl_FragColor = vec4(.48, .06, .03, a * .92);\n#include <colorspace_fragment>\n}',
  });
  const mesh = new T.Mesh(g, m); mesh.frustumCulled = false; mesh.renderOrder = -1; mesh.layers.set(1);
  return mesh;
}
