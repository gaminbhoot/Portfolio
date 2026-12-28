// The NEXUS chart. The address says which view is open: none for the project, or #vayu, #rover, #mini-rover, #together.
// In the view of Vayu the scroll moves one number, t, from 0 to END, and everything on the stage is worked out from t.
import * as T from 'three';
import { unpack } from './unpack.js';
import * as P from './parts.js';
import { Ink, toon } from './ink.js';
import { fit, measure, WHOLE } from './fit.js';
import { age, creases } from './paper.js';
import { route } from './route.js';
import { card, cutOut } from './popups.js';
import { chart, gusts, wayX, WIND } from './map.js';

const $ = (id) => document.getElementById(id), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v) => Math.max(0, Math.min(1, v)), ease = (v) => { v = clamp(v); return v * v * (3 - 2 * v); }, span = (t, a, b) => clamp((t - a) / (b - a)), mix = (a, b, w) => a + (b - a) * w;
const click = (v) => { v = clamp(v); return v < 0.8 ? 1.045 * ease(v / 0.8) : 1 + 0.045 * (1 - ease((v - 0.8) / 0.2)); }; // goes a little too far, then sits
const V = (x, y, z) => new T.Vector3(x, y, z);

// ---- The views that are not drawn yet
const LATER = {
  rover: ['The rover', 'What is settled: it carries the laptop and the mini rover to the area. Later, Vayu is to land and charge on it. The shape shown here is a sketch.'],
  'mini-rover': ['The mini rover', 'What is planned: 18 cm long and 12 cm wide, steered like a car. Four ultrasonic sensors, a radar that notices small movements, three microphones, and a LoRa radio link.'],
  together: ['All three together', 'The rover brings the team, Vayu searches from the air, and the mini rover looks where the drone could not.'],
};
const viewNow = () => { const v = location.hash.slice(1); return v === 'vayu' || LATER[v] ? v : 'nexus'; };
let view = viewNow();

// ---- The stops of Vayu. `t` is where the note is on the screen.
const STOPS = [
  { t: 1, short: 'Airframe', place: "Shipwright's Yard", name: 'Airframe', text: 'Hull, wings and V\u2011tail are printed in sections. They slide onto one line and lock at the root.' },
  { t: 2, short: 'Electronics', place: "Commander's Keep", name: 'Electronics', text: 'The controller flies, and the ESCs drive the motors. GPS finds the place, LoRa reports far, and the VTX sends what the camera sees.' },
  { t: 3, short: 'Power', place: 'Powder Store', name: 'Power', text: 'The battery goes far forward to balance the tail. Two motors stand on tilting mounts at the front, one at the back.' },
  { t: 4.05, short: 'Take-off', place: 'The Long Field', name: 'It flies', text: 'Three propellers lift it straight up. Then the front two tilt forward, the rear one stops, and the wings take over.' },
];
const END = 4.7, wayZ = (t) => -8 + t * 29, LOW = -9;

$('notes').innerHTML = STOPS.map((s) => `<section class="note"><p class="place">${s.place}</p><h2>${s.name}</h2><p>${s.text}</p></section>`).join('');
$('notes').lastElementChild.insertAdjacentHTML('beforeend', '<button id="again">Take it apart again</button>');
$('trail').innerHTML = STOPS.map((s) => `<button aria-label="${s.short}"><svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="7"/><path d="${WIND}"/></svg><b>${s.short}</b></button>`).join('');
const notes = [...$('notes').children], marks = [...$('trail').children];
const room = () => Math.max(1, $('track').offsetHeight - innerHeight), go = (t) => scrollTo({ top: t / END * room(), behavior: calm ? 'auto' : 'smooth' });
marks.forEach((b, i) => { b.onclick = () => go(STOPS[i].t); });
$('again').onclick = () => go(0);

const path = route($('more'), $('route'), $('scout')); $('stage').addEventListener('laid', path);
age($('stage'), $('paper'), $('edge'), $('more'));
document.querySelectorAll('[data-go]').forEach((a) => { a.onclick = (e) => { e.preventDefault(); $(a.dataset.go).scrollIntoView({ behavior: calm ? 'auto' : 'smooth' }); }; });
const art = (kind, canvas) => document.querySelectorAll(`[data-art="${kind}"]`).forEach((i) => { // a copy, no larger than it is shown
  let copy = canvas; const want = (i.offsetWidth || 300) * 2;
  do { const from = copy, k = Math.min(1, Math.max(0.5, want / from.width)); copy = document.createElement('canvas'); copy.width = from.width * k; copy.height = from.height * k; copy.getContext('2d').drawImage(from, 0, 0, copy.width, copy.height); } while (copy.width > want + 1); // by halves, which keeps lines clean
  i.querySelector('canvas')?.remove(); i.prepend(copy);
});
const show = () => { // the words of a view; the frame moves the vehicles
  view = viewNow(); document.body.dataset.view = LATER[view] ? 'later' : view; if (LATER[view]) [$('later-name').textContent, $('facts').textContent] = LATER[view];
  $('track').style.height = view === 'vayu' ? `${END * 100 + 100}vh` : ''; scrollTo(0, 0);
};
show();
start().catch((e) => { console.error(e); document.body.classList.add('still'); $('wait').textContent = 'The 3D view could not open here, so this is the written chart.'; });

