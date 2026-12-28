// The old sheet: one long crumpled parchment on a wooden table. It is drawn once per size, so it costs nothing while the
// page moves. The chart and the story below it are two windows on the same sheet, so its edge runs through both.
const maker = (seed) => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

// Smooth noise from a table, about -1 to 1.
const table = (() => { const r = maker(77); return Float32Array.from({ length: 65536 }, () => r() * 2 - 1); })();
function noise(x, y) {
  const i = Math.floor(x), j = Math.floor(y), f = x - i, g = y - j, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g), a = i & 255, b = (i + 1) & 255, c = (j & 255) << 8, d = ((j + 1) & 255) << 8;
  return (table[a + c] * (1 - u) + table[b + c] * u) * (1 - v) + (table[a + d] * (1 - u) + table[b + d] * u) * v;
}
const cloudy = (x, y) => noise(x, y) * 0.55 + noise(x * 2.1 + 9, y * 2.1) * 0.28 + noise(x * 4.3, y * 4.3 + 5) * 0.17;

// relief: the light on a real creased paper, as grey values (128 is flat). Until it has loaded the sheet is smooth.
// from: where this piece starts when it is a part of the long sheet, whose first piece is `view` high. The creases repeat
// without a seam, and stains fade out where two pieces meet.
function sheet(canvas, W, H, relief, open, from = 0, view = H) {
  const k = Math.min(1, Math.sqrt(1.6e6 / (W * H))), w = canvas.width = Math.round(W * k), h = canvas.height = Math.round(H * k), c = canvas.getContext('2d', { willReadFrequently: true }), rnd = maker(20261), unit = 1 / (620 * k);
  let grey = null;
  if (relief) { const side = Math.max(W, view) * 1.04 * k, top = (view * k - side) * 0.35 - from * k; for (let y = top % side - side; y < h; y += side) c.drawImage(relief, (w - side) * 0.5, y, side, side); grey = c.getImageData(0, 0, w, h).data; }
  const image = c.createImageData(w, h), px = image.data;
  for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) {
    const near = open ? Math.min(1, Math.min(h - y, from ? y : h) / (240 * k)) : 1, X = x * unit, Y = (y + from * k) * unit, lean = grey ? grey[i * 4] / 128 - 1 : 0;
    const age = cloudy(X * 1.3 + 20, Y * 1.3), tide = cloudy(X * 0.75 + 60, Y * 0.75 + 7) + 0.05 * noise(X * 14, Y * 14), wet = Math.max(0, Math.min(1, (tide - 0.24) * 9)), rim = Math.exp(-(((tide - 0.25) * 34) ** 2));
    const swell = near * 0.05 * cloudy(X * 1.1 + 5, Y * 1.1 + 30), light = lean * (lean < 0 ? 0.13 : 0.1) + swell; // the sheet does not lie quite flat either
    const u = x / w - 0.48, v = open ? 0 : y / h - 0.42, far = Math.min(1, (u * u + v * v) * 2.3), dirt = Math.max(0, -lean - 0.25) * 0.2; // dirt gathers in the creases
    const dark = far * 0.5 + near * (age * 0.2 + wet * 0.1 + rim * 0.16) + dirt, m = 1 + light + (rnd() - 0.5) * 0.045 + 0.012 * noise(x * 0.9, y * 0.16);
    px[i * 4] = (236 - 48 * dark) * m; px[i * 4 + 1] = (214 - 62 * dark) * m; px[i * 4 + 2] = (167 - 74 * dark) * m; px[i * 4 + 3] = 255;
  }
  c.putImageData(image, 0, 0); c.scale(k, k);
  for (let i = 0; i < W * H / 9000; i++) { const x = rnd() * W, y = rnd() * H; if (cloudy(x * 0.006 + 90, y * 0.006) < 0.05) continue; c.fillStyle = `rgba(98,52,18,${0.08 + rnd() * 0.2})`; c.beginPath(); c.ellipse(x, y, 0.5 + rnd() * rnd() * 2.6, 0.5 + rnd() * rnd() * 2, rnd() * 3, 0, 7); c.fill(); }
}

