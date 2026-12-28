// The camera has no fixed distance. It stands back until a set of points fits a share of the picture.
// Points and axes are [x, y, z]; the camera looks at the origin along -fwd. tan: half the picture's height at distance 1.
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

// Where the points land at distance D: middle x and y, then half width and half height. The picture runs from -1 to 1.
export function measure(points, { side, up, fwd }, tan, aspect, D) {
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  for (const p of points) {
    const k = 1 / ((D - dot(p, fwd)) * tan), x = dot(p, side) * k / aspect, y = dot(p, up) * k;
    x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
  }
  return [(x0 + x1) / 2, (y0 + y1) / 2, (x1 - x0) / 2, (y1 - y0) / 2];
}

// The distance at which they fit a share (rx, ry) of the picture.
export function fit(points, axes, tan, aspect, rx, ry) {
  let D = 40;
  for (let i = 0; i < 8; i++) { const [, , x, y] = measure(points, axes, tan, aspect, D); D = Math.max(16, D * Math.max(x / rx, y / ry)); }
  return D;
}

// The outermost points of the finished aircraft with its propellers, 1 = 100 mm, seen from the point the camera looks at.
export const WHOLE = [[6.7, 0.4, 1.6], [6.7, 0.1, 0.75], [5.8, 0.2, 2.4], [0, -0.1, 5.3], [0, 0.6, 3.4], [2.25, 1.5, -5.25], [2, 1.3, -4.4], [0, -0.4, -5.3], [4.35, 0.7, 3.6], [3.1, 0.7, 4.9], [3.1, -1.1, 4.2], [3.1, 1.4, 4.2], [0, 0.4, -3.1]]
  .flatMap(([x, y, z]) => (x ? [[x, y, z], [-x, y, z]] : [[x, y, z]]));
