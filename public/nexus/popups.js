// Landmarks that stand up from the chart like a pop-up book when the aircraft comes near. A landmark is one or two cards,
// the second (its name ends in 2) in front of the first. A card is folded down its middle, so one half is lit and one is in
// shade. All pictures share one sheet, and everything is drawn in two calls: first the shadows, then the cards.
import * as T from 'three';

const INK = '#2c190d', TAU = Math.PI * 2, KINDS = ['peakA', 'peakA2', 'peakB', 'peakB2', 'peakC', 'peakC2', 'hill', 'hill2', 'pines', 'pines2', 'wood', 'wood2', 'grove', 'grove2', 'house', 'church', 'village', 'village2', 'castle', 'castle2', 'mill', 'sails', 'ship', 'serpent', 'stones', 'lighthouse', 'wave', 'birds'], COLS = 6, ROWS = 5;
const FOLD = { peakA: 0.62, peakA2: 0.3, peakB: 0.45, peakB2: 0.5, peakC: 0.65, peakC2: 0.3, hill: 0.4, hill2: 0.5, pines: 0.24, pines2: 0.3, wood: 0.24, wood2: 0.3, grove: 0.25, grove2: 0.3, house: 0.42, church: 0.36, village: 0.3, village2: 0.34, castle: 0.3, castle2: 0.36, mill: 0.42, lighthouse: 0.45, stones: 0.25, ship: 0.16 };
const MOVES = { pines: 1, pines2: 1, wood: 1, wood2: 1, grove: 1, grove2: 1, ship: 2, serpent: 2, sails: 3, wave: 4, birds: 5 };
let seed = 5; const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

