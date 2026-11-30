// Dumped crates: six brown boxes with crossed lids, in a row.
import { PALETTE } from "./tokens.js";

export function drawCrates(ctx, x, y, count) {
  ctx.save();
  for (let idx = 0; idx < count; idx += 1) {
    const cx = x + idx * 48;
    ctx.fillStyle = "#7a4a22";
    ctx.fillRect(cx, y, 38, 38);
    ctx.strokeStyle = PALETTE.hullDark;
    ctx.lineWidth = 2;
    ctx.strokeRect(cx, y, 38, 38);
    ctx.beginPath();
    ctx.moveTo(cx + 4, y + 4);
    ctx.lineTo(cx + 34, y + 34);
    ctx.moveTo(cx + 34, y + 4);
    ctx.lineTo(cx + 4, y + 34);
    ctx.stroke();
  }
  ctx.restore();
}