// The table: six old oiled planks. The picture repeats downwards, at the gap between two planks.
let wood = null;
function planks(W, s) {
  if (wood?.width === W) return wood;
  const wide = 172 * s, H = Math.round(6 * wide), canvas = wood = document.createElement('canvas'); canvas.width = W; canvas.height = H;
  const c = canvas.getContext('2d'), image = c.createImageData(W, H), p = image.data, knots = [0.2, 0.63, 0.985, 0.01, 0.84, 0.4];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const X = x / s, Y = y / s, n = Math.min(5, Math.floor(Y / 172)), in1 = Y - n * 172, o = n * 53.7; // which plank, and where on it
    const dx = (x - knots[n] * W) / s / 2.1, dy = in1 - 70 - 30 * noise(n * 7.3, 2), d = Math.sqrt(dx * dx + dy * dy), knot = Math.exp(-((d / 8.5) ** 2));
    const line = Y + 15 * noise(X * 0.0032 + o, Y * 0.011) + 5 * noise(X * 0.011 + o, Y * 0.03) + (dy > 0 ? 1 : -1) * 26 * Math.exp(-d / 24);
    const rings = 0.5 + 0.5 * Math.sin(line * 0.42 + 2.4 * noise(X * 0.002 + o, line * 0.05)), streak = noise(X * 0.007 + o, line * 0.55), pore = Math.max(0, noise(X * 0.03 + o, line * 1.7) - 0.28);
    const tone = 0.5 + 0.17 * (rings - 0.5) + 0.2 * streak + 0.17 * noise(o, 4.2) + 0.1 * noise(X * 0.004, Y * 0.01) - pore * 0.55 - knot * 0.5;
    const gap = Math.min(in1, 172 - in1), seam = gap < 1.6 ? 0.42 : gap < 4 && in1 < 20 ? 1.13 : gap < 7 ? 0.9 : 1, t = Math.max(0, Math.min(1, tone)), i = (y * W + x) * 4;
    p[i] = (82 + 104 * t) * seam; p[i + 1] = (47 + 78 * t) * seam; p[i + 2] = (23 + 49 * t) * seam; p[i + 3] = 255;
  }
  c.putImageData(image, 0, 0);
  return canvas;
}

// From a to b with ever smaller breaks. rough: 0 is a clean old cut, 0.2 is a violent tear.
function tear(line, rnd, a, b, rough) {
  const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy); if (l < 2.4) { line.push(b); return; }
  const m = 0.35 + rnd() * 0.3, o = (rnd() + rnd() - 1) * l * rough, p = [a[0] + dx * m - dy / l * o, a[1] + dy * m + dx / l * o], next = rough * (l > 60 ? 0.95 : 1.06);
  tear(line, rnd, a, p, next); tear(line, rnd, p, b, next);
}

