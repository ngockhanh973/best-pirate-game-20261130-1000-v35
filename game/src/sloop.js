// Enemy sloop: two red sails (dark + bright) split by one mast, dark hull.
import { PALETTE, ENEMY_NAME, FONT_BODY } from "./tokens.js";

export function drawSloop(ctx, cx, cy, scale, labelY) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.beginPath();
  ctx.moveTo(-95, 0);
  ctx.lineTo(-8, -118);
  ctx.lineTo(-8, 0);
  ctx.closePath();
  ctx.fillStyle = PALETTE.enemyDark;
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(8, 0);
  ctx.lineTo(8, -132);
  ctx.lineTo(98, 0);
  ctx.closePath();
  ctx.fillStyle = PALETTE.enemyBright;
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(0, -138);
  ctx.lineTo(0, 6);
  ctx.strokeStyle = PALETTE.hullDark;
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.fillStyle = PALETTE.hullDark;
  ctx.fillRect(-105, 0, 210, 16);
  ctx.restore();
  if (labelY) {
    ctx.fillStyle = PALETTE.parchment;
    ctx.font = FONT_BODY;
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    ctx.fillText(ENEMY_NAME, cx, labelY);
  }
}