// The pictures. 6 units wide, the ground is y = 0 and up is minus. Light comes from the right.
const poly = (c, points, fill, line = 0.07) => { c.beginPath(); points.forEach((p) => c.lineTo(...p)); c.closePath(); c.fillStyle = fill; c.fill(); if (line) { c.lineWidth = line; c.stroke(); } };
function peak(c, x, w, h, snow = true) {
  const side = (e) => Array.from({ length: 7 }, (_, i) => { const u = i / 6; return [x + e * w * (u ** 0.85) + (i && i < 6 ? (rnd() - 0.5) * w * 0.16 : 0), -h * (1 - u) + (i && i < 6 ? (rnd() - 0.5) * h * 0.05 : 0)]; });
  const l = side(-1), r = side(1), ridge = l.map((p, i) => [x + (i % 2 ? 0.13 : -0.07) * w * (i / 6 + 0.4) + i * 0.03 * w, p[1]]), g = c.createLinearGradient(0, -h, 0, 0);
  ridge[0] = l[0]; g.addColorStop(0, '#efe3c6'); g.addColorStop(0.45, '#cfa877'); g.addColorStop(1, '#a9a56b');
  poly(c, [...l, ...r.slice().reverse()], g, 0.1); poly(c, [...l, ...ridge.slice().reverse()], 'rgba(96,60,40,.42)', 0);
  if (snow) { const cut = (p, i) => i < 3; poly(c, [...l.filter(cut), [x - w * 0.16, -h * 0.56], [x - w * 0.04, -h * 0.7], [x + w * 0.1, -h * 0.55], [x + w * 0.2, -h * 0.68], ...r.filter(cut).reverse()], 'rgba(255,250,236,.92)', 0.05); poly(c, [...l.filter(cut), [x - w * 0.16, -h * 0.56], ...ridge.filter(cut).reverse()], 'rgba(120,130,140,.34)', 0); }
  c.lineWidth = 0.05; c.beginPath(); for (let i = 1; i < 6; i++) for (let k = 0; k < 3; k++) { const a = ridge[i], b = l[i], u = 0.15 + k * 0.28; const px = a[0] + (b[0] - a[0]) * u, py = a[1] + (b[1] - a[1]) * u; c.moveTo(px, py); c.lineTo(px - w * 0.07, py + h * 0.12); } c.stroke();
  c.lineWidth = 0.07; c.beginPath(); ridge.forEach((p) => c.lineTo(...p)); c.stroke();
}
function pine(c, x, y, h) {
  c.lineWidth = 0.13; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - h * 0.3); c.stroke();
  for (let i = 0; i < 3; i++) { const top = y - h + i * h * 0.24, low = top + h * 0.42, w = h * (0.17 + i * 0.075); poly(c, [[x, top], [x + w * 0.6, low - h * 0.09], [x + w, low], [x + w * 0.4, low - 0.05], [x, low + 0.07], [x - w * 0.4, low - 0.05], [x - w, low], [x - w * 0.6, low - h * 0.09]], '#6f8f5c'); poly(c, [[x, top], [x, low + 0.07], [x - w * 0.4, low - 0.05], [x - w, low], [x - w * 0.6, low - h * 0.09]], 'rgba(30,54,40,.45)', 0); }
}
function tree(c, x, y, r, col) {
  c.lineWidth = 0.15; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - r * 1.2); c.stroke();
  const cy = y - r * 1.9, puff = (k) => { c.beginPath(); for (let i = 0; i < 9; i++) { const a = i / 9 * TAU; c.arc(x + Math.cos(a) * r * 0.66 * k, cy + Math.sin(a) * r * 0.62 * k, r * 0.4 * k, a - 1.1, a + 1.1); } c.closePath(); };
  puff(1); c.fillStyle = col; c.fill(); c.lineWidth = 0.08; c.stroke(); c.save(); c.clip(); c.fillStyle = 'rgba(50,58,28,.4)'; c.beginPath(); c.arc(x - r * 0.62, cy + r * 0.4, r * 0.95, 0, TAU); c.fill(); c.restore();
  c.lineWidth = 0.05; c.beginPath(); for (const [a, b] of [[0.3, -0.4], [-0.2, -0.1], [0.45, 0.2]]) { c.moveTo(x + a * r + r * 0.2, cy + b * r); c.arc(x + a * r, cy + b * r, r * 0.2, 0, 2.4); } c.stroke();
}
function hut(c, x, y, w, roof = '#b4482f') {
  const h = w * 0.62; poly(c, [[x - w / 2, y], [x - w / 2, y - h], [x + w / 2, y - h], [x + w / 2, y]], '#f3e4be'); poly(c, [[x - w / 2, y], [x - w / 2, y - h], [x - w * 0.22, y - h], [x - w * 0.22, y]], 'rgba(110,72,44,.3)', 0);
  poly(c, [[x + w * 0.2, y - h - 0.1], [x + w * 0.2, y - h * 2.05], [x + w * 0.36, y - h * 2.05], [x + w * 0.36, y - h - 0.1]], '#c9a274', 0.06);
  poly(c, [[x - w * 0.62, y - h], [x - w * 0.36, y - h * 1.85], [x + w * 0.36, y - h * 1.85], [x + w * 0.62, y - h]], roof); c.lineWidth = 0.035; c.beginPath(); for (let i = 1; i < 6; i++) { const u = i / 6; c.moveTo(x - w * 0.62 + w * 1.24 * u, y - h); c.lineTo(x - w * 0.36 + w * 0.72 * u, y - h * 1.85); } c.stroke();
  c.fillStyle = INK; c.beginPath(); c.arc(x + w * 0.06, y - h * 0.36, w * 0.09, Math.PI, 0); c.lineTo(x + w * 0.15, y); c.lineTo(x - w * 0.03, y); c.fill(); c.fillRect(x + w * 0.26, y - h * 0.68, w * 0.13, w * 0.15); c.fillRect(x - w * 0.36, y - h * 0.68, w * 0.12, w * 0.15);
}
function tower(c, x, w, h, cone, flag) {
  poly(c, [[x - w, 0], [x - w, -h], [x + w, -h], [x + w, 0]], '#e2cfa4', 0.09); poly(c, [[x - w, 0], [x - w, -h], [x - w * 0.25, -h], [x - w * 0.25, 0]], 'rgba(100,66,42,.34)', 0);
  c.lineWidth = 0.04; c.beginPath(); for (let i = 0; i < h * 4; i++) { const y = -h + 0.2 + i * 0.25, o = (i * 0.37 % 1) * w; c.moveTo(x - w * 0.1 + o - w * 0.5, y); c.lineTo(x + o - w * 0.2, y); } c.stroke();
  if (cone) { poly(c, [[x - w * 1.3, -h], [x, -h - w * 2.9], [x + w * 1.3, -h]], '#33756f', 0.09); poly(c, [[x - w * 1.3, -h], [x, -h - w * 2.9], [x - w * 0.2, -h]], 'rgba(20,40,40,.4)', 0); } else for (let i = 0; i < 4; i++) poly(c, [[x - w * 1.1 + i * w * 0.6, -h], [x - w * 1.1 + i * w * 0.6, -h - 0.3], [x - w * 0.72 + i * w * 0.6, -h - 0.3], [x - w * 0.72 + i * w * 0.6, -h]], '#e2cfa4', 0.06);
  if (flag) { const y = -h - w * 2.9; c.lineWidth = 0.07; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - 0.8); c.stroke(); poly(c, [[x, y - 0.8], [x + 0.75, y - 0.62], [x + 0.5, y - 0.5], [x + 0.75, y - 0.32], [x, y - 0.36]], '#b4331f', 0.05); }
  c.fillStyle = INK; c.beginPath(); c.arc(x + w * 0.1, -h * 0.66, 0.09, Math.PI, 0); c.lineTo(x + w * 0.1 + 0.09, -h * 0.66 + 0.26); c.lineTo(x + w * 0.1 - 0.09, -h * 0.66 + 0.26); c.fill();
}
function mound(c, x, w, h) {
  c.beginPath(); c.moveTo(x - w, 0); c.bezierCurveTo(x - w * 0.6, -h * 1.3, x + w * 0.5, -h * 1.4, x + w, 0); c.closePath(); c.fillStyle = '#b9b47a'; c.fill(); c.lineWidth = 0.09; c.stroke();
  c.lineWidth = 0.05; c.beginPath(); for (let i = 0; i < 7; i++) { const u = i / 7; c.moveTo(x - w * (0.72 - u * 0.5), -h * (0.4 + u * 0.55)); c.lineTo(x - w * (0.76 - u * 0.44), -h * (0.1 + u * 0.55)); } c.stroke();
}
const LEAVES = ['#93a45e', '#a9a457', '#7f9a62'];
const DRAW = {
  peakA(c) { peak(c, 0, 1.95, 5.2); }, peakA2(c) { peak(c, -1.5, 1.2, 2.5); peak(c, 1.45, 1.35, 2.1, false); },
  peakB(c) { peak(c, 1.05, 1.6, 4.2); peak(c, -0.95, 1.8, 4.9); }, peakB2(c) { peak(c, 0.35, 1.5, 2.3, false); },
  peakC(c) { peak(c, 0, 2.2, 5.4); }, peakC2(c) { peak(c, 1.5, 1.25, 2.4); peak(c, -1.3, 1.3, 1.8, false); },
  hill(c) { mound(c, -0.9, 1.7, 1.9); mound(c, 1, 1.8, 2.3); }, hill2(c) { mound(c, 0, 2, 1.3); },
  pines(c) { for (const [x, h] of [[-1.7, 3], [0.1, 3.9], [1.7, 3.2], [-0.8, 3.3]]) pine(c, x, 0, h); }, pines2(c) { for (const [x, h] of [[-2.2, 2], [-0.95, 2.6], [0.75, 2.8], [2.1, 2.1]]) pine(c, x, 0, h); },
  wood(c) { for (const [x, q, k] of [[-1.5, 1.05, 0], [1.5, 1.1, 1], [0, 1.3, 2]]) tree(c, x, 0, q, LEAVES[k]); }, wood2(c) { for (const [x, q, k] of [[-2.1, 0.75, 1], [-0.7, 0.88, 0], [0.8, 0.82, 2], [2.1, 0.7, 0]]) tree(c, x, 0, q, LEAVES[k]); },
  grove(c) { tree(c, -1.2, 0, 1.05, LEAVES[1]); pine(c, 0.5, 0, 3.6); pine(c, 1.7, 0, 2.8); }, grove2(c) { tree(c, -0.3, 0, 0.75, LEAVES[2]); tree(c, 2, 0, 0.62, LEAVES[0]); pine(c, -2.1, 0, 1.9); },
  house(c) { hut(c, 0, 0, 2.6); tree(c, -2, 0, 0.62, '#93a45e'); },
  church(c) { hut(c, 0.9, -0.1, 2.3, '#8a6a4a'); poly(c, [[-1.3, 0], [-1.3, -2.5], [-0.1, -2.5], [-0.1, 0]], '#f3e4be', 0.09); poly(c, [[-1.3, 0], [-1.3, -2.5], [-0.85, -2.5], [-0.85, 0]], 'rgba(110,72,44,.32)', 0); poly(c, [[-1.5, -2.5], [-0.7, -4.6], [0.1, -2.5]], '#33756f', 0.09); c.lineWidth = 0.08; c.beginPath(); c.moveTo(-0.7, -4.6); c.lineTo(-0.7, -5.2); c.moveTo(-0.92, -4.98); c.lineTo(-0.48, -4.98); c.stroke(); c.beginPath(); c.arc(-0.7, -1.8, 0.24, 0, TAU); c.fillStyle = '#fff6dc'; c.fill(); c.stroke(); c.fillStyle = INK; c.fillRect(-0.88, -0.75, 0.36, 0.75); },
  village(c) { hut(c, -1.6, 0, 1.8, '#8a6a4a'); hut(c, 1.5, 0, 1.9); poly(c, [[-0.35, 0], [-0.35, -2.6], [0.35, -2.6], [0.35, 0]], '#f3e4be', 0.08); poly(c, [[-0.5, -2.6], [0, -3.9], [0.5, -2.6]], '#33756f', 0.08); }, village2(c) { hut(c, -0.6, 0, 1.7, '#33756f'); hut(c, 1.7, 0, 1.5, '#8a6a4a'); hut(c, -2.2, 0, 1.2); },
  castle(c) { tower(c, 0, 0.62, 3.9, true, true); tower(c, -1.15, 0.45, 3, true); tower(c, 1.15, 0.45, 3.2, true); },
  castle2(c) { poly(c, [[-2.1, 0], [-2.1, -1.5], [2.1, -1.5], [2.1, 0]], '#e2cfa4', 0.09); for (let i = 0; i < 7; i++) poly(c, [[-1.95 + i * 0.6, -1.5], [-1.95 + i * 0.6, -1.8], [-1.6 + i * 0.6, -1.8], [-1.6 + i * 0.6, -1.5]], '#e2cfa4', 0.06); tower(c, -2.1, 0.55, 2.1, true, true); tower(c, 2.1, 0.55, 2.1, true); c.fillStyle = INK; c.beginPath(); c.arc(0, -0.72, 0.44, Math.PI, 0); c.lineTo(0.44, 0); c.lineTo(-0.44, 0); c.fill(); },
  mill(c) { poly(c, [[-1.05, 0], [-0.62, -3.1], [0.62, -3.1], [1.05, 0]], '#f3e4be', 0.1); poly(c, [[-1.05, 0], [-0.62, -3.1], [-0.2, -3.1], [-0.35, 0]], 'rgba(110,72,44,.32)', 0); c.beginPath(); c.moveTo(-0.8, -3.1); c.quadraticCurveTo(0, -4.7, 0.8, -3.1); c.closePath(); c.fillStyle = '#b4482f'; c.fill(); c.lineWidth = 0.09; c.stroke(); c.fillStyle = INK; c.fillRect(-0.24, -0.8, 0.48, 0.8); c.fillRect(0.1, -1.9, 0.26, 0.32); hut(c, 1.9, 0, 1.2); },
  sails(c) { c.translate(0, -3); c.beginPath(); c.arc(0, 0, 0.62, 0, TAU); c.fillStyle = '#f8ebcb'; c.fill(); for (let i = 0; i < 4; i++) { c.save(); c.rotate(i * TAU / 4 + 0.3); poly(c, [[0.1, -0.5], [0.72, -0.5], [0.72, -2.7], [0.1, -2.7]], '#fbf0d2', 0.07); c.lineWidth = 0.045; c.beginPath(); for (let k = 0; k < 6; k++) { c.moveTo(0.1, -0.8 - k * 0.36); c.lineTo(0.72, -0.8 - k * 0.36); } c.moveTo(0.41, -0.5); c.lineTo(0.41, -2.7); c.stroke(); c.lineWidth = 0.13; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -2.8); c.stroke(); c.restore(); } c.beginPath(); c.arc(0, 0, 0.26, 0, TAU); c.fillStyle = '#b98a3c'; c.fill(); c.lineWidth = 0.09; c.stroke(); },
  ship(c) {
    c.lineWidth = 0.1; c.beginPath(); for (const x of [-1.2, 0.15, 1.4]) { c.moveTo(x, -0.9); c.lineTo(x, x === 0.15 ? -5 : -4.1); } c.moveTo(1.9, -1.2); c.lineTo(2.85, -2); c.stroke();
    const sail = (x, y, w, h, mark) => { c.beginPath(); c.moveTo(x - w, y); c.lineTo(x + w * 0.8, y); c.bezierCurveTo(x + w * 1.5, y + h * 0.35, x + w * 1.5, y + h * 0.8, x + w, y + h); c.lineTo(x - w * 0.85, y + h); c.bezierCurveTo(x - w * 0.3, y + h * 0.7, x - w * 0.4, y + h * 0.3, x - w, y); c.closePath(); c.fillStyle = '#fbf0d2'; c.fill(); c.save(); c.clip(); c.fillStyle = 'rgba(140,96,60,.3)'; c.fillRect(x - w * 1.2, y, w * 0.95, h); if (mark) { c.strokeStyle = '#b4331f'; c.lineWidth = 0.17; c.beginPath(); c.moveTo(x + w * 0.25, y + h * 0.22); c.lineTo(x + w * 0.25, y + h * 0.8); c.moveTo(x - w * 0.1, y + h * 0.46); c.lineTo(x + w * 0.6, y + h * 0.46); c.stroke(); c.strokeStyle = INK; } c.restore(); c.lineWidth = 0.08; c.stroke(); };
    sail(-1.2, -3.8, 0.62, 1); sail(-1.2, -2.6, 0.75, 1.3); sail(1.4, -3.8, 0.55, 1); sail(1.4, -2.6, 0.68, 1.2); sail(0.15, -4.7, 0.62, 1); sail(0.15, -3.5, 0.9, 2, true);
    poly(c, [[0.15, -5], [0.15, -5.45], [1, -5.2], [0.15, -5]], '#b4331f', 0.05);
    c.beginPath(); c.moveTo(-2.3, -1.75); c.lineTo(-1.6, -1.6); c.quadraticCurveTo(0, -0.8, 1.7, -1.2); c.lineTo(2.2, -1.35); c.quadraticCurveTo(1.9, -0.2, 1.4, 0); c.lineTo(-1.6, 0); c.quadraticCurveTo(-2.3, -0.6, -2.3, -1.75); c.closePath(); c.fillStyle = '#a06a3e'; c.fill(); c.lineWidth = 0.1; c.stroke(); c.lineWidth = 0.05; c.beginPath(); for (let i = 0; i < 3; i++) { c.moveTo(-2.1 + i * 0.12, -1 + i * 0.3); c.quadraticCurveTo(0, -0.5 + i * 0.25, 1.9 - i * 0.1, -0.85 + i * 0.3); } c.stroke();
    c.strokeStyle = '#2f6a6c'; c.lineWidth = 0.09; c.beginPath(); for (let x = -2.7; x < 2.6; x += 0.7) { c.moveTo(x, 0.02); c.quadraticCurveTo(x + 0.35, -0.3, x + 0.7, 0.02); } c.stroke(); c.strokeStyle = INK;
  },
  serpent(c) {
    const hump = (x, w, h) => { c.beginPath(); c.moveTo(x - w, 0); c.bezierCurveTo(x - w, -h * 1.35, x + w, -h * 1.35, x + w, 0); c.lineTo(x + w * 0.5, 0); c.bezierCurveTo(x + w * 0.45, -h * 0.72, x - w * 0.45, -h * 0.72, x - w * 0.5, 0); c.closePath(); c.fillStyle = '#4f8a6e'; c.fill(); c.lineWidth = 0.1; c.stroke(); for (let i = -2; i < 3; i++) poly(c, [[x + i * w * 0.25 - 0.13, -h + Math.abs(i) * h * 0.09], [x + i * w * 0.27, -h - 0.36 + Math.abs(i) * h * 0.12], [x + i * w * 0.25 + 0.13, -h + Math.abs(i) * h * 0.09]], '#b4482f', 0.05); };
    hump(-2.1, 0.55, 1); hump(-0.75, 0.75, 1.7);
    c.beginPath(); c.moveTo(0.55, 0); c.bezierCurveTo(0.5, -1.8, 0.7, -3.2, 1.6, -3.4); c.bezierCurveTo(2.3, -3.5, 2.8, -3, 2.85, -2.6); c.lineTo(2, -2.55); c.bezierCurveTo(1.3, -2.5, 1.3, -1.4, 1.35, 0); c.closePath(); c.fillStyle = '#4f8a6e'; c.fill(); c.lineWidth = 0.1; c.stroke(); c.fillStyle = '#fff6dc'; c.beginPath(); c.arc(1.85, -3.02, 0.17, 0, TAU); c.fill(); c.lineWidth = 0.05; c.stroke(); c.fillStyle = INK; c.beginPath(); c.arc(1.9, -3.02, 0.07, 0, TAU); c.fill(); c.strokeStyle = '#b4331f'; c.lineWidth = 0.08; c.beginPath(); c.moveTo(2.8, -2.62); c.lineTo(3, -2.4); c.stroke();
    c.strokeStyle = '#2f6a6c'; c.lineWidth = 0.09; c.beginPath(); for (let x = -2.9; x < 2.4; x += 0.7) { c.moveTo(x, 0.02); c.quadraticCurveTo(x + 0.35, -0.3, x + 0.7, 0.02); } c.stroke(); c.strokeStyle = INK;
  },
  stones(c) { for (const [x, h, w] of [[-2, 1.5, 0.35], [-0.9, 2.2, 0.4], [0.35, 2.3, 0.42], [1.6, 1.7, 0.4]]) { poly(c, [[x - w, 0], [x - w * 0.8, -h], [x + w * 0.7, -h * 1.06], [x + w, 0]], '#cbb891', 0.09); poly(c, [[x - w, 0], [x - w * 0.8, -h], [x - w * 0.2, -h], [x - w * 0.3, 0]], 'rgba(90,64,44,.36)', 0); } poly(c, [[-1.3, -2.2], [-1.25, -2.65], [0.8, -2.75], [0.85, -2.35]], '#cbb891', 0.09); },
  lighthouse(c) { poly(c, [[-1.7, 0], [-1.2, -0.7], [1.1, -0.8], [1.8, 0]], '#b59a72', 0.09); for (let i = 0; i < 5; i++) { const a = 0.85 - i * 0.09, y = -0.7 - i * 0.7; poly(c, [[-a, y], [-a + 0.09, y - 0.7], [a - 0.09, y - 0.7], [a, y]], i % 2 ? '#fbf0d2' : '#b4331f', 0.08); } poly(c, [[-0.85, -0.7], [-0.4, -4.2], [-0.12, -4.2], [-0.25, -0.7]], 'rgba(60,30,20,.3)', 0); poly(c, [[-0.4, -4.2], [-0.4, -4.85], [0.4, -4.85], [0.4, -4.2]], '#f2c14a', 0.08); poly(c, [[-0.6, -4.85], [0, -5.5], [0.6, -4.85]], '#33756f', 0.08); },
  ruin(c) { // a house after a flood: planks gone, the roof open, the wall split
    poly(c, [[-1.9, 0], [-1.75, -2.1], [1.55, -2.35], [1.9, 0]], '#f3e4be', 0.1); poly(c, [[-1.9, 0], [-1.75, -2.1], [-1.05, -2.15], [-1.1, 0]], 'rgba(110,72,44,.32)', 0);
    c.lineWidth = 0.05; c.beginPath(); for (let i = 1; i < 6; i++) { c.moveTo(-1.86 + i * 0.02, -i * 0.38); c.lineTo(1.84 - i * 0.05, -i * 0.38 - 0.04 * i); } c.stroke();
    for (const [x, y, w, a] of [[-0.75, -1.72, 1.1, 0.03], [0.6, -0.86, 1.15, -0.05], [-1.25, -0.42, 0.9, 0.04]]) { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = INK; c.fillRect(0, -0.17, w, 0.34); c.restore(); } // where planks are missing
    c.fillStyle = INK; c.fillRect(-0.95, -1.05, 0.62, 1.05);
    poly(c, [[-2.35, -2], [-1.35, -3.75], [-0.2, -3.95], [-0.45, -3.3], [0.05, -3.05], [-0.35, -2.55], [0.1, -2.2]], '#b4482f', 0.1); poly(c, [[0.75, -2.3], [0.55, -2.9], [0.95, -3.2], [0.8, -3.85], [1.35, -3.95], [2.2, -2.45]], '#b4482f', 0.1);
    c.lineWidth = 0.13; c.beginPath(); c.moveTo(-0.35, -3.85); c.lineTo(0.95, -3.8); c.moveTo(0, -2.2); c.lineTo(0.45, -3.75); c.moveTo(0.5, -2.3); c.lineTo(0.62, -3.75); c.stroke(); // bare rafters
    c.lineWidth = 0.08; c.beginPath(); c.moveTo(1.2, -2.3); c.lineTo(1, -1.75); c.lineTo(1.3, -1.4); c.lineTo(1.1, -0.95); c.lineTo(1.35, -0.4); c.stroke();
    for (const [x, y, a] of [[1.75, -1.35, 0.5], [2.1, -0.75, -0.35]]) { c.save(); c.translate(x, y); c.rotate(a); poly(c, [[-0.55, -0.1], [0.55, -0.1], [0.55, 0.1], [-0.55, 0.1]], '#d8bd86', 0.06); c.restore(); }
  },
  check(c) { // a find on the screen, and the tick of a person
    poly(c, [[-2.7, -0.7], [-2.7, -4.7], [2.7, -4.7], [2.7, -0.7]], '#4a4440', 0.1); poly(c, [[-2.35, -1.05], [-2.35, -4.35], [2.35, -4.35], [2.35, -1.05]], '#c3c98f', 0.06); poly(c, [[-0.5, -0.7], [-0.9, 0], [0.9, 0], [0.5, -0.7]], '#4a4440', 0.08);
    c.beginPath(); c.moveTo(-2.35, -2.1); c.bezierCurveTo(-1, -3, 0, -1.4, 2.35, -2.5); c.strokeStyle = '#6d9c96'; c.lineWidth = 0.4; c.stroke(); c.strokeStyle = '#9c2a17'; c.setLineDash([0.3, 0.2]); c.lineWidth = 0.1; c.strokeRect(-1.6, -3.7, 1.5, 1.7); c.setLineDash([]); c.strokeStyle = INK;
    c.beginPath(); c.arc(-0.85, -3.2, 0.24, 0, TAU); c.fillStyle = '#fbf0d2'; c.fill(); c.lineWidth = 0.08; c.stroke(); poly(c, [[-1.2, -2.2], [-1.1, -2.85], [-0.6, -2.85], [-0.5, -2.2]], '#fbf0d2', 0.08);
    for (const [w, tint] of [[0.62, INK], [0.4, '#c2371f']]) { c.strokeStyle = tint; c.lineWidth = w; c.beginPath(); c.moveTo(0.35, -2.9); c.lineTo(1.05, -2); c.lineTo(2.5, -5); c.stroke(); } c.strokeStyle = INK;
  },
  doubt(c) { // the map of what may have been missed: darker is less sure
    const shade = [0.1, 0.1, 0.45, 0.85, 0.1, 0.25, 0.85, 0.6, 0.1, 0.1, 0.4, 0.2, 0.6, 0.1, 0.1, 0.1]; poly(c, [[-2.6, -0.1], [-2.4, -4.8], [2.4, -4.8], [2.6, -0.1]], '#f3e4bf', 0.1);
    shade.forEach((v, i) => { const x = -2 + i % 4, y = -4.4 + Math.floor(i / 4); c.fillStyle = `rgba(156,42,23,${v})`; c.fillRect(x, y, 1, 1); c.lineWidth = 0.05; c.strokeRect(x, y, 1, 1); });
    c.fillStyle = INK; c.font = '2px "Almendra SC"'; c.textAlign = 'center'; c.fillText('?', 1, -2.75);
  },
  report(c) { // a rolled sheet with pins and a seal
    poly(c, [[-1.9, -0.5], [-1.9, -4.9], [1.9, -4.9], [1.9, -0.5]], '#f3e4bf', 0.09); for (const y of [-4.9, -0.45]) { c.beginPath(); c.roundRect(-2.4, y - 0.32, 4.8, 0.64, 0.3); c.fillStyle = '#dcc08a'; c.fill(); c.lineWidth = 0.09; c.stroke(); }
    c.lineWidth = 0.09; for (let i = 0; i < 4; i++) { const y = -4.05 + i * 0.75; c.beginPath(); c.arc(-1.35, y, 0.17, 0, TAU); c.fillStyle = i < 3 ? '#33756f' : '#fbf0d2'; c.fill(); c.stroke(); c.beginPath(); c.moveTo(-0.9, y); c.lineTo(i % 2 ? 0.9 : 1.4, y); c.stroke(); }
    c.beginPath(); c.arc(1.35, -0.75, 0.62, 0, TAU); c.fillStyle = '#b4331f'; c.fill(); c.stroke();
  },
  wave(c) { c.strokeStyle = 'rgba(38,84,86,.85)'; c.lineWidth = 0.2; for (const [x, y] of [[-1.6, -1.6], [0.6, -0.6]]) { c.beginPath(); c.moveTo(x - 1, y); c.quadraticCurveTo(x - 0.4, y - 0.8, x + 0.2, y); c.quadraticCurveTo(x + 0.8, y - 0.8, x + 1.4, y); c.stroke(); } },
  birds(c) { c.lineWidth = 0.15; for (const [x, y, k] of [[0, -3.6, 1], [-1.3, -2.8, 0.8], [1.3, -2.7, 0.85], [-2.2, -1.9, 0.65], [2.3, -1.7, 0.7]]) { c.beginPath(); c.moveTo(x - 0.75 * k, y - 0.3 * k); c.quadraticCurveTo(x - 0.3 * k, y - 0.55 * k, x, y); c.quadraticCurveTo(x + 0.3 * k, y - 0.55 * k, x + 0.75 * k, y - 0.3 * k); c.stroke(); } },
};

