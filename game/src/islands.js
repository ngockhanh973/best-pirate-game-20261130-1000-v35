// The two chart islands: long sand ovals with three soundings each.
import { PALETTE, FONT_SMALL } from "./tokens.js";

export function drawIsland(ctx, cx, cy, label, labelAbove) {
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(cx, cy, 112, 17, 0, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.parchment;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = PALETTE.parchmentEdge;
  ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  for (const dx of [-62, 0, 62]) {
    ctx.beginPath(); ctx.arc(cx + dx, cy, 4, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = PALETTE.gold;
  ctx.beginPath(); ctx.arc(cx, cy, 4, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = PALETTE.parchment;
  ctx.font = FONT_SMALL;
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  const labelY = labelAbove ? cy - 30 : cy + 38;
  ctx.fillText(label, cx - 112, labelY);
  ctx.restore();
}
