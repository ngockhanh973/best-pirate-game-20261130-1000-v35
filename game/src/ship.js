// Our ship: a THICK hull (>=40px), a row of gold gunports, and three big
// RECTANGULAR billowed sails whose bottom edge sits exactly on the hull
// top (gap 0px). No triangle sails, no jib, no floating cloth.
import { PALETTE, SHIP_NAME, HULL_LENGTH, HULL_THICK, SAILS, GUNPORTS, FONT_BODY } from "./tokens.js";

export function drawShip(ctx, cx, cy, heelDeg, scale, labelY) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate((heelDeg * Math.PI) / 180);
  ctx.scale(scale, scale);
  // Hull: one thick brown bar, top edge at local y = 0.
  ctx.fillStyle = PALETTE.hull;
  ctx.fillRect(-HULL_LENGTH / 2, 0, HULL_LENGTH, HULL_THICK);
  ctx.strokeStyle = PALETTE.hullDark;
  ctx.lineWidth = 3;
  ctx.strokeRect(-HULL_LENGTH / 2, 0, HULL_LENGTH, HULL_THICK);
  ctx.fillStyle = PALETTE.hullDark;
  ctx.fillRect(-HULL_LENGTH / 2, 0, HULL_LENGTH, 7);
  // Gunports: gold discs, diameter 12, in a row along the hull.
  ctx.fillStyle = PALETTE.gunGold;
  for (let idx = 0; idx < GUNPORTS; idx += 1) {
    const gx = -190 + idx * 47.5;
    ctx.beginPath();
    ctx.arc(gx, HULL_THICK / 2, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = PALETTE.hullDark;
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }
  // Rectangular billowed sails: bottom edge y = 0 touches the hull top.
  for (const sail of SAILS) {
    const left = sail.mast - sail.width / 2;
    const right = sail.mast + sail.width / 2;
    const top = -sail.height;
    ctx.beginPath();
    ctx.moveTo(left, 0);
    ctx.quadraticCurveTo(left - 15, top / 2, left, top);
    ctx.lineTo(right, top);
    ctx.quadraticCurveTo(right + 15, top / 2, right, 0);
    ctx.closePath();
    ctx.fillStyle = PALETTE.sail;
    ctx.fill();
    ctx.strokeStyle = PALETTE.sailShade;
    ctx.lineWidth = 3;
    ctx.stroke();
    // Belly seam: a soft vertical curve showing the cloth bulge.
    ctx.beginPath();
    ctx.moveTo(sail.mast, top + 8);
    ctx.quadraticCurveTo(sail.mast + 12, top / 2, sail.mast, -6);
    ctx.strokeStyle = "rgba(180,150,100,0.7)";
    ctx.lineWidth = 2;
    ctx.stroke();
    // Mast: from above the sail top down into the hull.
    ctx.beginPath();
    ctx.moveTo(sail.mast, top - 10);
    ctx.lineTo(sail.mast, HULL_THICK);
    ctx.strokeStyle = PALETTE.hullDark;
    ctx.lineWidth = 4;
    ctx.stroke();
  }
  // Small red pennant on the middle mast (a flag, not sail cloth).
  ctx.beginPath();
  ctx.moveTo(-20, -206);
  ctx.lineTo(14, -197);
  ctx.lineTo(-20, -188);
  ctx.closePath();
  ctx.fillStyle = PALETTE.red;
  ctx.fill();
  ctx.restore();
  if (labelY) {
    ctx.fillStyle = PALETTE.parchment;
    ctx.font = FONT_BODY;
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    ctx.fillText(SHIP_NAME, cx, labelY);
  }
}
