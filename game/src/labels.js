// Floating red damage numbers, kept clear of wakes, hulls and labels.
import { PALETTE, FONT_BIG } from "./tokens.js";

export function drawDamage(ctx, text, x, y) {
  ctx.save();
  ctx.fillStyle = PALETTE.red;
  ctx.font = FONT_BIG;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, x, y);
  ctx.restore();
}
