// Dusk sky: plum top, ember horizon, stars, and a cratered moon.
// The moon is a pale disc with round craters only — never a triangle,
// so it can never read as a play button.
import { PALETTE, MOON } from "./tokens.js";

export const MOON_CRATERS = [
  { dx: -16, dy: -18, r: 8 },
  { dx: 12, dy: -24, r: 6 },
  { dx: 18, dy: 6, r: 9 },
  { dx: -8, dy: 14, r: 6 },
  { dx: -24, dy: 4, r: 5 },
];
export function drawSky(ctx, moonCenter) {
  const sky = ctx.createLinearGradient(0, 0, 0, 102);
  sky.addColorStop(0, PALETTE.skyTop);
  sky.addColorStop(0.62, PALETTE.skyMid);
  sky.addColorStop(1, PALETTE.horizon);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1280, 102);
  ctx.fillStyle = "rgba(255,244,214,0.85)";
  const starSpots = [
    [60, 22], [150, 48], [240, 18], [330, 40], [700, 26], [790, 52],
    [880, 20], [980, 44], [1080, 24], [1180, 50], [640, 66], [420, 30],
  ];
  for (const spot of starSpots) {
    ctx.beginPath();
    ctx.arc(spot[0], spot[1], 1.6, 0, Math.PI * 2);
    ctx.fill();
  }
  drawMoon(ctx, moonCenter.x, moonCenter.y, MOON.r);
}
export function drawMoon(ctx, cx, cy, radius) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.moon;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = PALETTE.sailShade;
  ctx.stroke();
  ctx.fillStyle = PALETTE.crater;
  for (const crater of MOON_CRATERS) {
    ctx.beginPath();
    ctx.arc(cx + crater.dx, cy + crater.dy, crater.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
