// The red route from the vehicles down the whole page. It runs in the left lane beside the headings, swings between the two
// columns of a `.trek`, and a small Vayu flies along it as the reader scrolls.
export function route(more, svg, scout) {
  let spots = [];
  const draw = () => {
    if (!more.offsetHeight) return;
    const box = more.getBoundingClientRect(), at = (e) => { const b = e.getBoundingClientRect(); return { l: b.left - box.left, r: b.right - box.left, t: b.top - box.top, b: b.bottom - box.top }; };
    const W = box.width, one = matchMedia('(max-width: 820px)').matches, points = [[W / 2, -30]];
    for (const leg of more.querySelectorAll('.leg')) {
      if (!leg.offsetHeight) continue; // belongs to the other page
      const h = at(leg.querySelector('h2')), g = at(leg), lane = g.l + (one ? 9 : 34), trek = one ? null : leg.querySelector('.trek');
      points.push([lane, h.t + 6]);
      if (!trek) { for (let y = h.t + 190, i = 0; y < g.b - 60; y += 210, i++) points.push([lane + (i % 2 ? -1 : 1) * (one ? 4 : 15), y]); continue; }
      const mid = (g.l + g.r) / 2, top = at(trek).t; points.push([lane - 6, top - 128], [lane + 60, top - 74], [mid - 70, top - 50]);
      [...trek.children].forEach((s, i) => { const b = at(s); points.push([mid + (i % 2 ? 1 : -1) * 34, (b.t + b.b) / 2]); });
    }
    const end = at([...more.querySelectorAll('footer a')].find((a) => a.offsetHeight)), x = points.at(-1)[0]; points.push([x, end.t - 62], [(x + W / 2) / 2, end.t - 34], [W / 2, end.t]);
    // a smooth line through all points (Catmull-Rom)
    let d = `M${points[0]}`; for (let i = 0; i < points.length - 1; i++) { const [a, b, c, e] = [points[i - 1] || points[i], points[i], points[i + 1], points[i + 2] || points[i + 1]]; d += `C${b[0] + (c[0] - a[0]) / 7},${b[1] + (c[1] - a[1]) / 7} ${c[0] - (e[0] - b[0]) / 7},${c[1] - (e[1] - b[1]) / 7} ${c}`; }
    svg.setAttribute('viewBox', `0 0 ${W} ${more.offsetHeight}`); svg.querySelectorAll('path').forEach((p) => p.setAttribute('d', d));
    const p = svg.querySelector('path'), long = p.getTotalLength(); spots = Array.from({ length: 401 }, (_, i) => p.getPointAtLength(long * i / 400)); fly();
  };
  const fly = () => {
    if (!spots.length || !more.offsetHeight) return;
    const y = innerHeight * 0.46 - more.getBoundingClientRect().top, i = Math.max(1, spots.findIndex((s) => s.y >= y)), s = y > spots.at(-1).y ? spots.at(-1) : spots[i];
    scout.style.transform = `translate(${s.x}px,${s.y}px) translate(-50%,-50%) rotate(${Math.max(-16, Math.min(16, (spots[Math.min(400, i + 4)].x - s.x) * 0.5))}deg)`; scout.style.opacity = y > 40 ? 1 : 0;
  };
  addEventListener('scroll', fly, { passive: true });
  return draw;
}