// The outline of a sheet of W by H, the largest box that no tear reaches (l, r, t, b in from each side, and rip: the top
// once more, below its rip), and what `paint` needs. H can be the length of the whole page.
function outline(W, H, view) {
  const rnd = maker(90210), s = W < 760 ? 0.5 : 1;
  const line = [], ripped = []; // clockwise, and which stretches of it are rips
  const jag = (a, b, rough) => tear(line, rnd, a, b, rough);
  const at = (side, along, deep) => side === 0 ? [along, deep] : side === 1 ? [W - deep, along] : side === 2 ? [W - along, H - deep] : [deep, H - along];
  const rips = { 0: [[0.71 * W, 78, 13]], 1: [], 2: [], 3: [] }, bites = { 0: [0.47 * W], 1: [], 2: [0.36 * W], 3: [] }, corners = [[14, 11], [62, 38], [22, 30], [34, 52]];
  for (let y = 0.4 * view, i = 0; y < H - 160; y += view * (0.62 + 0.5 * rnd()), i++) { rips[i % 2 ? 3 : 1].push([i % 2 ? H - y : y, 38 + rnd() * 20, 8]); bites[i % 2 ? 1 : 3].push(i % 2 ? y : H - y); } // now and then, down both sides
  let from = at(0, corners[0][0] * s, corners[0][1] * s); line.push(from);
  const to = (p, rough) => { jag(from, p, rough); from = p; };
  for (let side = 0; side < 4; side++) {
    const long = side % 2 ? H : W, end = long - corners[(side + 1) % 4][side % 2 ? 1 : 0] * s, stops = [];
    for (let x = 60 * s; x < end - 40 * s; x += (45 + rnd() * rnd() * 330) * s) stops.push({ x, deep: (5 + rnd() * rnd() * 17) * s });
    for (const x of bites[side]) { const deep = 20 + rnd() * 9; stops.push({ x: x - 34 * s, deep: 8 * s }, { x: x - 8 * s, deep: deep * s, rough: 0.2 }, { x: x + 31 * s, deep: deep * 0.7 * s, rough: 0.2 }, { x: x + 52 * s, deep: 7 * s, rough: 0.2 }); }
    for (const [x, deep, wide] of rips[side]) stops.push({ x, rip: deep * s, wide: wide * s });
    stops.sort((a, b) => a.x - b.x);
    for (const p of stops) {
      if (!p.rip) { to(at(side, p.x, p.deep), p.rough || [0.025, 0.05, 0.09, 0.14][rnd() * 4 | 0]); continue; }
      const way = []; let x = p.x, drift = (rnd() - 0.5) * 0.9; // a rip wanders inwards, and its two lips do not quite match
      for (let d = 7 * s; d < p.rip; d += 9 * s) { way.push([x, d]); drift += (rnd() - 0.5) * 0.9; x += drift * 5 * s; }
      const first = line.length, gape = (i) => p.wide * (1 - i / way.length) ** 0.8 * (0.8 + rnd() * 0.4);
      way.forEach(([a, d], i) => to(at(side, a - gape(i), d), 0.1)); to(at(side, x, p.rip), 0.1); way.reverse().forEach(([a, d], i) => to(at(side, a + gape(way.length - 1 - i), d), 0.1)); ripped.push([first, line.length]);
    }
    const next = (side + 1) % 4, q = corners[next]; to(at(side, end, q[side % 2 ? 0 : 1] * s), 0.09); if (next) to(at(next, q[next % 2 ? 1 : 0] * s, q[next % 2 ? 0 : 1] * s), 0.17); else to(line[0], 0.06);
  }
  const free = W < 760 ? 7 : Math.min(30, W * 0.02); line.forEach((p) => { p[0] = free + p[0] * (1 - 2 * free / W); p[1] = free + p[1] * (1 - 2 * free / H); }); // leave some of the table in sight
  // The largest box that no tear reaches: left, right, top, bottom, and the top once more below its rip.
  const inner = { l: 0, r: 0, t: 0, b: 0, rip: 0 }, pad = 14 * Math.max(0.7, s);
  line.forEach(([x, y], i) => {
    const rip = ripped.some(([a, b]) => i >= a && i < b), near = Math.min(x, W - x, y, H - y);
    if (near === x) inner.l = Math.max(inner.l, x); else if (near === W - x) inner.r = Math.max(inner.r, W - x); else if (near === H - y) inner.b = Math.max(inner.b, H - y); else { inner.rip = Math.max(inner.rip, y); if (!rip) inner.t = Math.max(inner.t, y); }
  });
  for (const k in inner) inner[k] = Math.ceil(inner[k] + pad);
  return { line, inner, s, W, H };
}