async function start() {
  const renderer = new T.WebGLRenderer({ canvas: $('scene'), antialias: true, alpha: true, powerPreference: 'default' });
  renderer.setClearColor(0, 0); renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFShadowMap;
  const small = Math.min(innerWidth, screen.width) < 760;
  const [frameParts, miniParts] = await Promise.all([
    unpack(self.early?.vayu || fetch('vayu.json'), (n) => { $('wait').textContent = `Unrolling the chart, ${Math.round(n / 1e3)} of 226 kB`; }), unpack(fetch('mini.json')),
    ...['20px "Almendra SC"', '20px Fondamento', '20px Fell', 'italic 20px Fell'].map((f) => document.fonts.load(f)),
  ]);

  // ---- Stage
  const scene = new T.Scene(), camera = new T.PerspectiveCamera(30, 1, 0.5, 400), ink = new Ink(renderer), craft = new T.Group();
  scene.add(craft);
  const sun = new T.DirectionalLight('#fff', Math.PI); sun.castShadow = true; sun.shadow.mapSize.setScalar(small ? 1536 : 2048); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.02;
  sun.position.set(7, 24, 9); renderer.shadowMap.autoUpdate = false; scene.add(sun);
  const spots = STOPS.map((s) => ({ name: s.place, z: wayZ(s.t), x: wayX(wayZ(s.t)) }));
  const map = chart(spots, small ? 28 : 58, Math.min(8, renderer.capabilities.getMaxAnisotropy()), small, () => wake()), prints = gusts(-32, 150);
  creases.then(map.relief).catch(() => {});
  map.group.position.y = LOW; prints.position.y = LOW + 0.02; scene.add(map.group, prints);
  const shade = new T.Mesh(new T.PlaneGeometry(200, 200).rotateX(-Math.PI / 2), new T.ShadowMaterial({ color: '#4a2408', opacity: 0.34, depthWrite: false }));
  shade.position.y = LOW + 0.03; shade.receiveShadow = true; shade.layers.set(1); scene.add(shade);

  // ---- The airframe
  const { C } = P, paint = toon(), hull = {};
  const colour = (n) => /^(tip|rudder|aileron)|^nose$|latch/.test(n) ? C.red : /^hatch|noseTop/.test(n) ? C.sea : /^(holder|mount|rearMount|lock|horn|knob|tail)/.test(n) ? C.slate : /^(rotor|boom|lens)/.test(n) ? C.dark : C.bone;
  for (const { name, position, normal, index } of frameParts) {
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(position, 3)); g.setAttribute('normal', new T.BufferAttribute(normal, 3)); g.setIndex(new T.BufferAttribute(index, 1));
    P.tag(g, colour(name), undefined, false);
    hull[name] = new T.Mesh(g, paint); hull[name].castShadow = hull[name].receiveShadow = true;
  }

  // ---- Where each thing hangs, and when it comes home
  const items = [];
  // o: the object. home: its place. out: how far off it hangs. turn: how it is turned out there. a, b: when it moves.
  const add = (o, home, out, a, b, { turn = [0, 0, 0], big = 1, show, parent = craft, homeTurn = [0, 0, 0], mid } = {}) => {
    const holder = new T.Group().add(o); parent.add(holder);
    const it = { o: holder, inner: o, home, out: out.clone(), away: home.clone().add(out), parent, q0: new T.Quaternion().setFromEuler(new T.Euler(...turn)), q1: new T.Quaternion().setFromEuler(new T.Euler(...homeTurn)), a, b, big, show, mid, seed: items.length * 1.7 };
    const ball = new T.Box3().setFromObject(o); it.middle = ball.getCenter(V(0, 0, 0)); it.reach = ball.getSize(V(0, 0, 0)).length() * 0.36; if (big > 1) { it.middle.multiplyScalar(big); it.reach *= big; }
    items.push(it); return it;
  };
  const O = V(0, 0, 0), air = (name, x, y, z, a, b, turn, extra) => add(hull[name], O.clone(), V(x, y, z), a, b, { turn, ...extra });
  // hull sections, on one line
  air('fus3', 0, 0, 0, 0, 0.1); air('fus2', 0, 0, 1.1, 0.12, 0.5); air('fus4', 0, 0, -1.1, 0.15, 0.53); air('fus1', 0, 0, 2.3, 0.2, 0.6); air('fus5', 0, 0, -2.3, 0.23, 0.63);
  air('nose', 0, 0, 3.7, 0.3, 0.7); air('lens', 0, 0, 5.3, 0.36, 0.76); air('noseTop', 0, 1.7, 3.9, 0.38, 0.78);
  air('knob', 0, 0, -3, 0.28, 0.68); air('boom', 0, 0, -4, 0.31, 0.7); air('rearMount', 0, 1.1, -3.7, 0.36, 0.74);
  air('tail1', 0, 0, -5, 0.36, 0.74); air('tail2', 0, 0, -6, 0.4, 0.78);
  // hatches wait for the battery
  for (const [n, z, x, d] of [['F', 1.7, 0.9, 0], ['R', -1.8, -0.9, 0.04]]) { air('hatch' + n, x, 2.9, z, 3.2 + d, 3.4 + d, [0, 0, -x * 0.2]); air('latch' + n, x, 3.7, z, 3.25 + d, 3.45 + d); }
  // wings and tail
  for (const [s, k] of [['L', 1], ['R', -1]]) {
    air('wing1' + s, k * 1.7, 0, 0, 0.42, 0.8); air('wing2' + s, k * 3, 0.1, 0, 0.5, 0.88); air('wing3' + s, k * 4.4, 0.2, 0, 0.58, 0.96); air('tip' + s, k * 5.8, 0.4, 0, 0.66, 1.04);
    air('aileron' + s, k * 3.4, -0.3, -1.9, 0.72, 1.1); air('lockF' + s, k * 1, 1.5, 0.5, 0.78, 1.12); air('lockR' + s, k * 1, 1.5, -0.5, 0.8, 1.14);
    air('vtail' + s, k * 1.6, 1.4, -4.8, 0.5, 0.92); air('rudder' + s, k * 2.1, 1.9, -6.4, 0.62, 1.04); air('horn' + s, k * 1, 0.2, -5.6, 0.62, 1.02);
    air('mount' + s, k * 2.4, -1.3, 1.6, 0.7, 1.1);
  }
  // the tilting front motors, and the fixed one at the back
  const tilt = [], spin = [], bells = [];
  const tiltAt = (k) => { const g = new T.Group(); g.position.set(k * 3.08, 0.8446, 3.6422); craft.add(g); tilt.push(g); return g; };
  [['L', 1], ['R', -1], ['B', 0]].forEach(([s, k], i) => {
    const parent = k ? tiltAt(k) : craft, m = P.motor(), wait = i * 0.06, base = k ? V(0, 0.23, 0) : V(0, 0.74, -1.808);
    if (k) add(hull['holder' + s], O.clone(), V(k * 2.6, -0.2, 2.6), 2.62 + wait, 2.95 + wait, { parent });
    const far = k ? V(k * 2.8, 1.7, 2.6) : V(0, 3, -3.6);
    const show = k ? undefined : { a: 2.52, b: 2.8, c: 3.12, d: 3.4, shelf: 1, slot: 1, long: 0.74 };
    add(m.stator, base, far, 2.72 + wait, 3.05 + wait, { parent, big: 2, show, homeTurn: k ? [0, 0, 0] : [0, Math.PI, 0] });
    const bell = add(m.bell, base.clone(), far.clone().add(V(0, 0.95, 0)), 2.8 + wait, 3.12 + wait, { parent, big: 2, show }); bells.push([bell, i]);
    const r = new T.Group().add(hull['rotor' + s]); spin.push([r, m.bell, i, k]);
    add(r, k ? V(0, 0.49, 0) : V(0, 1.0036, -1.808), far.clone().add(V(0, k ? 2 : 2.2, 0)), k ? 3.12 + wait : 3.36, k ? 3.4 + wait : 3.58, { parent, turn: [0.12 * (k || 1), 0, 0.1] });
  });
  // the groups. show: comes to the reader from a to b, stays to c, is home at d. shelf and slot: which shelf, and where on
  // it. long: the length of the part.
  const labels = [], label = (it, text, dy = 1.15) => { const e = document.createElement('span'); $('tags').append(e); labels.push({ it, e, dy, text }); };
  let order = 0;
  const gear = (o, home, out, long, slot, opts = {}) => { const d = order++ * 0.022; return add(o, home, out.sub(home), 0, 0, { big: 1.9, show: { a: 1.2 + d, b: 1.62 + d, c: 2.2 + d, d: 2.5 + d, long, shelf: 0, slot }, ...opts }); };
  label(gear(P.controller(), V(0, 0.52, 1.92), V(-5.9, 4.3, 2), 0.5, 0, { big: 2.7, turn: [0.5, 0.5, 0.2] }), 'Flight controller');
  [-1, 0, 1].forEach((k) => { const it = gear(P.speedControl(), V(k * 0.27, 0.5, 1.2), V(6.7 + k * 1.25, 5.7 - k * 0.2, -1.6 + k * 0.4), 1.05, 1, { turn: [0.6, -0.3, 0.1 * k], big: 2.1, homeTurn: [0, Math.PI, 0] }); it.fan = k; if (!k) label(it, 'Speed controllers', 1.2); });
  label(gear(P.gps(), V(0, 0.92, 0.95), V(-0.9, 7.1, 0), 0.85, 2, { big: 2.7, turn: [0.7, 0.3, 0] }), 'GPS');
  label(gear(P.lora(), V(0.27, 0.62, 2.95), V(2.2, 7.6, 1), 1.42, 3, { turn: [0.6, 0.7, -0.5], big: 2.1 }), 'LoRa', 1.5);
  label(gear(P.videoSender(), V(-0.25, 0.62, 2.95), V(-3.6, 5.9, 0), 1.08, 4, { big: 2.3, turn: [0.6, 0.6, 0.2] }), 'Video transmitter', 1.6);
  label(gear(P.camera(), V(0, 0.565, 5.02), V(-3.2, 2.965, 6.62), 0.55, 5, { turn: [0.2, -0.5, 0], big: 2 }), 'Camera', 0.7);
  label(add(P.battery(), V(0, 0.48, 3.75), V(0.4, -1.9, 0.3), 0, 0, { turn: [0.1, 0.9, 0.1], big: 1.5, show: { a: 2.45, b: 2.75, c: 3, d: 3.22, long: 1.75, shelf: 1, slot: 0 } }), 'Battery', 1.2);
  for (const i of [0, 1]) label(items.find((it) => it.inner === bells[i][0].inner), 'Motor', 1);

  const clouds = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const c = P.cloud(i + 1); c.traverse((o) => { o.castShadow = false; }); c.scale.setScalar(0.42 + 0.3 * ((i * 0.37) % 1)); scene.add(c); return c; });

  // ---- The other two vehicles. Each stands in a box on the screen, as large as fits.
  const mini = P.miniRover(miniParts), vehicles = [['rover', P.mainRover(mini), 0.5], ['mini', mini, -0.55]].map(([name, o, turned]) => {
    const ball = new T.Box3().setFromObject(o), mid = ball.getCenter(V(0, 0, 0)), h = ball.getSize(V(0, 0, 0)).multiplyScalar(0.5).toArray(), g = new T.Group(); o.position.sub(mid); g.add(o); scene.add(g);
    return { name, g, h, turned };
  });
  // Where each vehicle stands: on is how much of it is there, box is left, right, top, bottom in pixels.
  const stand = { vayu: { on: 0 }, rover: { on: 0 }, mini: { on: 0 } }; let homes = {}, hub = view === 'vayu' ? 0 : 1;

  // ---- Camera. It never has a fixed distance: it backs off until the whole aircraft fits the free part of this screen.
  // t, turn, height angle, and how much further away than the closest fit
  const VIEW = [[0, 38, 27, 1], [0.2, 37, 28, 1], [0.95, 32, 38, 1], [1.25, 28, 42, 1], [1.85, 22, 44, 1], [2.4, 6, 46, 1], [2.85, -24, 34, 1], [3.35, 24, 28, 1.02], [3.75, 40, 14, 1.06], [4.15, 36, 16, 1.12], [4.7, 6, 62, 1.75]];
  const between = (rows, t) => { let i = 0; while (i < rows.length - 2 && t > rows[i + 1][0]) i++; const w = ease(span(t, rows[i][0], rows[i + 1][0])); return rows[i].map((v, k) => mix(v, rows[i + 1][k], w)); };
  let apart = []; // the corners of everything as it hangs at the start, seen from EYE
  const EYE = V(0, 0.7, 0), EYE_UP = V(0, 1, 0), tan = Math.tan(Math.PI / 12);

  // ---- Layout. Boxes in pixels: left, right, top, bottom. `free` says where the aircraft may be at each t.
  let W = 0, H = 0, slim = false, free = [], shelves = [], full = 1, sharp = 1;
  const slimQuery = matchMedia('(max-aspect-ratio: 1/1), (max-width: 760px) and (min-height: 561px)');
  const setSize = () => { const dpr = full * sharp; renderer.setPixelRatio(dpr); renderer.setSize(W, H, false); ink.size(W, H, dpr); };
  const resize = () => {
    W = $('stage').clientWidth; H = $('stage').clientHeight; slim = slimQuery.matches; camera.aspect = W / H; full = Math.min(devicePixelRatio || 1, 1.75); setSize();
    const inner = $('stage').inner, l = inner.l, r = W - inner.r, top = inner.t, floor = $('trail').offsetTop - (slim ? 30 : 34), box = (n) => ({ right: n.offsetLeft + n.offsetWidth, top: n.offsetTop });
    const stage = (i) => { const n = box(notes[i]); return slim ? [l, r, top, n.top - 14] : [n.right + 14, r, top, floor]; };
    const heroLow = $('hero').offsetTop + $('hero').offsetHeight, start = slim ? [l, r, heroLow + 14, floor - 6] : [W * 0.25, r, H * 0.13, floor];
    const s = [0, 1, 2, 3].map(stage);
    // the shelf for six small parts, and the one for the battery and a motor
    const grid = ([a, b, c, d], cols, rows) => Array.from({ length: cols * rows }, (_, i) => ({ x: a + (b - a) * (i % cols + 0.5) / cols, y: c + (d - c) * (Math.floor(i / cols) + 0.5) / rows, w: (b - a) / cols, h: (d - c) / rows }));
    let six, two; const above = box(notes[2]).top - 12;
    if (slim) { const high = s[1][3] - top, a = Math.min(high * 0.5, (r - l) / 3 * 2), b = Math.min(s[2][3] - top, 1e4) * 0.44; six = grid([l, r, top, top + a], 3, 2); s[1] = [l, r, top + a + 4, s[1][3]]; two = grid([l, r, top, top + b], 2, 1); s[2] = [l, r, top + b + 4, s[2][3]]; }
    else { const a = Math.min((floor - top) * 0.34, (r - l) / 6 * 1.2); six = grid([l, r, top, top + a], 6, 1); s[1][2] = top + a + 6; two = above - top > 130 ? grid([l, box(notes[2]).right, top, above], 2, 1) : grid([s[2][0], r, top, top + (floor - top) * 0.4], 2, 1); if (above - top <= 130) s[2][2] = top + (floor - top) * 0.42; }
    shelves = [six, two];
    free = [[0, ...start], [0.15, ...start], [0.6, ...s[0]], [1.2, ...s[0]], [1.55, ...s[1]], [2.3, ...s[1]], [2.62, ...s[2]], [3.1, ...s[2]], [3.4, ...s[3]], [4.7, ...s[3]]];
    // on a narrow screen the parts hang closer together, and higher
    for (const it of items) { it.away.copy(it.out); if (slim) it.away.multiply(q2v.set(0.62, 1.2, 0.8)); it.away.add(it.home); }
    apart = items.flatMap((it) => { const c = it.away.clone().add(it.parent.position).add(it.middle).sub(EYE).toArray(); return [1, -1].map((e) => c.map((v) => v + e * it.reach)); });
    // the boxes of the vehicles in the other views
    const wide = !slim, over = $('stage').getBoundingClientRect(), place = (id) => { const b = document.querySelector(`#choose [href="#${id}"] i`).getBoundingClientRect(); return [b.left - over.left, b.right - over.left, b.top - over.top, b.bottom - over.top]; };
    const n = box($('later')), one = wide ? [n.right + 24, r, top + 10, H - inner.b] : [l, r, top + 44, n.top - 16], [a, b, c, d] = one, low = c + (d - c) * 0.52;
    homes = { nexus: { vayu: place('vayu'), rover: place('rover'), mini: place('mini-rover') }, rover: { rover: one }, 'mini-rover': { mini: one }, together: { vayu: [a, b, c, low], rover: [a, a + (b - a) * 0.6, low, d], mini: [a + (b - a) * 0.64, b, low + (d - low) * 0.2, d] } };
    for (const g of labels) g.e.textContent = W < 1000 ? { 'Video transmitter': 'VTX', 'Speed controllers': 'ESCs', 'Flight controller': 'Controller' }[g.text] || g.text : g.text;
    for (const g of labels) { g.w = g.e.offsetWidth / 2; g.h = g.e.offsetHeight; }
  };

  const inside = items.filter((it) => it.show && it.home.y < 1 && it.o.parent === craft && !bells.some((b) => b[0] === it) && it.b < 1 && it.home.z !== 5.02 && it.home.z > 0);
  const pos = V(), q = new T.Quaternion(), want = V(), q2v = V(), side = V(), up = V(), fwd = V(), e = new T.Euler(), q2 = new T.Quaternion(), RAD = Math.PI / 180;
  resize(); new ResizeObserver(() => { resize(); wake(); }).observe($('stage')); $('stage').addEventListener('laid', () => { resize(); wake(); }); document.fonts.ready.then(resize);
  let t = scrollY / room() * END, before = 0, born = 0, turn = 0, rear = 0, now = 0, busy = 0, frames = 0, running = false, settled = false, pictured = false, seen = true, last = 0, slow = 0.016, changed = 0;
  const frame = (ms) => {
    // Full speed only while something really moves. Hanging in the air needs 24 pictures a second, flight 30, and a page left alone none.
    const goal = view === 'vayu' ? clamp(scrollY / room()) * END : 0, real = ms / 1000, moving = Math.abs(goal - t) > 4e-4 || now - born < 4.2 || !settled;
    if (moving) busy = real;
    if (real - before < (moving ? 1 / 62 : t > 3.4 ? 1 / 31 : 1 / 24.5) - 0.002) return;
    if (real - busy > (calm ? 0.5 : 25) && (pictured || view !== 'nexus') || (!seen && pictured)) { running = false; renderer.setAnimationLoop(null); return; } // nothing is drawn while the reader is further down, or gone
    const dt = Math.min(0.4, real - before); before = real; now += dt; born ||= now; t = calm ? goal : t + (goal - t) * (1 - Math.exp(-dt * 8));
    const drift = calm ? 0 : 1, early = span(t, 0.02, 0.4), open = calm ? 1 : Math.max(early, ease((now - born - 0.2) / 2)), rise = calm ? 1 : Math.max(early, ease((now - born - 0.9) / 1.7)); // scrolling finishes the unfolding

    settle(dt);
    const lift = ease(span(t, 3.55, 3.85)), lean = ease(span(t, 3.92, 4.2)), v = look(lift);
    fly(lift, lean, drift, dt);
    v.away = ease(span(t, 0.25, 0.7)) * (1 - ease(span(t, 2.45, 2.8))); // what waits for a later step leaves the sheet, so that nothing is cut off at its edge
    for (const it of items) {
      it.show ? present(it, v, drift) : slide(it, v, drift);
      if (hub) { pos.lerp(it.home, hub); q.slerp(it.q1, hub); it.o.scale.setScalar(mix(it.o.scale.x, 1, hub)); }
      if (rise < 1) { pos.y = mix(LOW + 0.4, pos.y, click(clamp(rise * 1.5 - (it.seed % 5) * 0.1))); it.o.scale.multiplyScalar(mix(0.3, 1, rise)); }
      it.o.position.copy(pos); it.o.quaternion.copy(q);
    }
    parade(v, rise, drift);
    inside.forEach((it) => { it.o.visible = t < 3.52 && hub < 0.98; }); // behind closed hatches
    moveChart(v, lean, open, early);
    aimLight(v.D);
    renderer.shadowMap.needsUpdate = moving || t > 3.4 || dt > 0.09 || frames++ % 3 === 0; // an old shadow must never fall on a part that has moved on
    pace(moving, real);
    ink.draw(scene, camera, 11);
    words(rise);
    if (!pictured && view === 'nexus' && hub === 1 && settled && now - born > 4.6) picture(v);
  };

  // Photographs the three vehicles without the chart, for the page below.
  const picture = (v) => {
    pictured = true; const hidden = [map.group, prints, shade], c = renderer.domElement, k = c.width / W; hidden.forEach((o) => { o.visible = false; }); ink.draw(scene, camera, 11);
    for (const [name, s] of Object.entries(stand)) {
      const [l, r, t0, b] = s.box, pad = 12, w = r - l + 2 * pad, h = b - t0 + 2 * pad, one = document.createElement('canvas'); one.width = w * k; one.height = h * k;
      one.getContext('2d').drawImage(c, (l - pad) * k, (t0 - pad) * k, w * k, h * k, 0, 0, w * k, h * k); art(name, cutOut(one, 26 * k));
    }
    hidden.forEach((o) => { o.visible = true; }); ink.draw(scene, camera, 11);
  };

  // Goes from one view to the next: hub is 0 when Vayu hangs apart in its own view, and 1 when it is whole.
  const settle = (dt) => {
    const w = calm ? 1 : 1 - Math.exp(-dt * 5), home = homes[view] || {}, to = view === 'vayu' ? 0 : 1; settled = Math.abs(hub - to) < 1e-3; hub = settled ? to : mix(hub, to, w);
    for (const [name, s] of Object.entries(stand)) {
      const box = home[name] || (name === 'vayu' && view !== 'vayu' ? Object.values(home)[0] : null), on = home[name] || (name === 'vayu' && view === 'vayu') ? 1 : 0;
      if (box) s.box = s.box && s.on > 0.02 ? s.box.map((n, i) => mix(n, box[i], w)) : box;
      if (Math.abs(s.on - on) > 1e-3 || (box && box.some((n, i) => Math.abs(n - s.box[i]) > 0.5))) settled = false; else s.on = on;
      s.on = mix(s.on, on, w);
    }
    craft.visible = stand.vayu.on > 0.01; craft.scale.setScalar(Math.max(0.01, stand.vayu.on));
  };

  // The rovers, close to the reader, turning a little so that they can be seen from more than one side.
  const parade = ({ D, sx, sy }, rise, drift) => {
    const near = D * 0.5, half = tan * near;
    for (const { name, g, h, turned } of vehicles) {
      const { on, box } = stand[name]; g.visible = on > 0.01 && rise > 0.02; if (!g.visible) continue;
      const a = turned + drift * 0.16 * Math.sin(now * 0.5 + turned * 4), c = Math.abs(Math.cos(a)), s = Math.abs(Math.sin(a)), wide = h[0] * c + h[2] * s, tall = h[1] * 0.92 + (h[0] * s + h[2] * c) * 0.42; // half its size as seen
      const k = Math.min((box[1] - box[0]) / W * half * camera.aspect / wide, (box[3] - box[2]) / H * half / tall) * 0.92;
      g.position.copy(camera.position).addScaledVector(fwd, -near).addScaledVector(side, ((box[0] + box[1]) / W - 1 - sx) * half * camera.aspect).addScaledVector(up, (1 - (box[2] + box[3]) / H - sy) * half + drift * 0.02 * half * Math.sin(now * 0.9 + turned));
      g.quaternion.copy(camera.quaternion).multiply(q2.setFromEuler(e.set(0.4, 0, 0))).multiply(q.setFromAxisAngle(EYE_UP, a)); g.scale.setScalar(k * on * rise);
    }
  };

  // Stands where the aircraft fits the free space, and moves its middle to the middle of that space.
  const look = (lift) => {
    const own = between(VIEW, t), space = between(free, t).slice(1), hall = stand.vayu.box || space, [x0, x1, y0, y1] = space.map((n, i) => mix(n, hall[i], hub));
    const az = mix(own[1], 34, hub), el = mix(own[2], 26, hub), back = own[3], a = az * RAD, h = el * RAD, gathered = Math.max(hub, ease(span(t, 0.3, 1.1)));
    fwd.set(Math.sin(a) * Math.cos(h), Math.sin(h), Math.cos(a) * Math.cos(h)); side.set(Math.cos(a), 0, -Math.sin(a)); up.crossVectors(fwd, side);
    const axes = { fwd: fwd.toArray(), side: side.toArray(), up: up.toArray() }, rx = (x1 - x0) / W, ry = (y1 - y0) / H;
    const both = (f) => { const all = f(WHOLE); if (gathered === 1) return all; const loose = f(apart); return all.map((n, i) => mix(loose[i], n, gathered)); };
    const D = both((points) => [fit(points, axes, tan, camera.aspect, rx, ry)])[0] * back, [mx, my] = both((points) => measure(points, axes, tan, camera.aspect, D));
    const sx = (x0 + x1) / W - 1 - mx, sy = 1 - (y0 + y1) / H - my;
    pos.copy(EYE); pos.y += lift * 2.2; camera.position.copy(pos).addScaledVector(fwd, D); camera.lookAt(pos); camera.setViewOffset(W, H, -sx * W / 2, sy * H / 2, W, H); camera.updateMatrixWorld();
    return { D, a, el, sx, sy };
  };

  const fly = (lift, lean, drift, dt) => {
    const hum = drift * lift, speed = dt * drift * (26 * span(t, 3.45, 3.65) + 7 * hub);
    craft.position.set(0, lift * 2.2 + hum * 0.12 * Math.sin(now * 1.7), 0); craft.rotation.set(lean * 0.05 + hum * 0.015 * Math.sin(now * 1.1), 0, hum * 0.03 * Math.sin(now * 1.3));
    tilt.forEach((g) => { g.rotation.x = lean * Math.PI / 2; });
    turn += speed; rear += speed * (1 - lean); // the rear motor only lifts: it stops once the front two face forward
    const shown = t > 2.5 && t < 3.4 ? now * 0.9 * drift * (1 - span(t, 3.2, 3.4)) : 0;
    for (const [r, bell, , k] of spin) { r.rotation.y = k ? turn * k : rear; bell.rotation.y = r.rotation.y + shown; }
  };

  // Both of these leave the place in pos and the turn in q. A part that slides goes straight from where it hangs to its place.
  const slide = (it, v, drift) => {
    const w = click(span(t, it.a, it.b)), loose = 1 - clamp(w);
    pos.lerpVectors(it.away, it.home, w); q.slerpQuaternions(it.q0, it.q1, 1 - loose); it.o.scale.setScalar(mix(1, it.big, loose));
    if (!loose) return;
    if (it.a > 1.2) it.o.scale.multiplyScalar(1.001 - v.away);
    pos.y += drift * loose * 0.1 * Math.sin(now * 0.9 + it.seed); q2.setFromEuler(e.set(drift * loose * 0.05 * Math.sin(now * 0.7 + it.seed), drift * loose * 0.06 * Math.sin(now * 0.5 + it.seed * 2), 0)); q.multiply(q2);
  };
  // A part that is presented first comes to its place on the shelf, close to the reader.
  const present = (it, { D, a, el, sx, sy, away }, drift) => {
    const { a: a0, b, c, d, long, shelf, slot } = it.show, come = ease(span(t, a0, b)), home = click(span(t, c, d)), settled = clamp(home), hold = span(t, a0, d), isMotor = it.b > 2;
    const near = D * 0.5, half = tan * near, cell = shelves[shelf][slot], room = Math.min(cell.w * 0.94, cell.h - 30) / H * 2 * half, big = room / long; // the size it needs to fill its place
    want.copy(camera.position).addScaledVector(fwd, -near).addScaledVector(side, (cell.x / W * 2 - 1 - sx) * half * camera.aspect + (it.fan || 0) * big * 0.34).addScaledVector(up, (1 - (cell.y - 13) / H * 2 - sy) * half);
    pos.copy(it.away); pos.y += drift * (1 - come) * 0.12 * Math.sin(now * 0.8 + it.seed); q.copy(it.q0);
    if (isMotor) { // the bell lifts off to show the copper
      want.addScaledVector(up, it === bells[2][0] ? big * (0.06 + 0.2 * ease(span(t, 2.72, 2.9)) * (1 - ease(span(t, 3.02, 3.14)))) : -big * 0.16);
      q2.setFromEuler(e.set(0, a + (hold - 0.5) * 1.5, 0));
    } else {
      q.multiply(q2.setFromEuler(e.set(0, drift * (1 - come) * 0.25 * Math.sin(now * 0.35 + it.seed), 0)));
      q2.setFromEuler(e.set((el + 22) * RAD * 0.25 + 0.42, a + (hold - 0.5) * 1.5 + (it.fan || 0) * 0.06, 0));
    }
    pos.lerp(want, come).lerp(it.home, home); pos.y += Math.sin(Math.PI * settled) * 0.7; q.slerp(q2, come).slerp(it.q1, settled); it.o.scale.setScalar(mix(mix(it.big * (1.001 - away), big, come), 1, settled));
    it.come = come * (1 - clamp(home * 2.5)); it.drop = room * 0.5;
  };

  const moveChart = ({ D, a, el }, lean, open, early) => {
    const z = wayZ(t), x = wayX(z), k = map.uniforms, p = prints.material.uniforms, fade = Math.max(mix(52, 110, ease(span(t, 4.25, 4.7))), D * 1.55), after = (from, long) => (calm ? 1 : Math.max(early, ease((now - born - from) / long)));
    k.uShift.value.set(x, z); p.uShift.value.set(x, z); k.uFade.value = p.uFade.value = fade;
    k.uTime.value = calm ? 0 : now; k.uYaw.value = a * 0.8; k.uStand.value = (90 - el * 0.5) * RAD;
    k.uMist.value = mix(0.6, 0.48, hub) * after(2.6, 1.4) * (1 - ease(span(t, 0.05, 0.55))) + 0.46 * ease(span(t, 1.3, 1.7)) * (1 - ease(span(t, 3.2, 3.6))); // the chart steps back while the parts are the subject
    k.uUp.value = after(1.9, 1.1); k.uFold.value = (1 - open) * 1.32; p.uGo.value = open < 1 ? -99 : z + 1.4 + lean * 2;
    map.sheets.forEach((m) => { m.visible = m.userData.ready && z + fade > m.userData.from && z - fade < m.userData.to; }); // what is out of sight costs nothing
    const puff = ease(span(t, 3.5, 3.8)) * (1 - ease(span(t, 4.35, 4.5))); // clouds form above the chart, never through it
    clouds.forEach((c, i) => { c.visible = puff > 0; c.scale.setScalar((0.42 + 0.3 * ((i * 0.37) % 1)) * puff || 1); c.position.set((i % 2 ? 1 : -1) * (9 + (i * 3.1) % 9), [-3.5, 1, -4.5, 4][i % 4], 12 - (i * 9.7 + (t - 3.7) * 60 + (calm ? 0 : now * 2.4)) % 78);
      if (!puff) return; // a cloud is gone before it meets the edge of the sheet
      const { l, r, t: hi, b } = $('stage').inner; q2v.copy(c.position).project(camera); const x = (q2v.x + 1) / 2 * W, y = (1 - q2v.y) / 2 * H, wide = 2.6 / camera.position.distanceTo(c.position) / tan * H / 2;
      c.scale.multiplyScalar(Math.max(0.001, ease(span(Math.min(x - l, W - r - x, y - hi, H - b - y), wide * 0.4, wide * 1.3)))); });
  };

  const aimLight = (D) => { // no wider than the view, so that shadows stay sharp
    const reach = Math.min(34, D * 0.62), c = sun.shadow.camera; if (Math.abs(c.right - reach) < 0.3) return;
    c.left = c.bottom = -reach; c.right = c.top = reach; c.near = 1; c.far = 70; c.updateProjectionMatrix();
  };

  // A slow device draws fewer pixels while things move, and gets every pixel back as soon as they rest.
  const pace = (moving, real) => {
    if (moving && last) slow = mix(slow, Math.min(0.06, real - last), 0.1);
    last = moving ? real : 0;
    if (moving && slow > 0.024 && sharp > 0.6 && real - changed > 0.6) { sharp *= 0.8; changed = real; setSize(); }
    if (!moving && sharp < 1 && real - busy > 0.25) { sharp = 1; slow = 0.016; setSize(); }
  };

  const words = (rise) => {
    const start = 1 - span(t, 0.06, 0.3), named = clamp(rise * 4 - 3) * (1 - span(t, 0.04, 0.2)) * clamp(1 - hub * 5); $('hero').style.opacity = start; $('hero').style.visibility = start ? 'visible' : 'hidden';
    const at = STOPS.findLastIndex((p) => t > p.t - 0.47);
    notes.forEach((n, i) => n.classList.toggle('on', Math.abs(t - STOPS[i].t) < 0.47 || (i === 3 && t > 3.6)));
    marks.forEach((b, i) => { b.classList.toggle('been', i <= at); i === at ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'); });
    for (const { it, e: tag, dy, w, h } of labels) {
      const near = it.show && it.come > 0.9 ? (it.come - 0.9) * 10 : 0, shown = Math.max(named, near); tag.style.opacity = shown; tag.style.visibility = shown ? 'visible' : 'hidden';
      if (shown) { const { l, r, t: hi, b } = $('stage').inner; it.o.getWorldPosition(pos); pos.addScaledVector(up, near ? -it.drop : -dy * (slim ? 1.2 : 1)).project(camera); tag.style.transform = `translate(${Math.max(l, Math.min(W - r - 2 * w, (pos.x + 1) / 2 * W - w))}px,${Math.max(hi, Math.min(H - b - h, (1 - pos.y) / 2 * H))}px)`; }
    }
  };

  const wake = () => { busy = performance.now() / 1000; if (!running && seen) { running = true; before = busy - 0.03; renderer.setAnimationLoop(frame); } };
  for (const n of ['scroll', 'pointermove', 'pointerdown', 'keydown', 'resize', 'focus']) addEventListener(n, wake, { passive: true });
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) wake(); }).observe($('stage'));
  setTimeout(() => { for (const i of document.querySelectorAll('[data-art]')) if (!stand[i.dataset.art]) i.prepend(card(i.dataset.art, 360)); }, 600);
  addEventListener('hashchange', () => { show(); resize(); wake(); });
  wake();
  $('wait').remove();
}