// One picture, cut out of card: a pale rim, then a dark edge.
export function card(kind, size) {
  const u = size / 6.6, one = document.createElement('canvas'); one.width = one.height = size;
  const c = one.getContext('2d'); c.translate(size / 2, size - 0.3 * u); c.scale(u, u); c.lineCap = c.lineJoin = 'round'; c.strokeStyle = INK; DRAW[kind](c);
  return kind === 'wave' || kind === 'birds' ? one : cutOut(one, u);
}
export function cutOut(one, u) {
  const all = document.createElement('canvas'); all.width = one.width; all.height = one.height; const out = all.getContext('2d');
  for (const [r, tint] of [[0.17, INK], [0.11, '#f8ebcb']]) {
    const cut = document.createElement('canvas'); cut.width = one.width; cut.height = one.height; const k = cut.getContext('2d');
    for (let a = 0; a < 20; a++) k.drawImage(one, Math.cos(a / 20 * TAU) * r * u, Math.sin(a / 20 * TAU) * r * u);
    k.globalCompositeOperation = 'source-in'; k.fillStyle = tint; k.fillRect(0, 0, one.width, one.height); out.drawImage(cut, 0, 0);
  }
  out.drawImage(one, 0, 0);
  return all;
}

function pictures(size) {
  const all = document.createElement('canvas'); all.width = COLS * size; all.height = ROWS * size; const out = all.getContext('2d');
  KINDS.forEach((kind, i) => out.drawImage(card(kind, size), i % COLS * size, Math.floor(i / COLS) * size));
  return all;
}

