// Ballast pill: live text, fill bar with >=5px clearance, percent.
// The same pill appears on all four shots and always matches the state.
import { PALETTE, FONT_BODY, FONT_SMALL } from "./tokens.js";

export function drawBallastPill(ctx, pillX, pillY, pillW, state) {
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(pillX, pillY, pillW, 38, 19);
  ctx.fillStyle = PALETTE.parchment;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = PALETTE.parchmentEdge;
  ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.font = FONT_BODY;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  const label = "BALLAST " + state.ballast + "t / 120t · HEEL " + state.heel + "°";
  ctx.fillText(label, pillX + 16, pillY + 20);
  const labelW = ctx.measureText(label).width;
  const barX = pillX + 16 + labelW + 10;
  const barW = 62;
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(barX, pillY + 12, barW, 14);
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(barX, pillY + 12, barW, 14);
  ctx.fillStyle = PALETTE.gold;
  const pct = Math.round((state.ballast / 120) * 100);
  ctx.fillRect(barX + 1, pillY + 13, (barW - 2) * (state.ballast / 120), 12);
  ctx.fillStyle = PALETTE.ink;
  ctx.font = FONT_SMALL;
  ctx.fillText(pct + "%", barX + barW + 8, pillY + 20);
  ctx.restore();
}