// Draws one window of the edge, w by h at (x0, y0) of the sheet: aged rim, torn fibre, table and shadow. The sheet itself stays clear.
function paint(canvas, { line, s, W, H }, x0, y0, w, h) {
  const k = Math.min(2, devicePixelRatio || 1), c = canvas.getContext('2d'), rnd = maker(77);
  canvas.width = w * k; canvas.height = h * k; c.scale(k, k); c.translate(-x0, -y0); c.lineJoin = 'round';
  const path = (points) => { const p = new Path2D(); points.forEach((q, i) => (i ? p.lineTo(...q) : p.moveTo(...q))); p.closePath(); return p; }, edge = path(line);
  // Where the sheet tore, its upper layer came off and pale fibre shows: wide in places, nothing in others.
  const ply = path(line.map(([x, y], i) => { const a = line[(i - 4 + line.length) % line.length], b = line[(i + 4) % line.length], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, wide = Math.max(0.5, (noise(i * 0.021, 3) * 9 + noise(i * 0.11, 8) * 4 + noise(i * 0.5, 1) * 1.6 + 2.2)) * s; return [x - dy / l * wide, y + dx / l * wide]; }));
  const beyond = (p) => { const o = new Path2D(); o.rect(-300, -300, W + 600, H + 600); o.addPath(p); return o; };
  c.save(); c.clip(edge); // brown with age towards the edge
  for (const [size, a] of [[80, 0.26], [22, 0.28]]) { c.shadowColor = `rgba(120,72,30,${a})`; c.shadowBlur = size * s * k; c.fillStyle = '#7a4a20'; c.fill(beyond(edge), 'evenodd'); }
  c.shadowColor = 'rgba(96,56,22,.45)'; c.shadowBlur = 3 * k; c.fillStyle = '#efdcb1'; c.fill(beyond(ply), 'evenodd');
  c.shadowColor = 'transparent';
  for (const [x, y] of line) if (rnd() > 0.62 && y > y0 - 9 && y < y0 + h + 9) { c.strokeStyle = rnd() > 0.5 ? 'rgba(255,248,226,.8)' : 'rgba(150,100,52,.4)'; c.lineWidth = 0.6; c.beginPath(); c.moveTo(x, y); c.lineTo(x + (rnd() - 0.5) * 9 * s, y + (rnd() - 0.5) * 9 * s); c.stroke(); }
  c.restore();
  c.save(); c.clip(beyond(edge), 'evenodd'); c.fillStyle = c.createPattern(planks(W, s), 'repeat'); c.fillRect(x0, y0, w, h); c.restore();
  c.save(); c.clip(beyond(edge), 'evenodd'); c.shadowColor = 'rgba(34,16,5,.7)'; c.shadowBlur = 13 * s * k; c.shadowOffsetX = 3 * s * k; c.shadowOffsetY = 6 * s * k; c.fillStyle = '#6b4622'; c.fill(edge); c.restore();
  c.strokeStyle = 'rgba(92,56,24,.6)'; c.lineWidth = 0.8; c.stroke(edge);
}

// The light on a real creased paper. Loaded as a blob, since a sandboxed page may not read the pixels of an ordinary image.
export const creases = (self.early?.creases || fetch('creases.webp')).then((r) => r.blob()).then(createImageBitmap);

// Lays the sheet under the stage and under the page below it, `more`. Everything on it is placed with the --l, --r, --t, --b
// that this sets, so nothing ever leaves the parchment. Tells the stage with 'laid'.
// Returns the function that lays it, for a page that has just changed.
export function age(stage, paper, edge, more) {
  let size = '', wait, relief = null, below = [], tile = '';
  const draw = () => {
    const W = stage.clientWidth, H = stage.clientHeight, rest = more.offsetHeight, now = [W, H, rest].join(); if (now === size || !W) return; size = now;
    const torn = outline(W, H + rest, H), side = Math.ceil(Math.max(torn.inner.l, torn.inner.r) + 60 * torn.s), foot = 150;
    if (rest) torn.inner.b = 12;
    for (const [k, v] of Object.entries(stage.inner = torn.inner)) document.documentElement.style.setProperty(`--${k}`, `${v}px`);
    sheet(paper, W, H, relief, rest > 0); paint(edge, torn, 0, 0, W, H);
    below.forEach((c) => c.remove()); below = [];
    const strip = (x, y, w, h) => { const c = document.createElement('canvas'); c.className = 'edge'; c.style.cssText = `left:${x}px;top:${y - H}px;width:${w}px;height:${h}px`; paint(c, torn, x, y, w, h); more.append(c); below.push(c); };
    if (rest) { for (let y = H; y < H + rest - foot; y += 2000) { const h = Math.min(2000, H + rest - foot - y); strip(0, y, side, h); strip(W - side, y, side, h); } strip(0, H + rest - foot, W, foot); spread(); }
    stage.dispatchEvent(new Event('laid'));
  };
  const spread = () => { const W = stage.clientWidth, H = stage.clientHeight, two = document.createElement('canvas'); sheet(two, W, Math.max(W, H) * 1.04, relief, true, H, H); two.toBlob((b) => { URL.revokeObjectURL(tile); tile = URL.createObjectURL(b); more.style.setProperty('--parchment', `url(${tile})`); }, 'image/jpeg', 0.86); };
  const watch = new ResizeObserver(() => { clearTimeout(wait); wait = setTimeout(draw, 140); }); watch.observe(stage); watch.observe(more);
  creases.then((picture) => { relief = picture; sheet(paper, stage.clientWidth, stage.clientHeight, relief, more.offsetHeight > 0); if (more.offsetHeight) spread(); }).catch((e) => console.warn('creases.webp', e));
  return draw;
}
