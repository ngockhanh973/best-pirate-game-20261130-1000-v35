// Small geometry helpers shared by arcs, ship and compass.
export function rotatePoint(px, py, angleDeg) {
  const rad = (angleDeg * Math.PI) / 180;
  const cosA = Math.cos(rad);
  const sinA = Math.sin(rad);
  return [px * cosA - py * sinA, px * sinA + py * cosA];
}
export function bearingAngle(bearing) {
  // Bearing string -> canvas angle (degrees, 0 = east, clockwise positive).
  const table = { N: -90, NE: -45, E: 0, SE: 45, S: 90, SW: 135, W: 180, NW: -135 };
  return table[bearing] ?? 0;
}
export function distance(ax, ay, bx, by) {
  return Math.hypot(bx - ax, by - ay);
}
export function quadPoint(p0, ctrl, p2, t) {
  const invT = 1 - t;
  return [
    invT * invT * p0[0] + 2 * invT * t * ctrl[0] + t * t * p2[0],
    invT * invT * p0[1] + 2 * invT * t * ctrl[1] + t * t * p2[1],
  ];
}
export function cubicPoint(p0, c1, c2, p3, t) {
  const invT = 1 - t;
  return [
    invT * invT * invT * p0[0] + 3 * invT * invT * t * c1[0] + 3 * invT * t * t * c2[0] + t * t * t * p3[0],
    invT * invT * invT * p0[1] + 3 * invT * invT * t * c1[1] + 3 * invT * t * t * c2[1] + t * t * t * p3[1],
  ];
}
export function sagittaOfCubic(p0, c1, c2, p3) {
  // Max perpendicular distance from the chord, sampled finely.
  const dx = p3[0] - p0[0];
  const dy = p3[1] - p0[1];
  const chordLen = Math.hypot(dx, dy);
  let peak = 0;
  let peakY = p0[1];
  for (let idx = 0; idx <= 100; idx += 1) {
    const pt = cubicPoint(p0, c1, c2, p3, idx / 100);
    const cross = Math.abs(dx * (pt[1] - p0[1]) - dy * (pt[0] - p0[0])) / chordLen;
    if (cross > peak) { peak = cross; peakY = pt[1]; }
  }
  return { sagitta: peak, peakY };
}