export function landmarks(things, uniforms, size, maxAniso) {
  const list = things.flatMap((t) => (t.kind === 'mill' ? [t, { ...t, kind: 'sails', front: 0.25, size: t.size * 0.86, lift: t.size * 0.5 }] : KINDS.includes(t.kind + '2') ? [t, { ...t, kind: t.kind + '2', front: t.size * 0.2 }] : [t])).map((t) => ({ front: 0, ...t })).sort((a, b) => a.z + a.front - b.z - b.front); // far ones first: the reader always looks from +z
  const g = new T.InstancedBufferGeometry(); g.index = new T.BufferAttribute(new Uint16Array([0, 1, 4, 0, 4, 3, 1, 2, 5, 1, 5, 4]), 1); g.setAttribute('position', new T.BufferAttribute(new Float32Array([-0.5, 0, 0, 0, 0, 0, 0.5, 0, 0, -0.5, 1, 0, 0, 1, 0, 0.5, 1, 0]), 3));
  const put = (name, n, f) => g.setAttribute(name, new T.InstancedBufferAttribute(new Float32Array(list.flatMap(f)), n));
  put('at', 3, (t) => [t.x, t.lift || 0, t.z]); put('look', 4, (t, i) => { const k = KINDS.indexOf(t.kind); return [k % COLS, Math.floor(k / COLS), t.size, MOVES[t.kind] || 0]; }); put('own3', 3, (t) => [(Math.abs(t.x * 7.3 + t.z * 3.1)) % 6.283, FOLD[t.kind] || 0, t.front]); // own rhythm, fold, how far in front
  g.instanceCount = list.length;
  const map = new T.CanvasTexture(pictures(size)); map.colorSpace = T.SRGBColorSpace; map.anisotropy = Math.min(4, maxAniso);
  return [true, false].map((shadow) => {
    const m = new T.ShaderMaterial({
      uniforms: { ...uniforms, map: { value: map } }, transparent: true, depthWrite: false, side: T.DoubleSide, defines: shadow ? { SHADOW: 1 } : {},
      vertexShader: `attribute vec3 at; attribute vec4 look; attribute vec3 own3; uniform vec2 uShift; uniform float uTime, uYaw, uStand, uUp; varying vec2 vUv; varying float vD, vUp, vX, vFold;
        void main() {
          float own = own3.x; vX = position.x; vFold = own3.y;
          vec2 p = position.xy, cell = look.xy; vUv = vec2((cell.x + p.x + .5) / ${COLS}., 1. - (cell.y + 1. - p.y) / ${ROWS}.);
          vec3 base = vec3(at.x - uShift.x, 0., at.z - uShift.y); float kind = look.w, far = length(base.xz * vec2(1., .9) + vec2(0., 4.));
          float s = 1. - smoothstep(19., 31., far + sin(own * 5.) * 3.); s = s + sin(s * 3.1416) * .16 * s; s *= uUp; float deep = own3.z * min(s, 1.);                 // rises, goes a little too far, settles
          p *= look.z; float lift = at.y;
          if (kind == 3.) { float a = uTime * .9 + own; p.y -= look.z * .5; p = mat2(cos(a), sin(a), -sin(a), cos(a)) * p; }
          if (kind == 1.) p.x += p.y * p.y * .008 * sin(uTime * 1.1 + own);
          if (kind == 2.) { float a = .07 * sin(uTime * .9 + own); p = mat2(cos(a), sin(a), -sin(a), cos(a)) * p; p.y += .12 * sin(uTime * 1.3 + own) - .1; base.x += .6 * sin(uTime * .16 + own); }
          if (kind == 4.) { base.x += .5 * sin(uTime * .5 + own); s = 0.; }
          if (kind == 5.) { base.x += mod(uTime * .9 + own * 6., 44.) - 22.; p.y = p.y * (.8 + .35 * sin(uTime * 5. + own)); s = uUp; }
          float a = s * uStand, yaw = uYaw * min(s, 1.), h = p.y + (kind == 3. ? lift : 0.); vec3 side = vec3(cos(yaw), 0., -sin(yaw)), away = vec3(-sin(yaw), 0., -cos(yaw));
          vUp = clamp(s, 0., 1.); base -= away * deep; float back = abs(position.x) * look.z * own3.y * vUp;                 // the halves lean back from the fold
          #ifdef SHADOW
            vec3 q = base + side * p.x + away * back + (vec3(-.42, 0., -.5) * vUp + away * (1. - vUp)) * h; q.y = .05; if (kind == 5.) q += vec3(-lift * .4, 0., -lift * .4); if (kind == 4.) q.x += 999.;
          #else
            vec3 q = base + side * p.x + away * (h * cos(a) + back); q.y = .06 + h * sin(a) + (kind == 5. ? lift : 0.);
          #endif
          vD = length(q.xz); gl_Position = projectionMatrix * modelViewMatrix * vec4(q, 1.);
        }`,
      fragmentShader: `uniform sampler2D map; uniform float uFade, uMist, uUp; varying vec2 vUv; varying float vD, vUp, vX, vFold;
        void main() { vec4 t = texture2D(map, vUv); float seen = (1. - smoothstep(uFade * .5, uFade, vD)) * smoothstep(0., .2, uUp); if (t.a * seen < .01) discard;
          #ifdef SHADOW
            gl_FragColor = vec4(.2, .1, .03, t.a * .3 * vUp * seen);
          #else
            float lit = 1. + vFold * vUp * (vX > 0. ? .16 : -.5) - smoothstep(.012, 0., abs(vX)) * .12 * step(.01, vFold) * vUp;
            gl_FragColor = vec4(mix(t.rgb * lit, vec3(.80, .66, .38), uMist), t.a * seen);
          #endif
          #include <colorspace_fragment>
        }`,
    });
    const mesh = new T.Mesh(g, m); mesh.frustumCulled = false; mesh.renderOrder = shadow ? -2 : 1; mesh.layers.set(1); return mesh;
  });
}
