// Cannon arcs and target rings. Shot 1 draws ONLY the red arc; shot 3
// draws the gold AFTER arc (thick, sagging) plus the red BEFORE arc high
// above it, separated by >=70px vertically.
import { PALETTE, RINGS, TARGET_X, SHIP_SPOT } from "./tokens.js";
import { rotatePoint } from "./geometry.js";

export function muzzlePoint(shotNum) {
  const spot = shotNum === 3 ? SHIP_SPOT.shot3 : SHIP_SPOT.shot1;
  const heel = shotNum === 3 ? 9 : 14;
  const local = rotatePoint(220, 20, heel);
  return [spot.x + local[0], spot.y + local[1]];
}
export function drawRings(ctx) {
  ctx.save();
  ctx.strokeStyle = PALETTE.parchment;
  for (const radius of RINGS.radii) {
    ctx.beginPath();
    ctx.arc(RINGS.x, RINGS.y, radius, 0, Math.PI * 2);
    ctx.lineWidth = radius === 135 ? 2.5 : 2;
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(RINGS.x, RINGS.y, 7, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.red;
  ctx.fill();
  ctx.restore();
}
export function drawTargetX(ctx) {
  ctx.save();
  ctx.strokeStyle = PALETTE.red;
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(TARGET_X.x - 11, TARGET_X.y - 11);
  ctx.lineTo(TARGET_X.x + 11, TARGET_X.y + 11);
  ctx.moveTo(TARGET_X.x + 11, TARGET_X.y - 11);
  ctx.lineTo(TARGET_X.x - 11, TARGET_X.y + 11);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(TARGET_X.x, TARGET_X.y, 17, 0, Math.PI * 2);
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.restore();
}
export function drawRedArc(ctx, shotNum) {
  const muzzle = muzzlePoint(shotNum);
  ctx.save();
  ctx.strokeStyle = PALETTE.red;
  ctx.lineWidth = 6;
  ctx.setLineDash([16, 12]);
  ctx.beginPath();
  ctx.moveTo(muzzle[0], muzzle[1]);
  ctx.quadraticCurveTo(430, 180, TARGET_X.x, TARGET_X.y);
  ctx.stroke();
  ctx.restore();
  drawTargetX(ctx);
}
export const GOLD_ARC = {
  ctrl1: [550, 310], ctrl2: [640, 270],
};
export function drawGoldArc(ctx) {
  const muzzle = muzzlePoint(3);
  ctx.save();
  ctx.strokeStyle = PALETTE.arcGold;
  ctx.lineWidth = 13;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(muzzle[0], muzzle[1]);
  ctx.bezierCurveTo(GOLD_ARC.ctrl1[0], GOLD_ARC.ctrl1[1], GOLD_ARC.ctrl2[0], GOLD_ARC.ctrl2[1], RINGS.x, RINGS.y);
  ctx.stroke();
  ctx.restore();
}
