// Compass: dark face, gold rim, needle pointing the true wind bearing.
import { PALETTE, COMPASS, FONT_SMALL } from "./tokens.js";
import { bearingAngle } from "./geometry.js";

export function drawCompass(ctx, bearing) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(COMPASS.x, COMPASS.y, COMPASS.r, 0, Math.PI * 2);
  ctx.fillStyle = "#1d1208";
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = PALETTE.gold;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(COMPASS.x, COMPASS.y, COMPASS.r - 12, 0, Math.PI * 2);
  ctx.lineWidth = 1;
  ctx.strokeStyle = "rgba(233,168,59,0.5)";
  ctx.stroke();
  const angle = (bearingAngle(bearing) * Math.PI) / 180;
  const tipX = COMPASS.x + Math.cos(angle) * 42;
  const tipY = COMPASS.y + Math.sin(angle) * 42;
  const tailX = COMPASS.x - Math.cos(angle) * 30;
  const tailY = COMPASS.y - Math.sin(angle) * 30;
  // Needle: cream point toward the bearing, gold tail behind.
  ctx.beginPath();
  ctx.moveTo(tipX, tipY);
  ctx.lineTo(COMPASS.x + Math.cos(angle + 2.4) * 10, COMPASS.y + Math.sin(angle + 2.4) * 10);
  ctx.lineTo(COMPASS.x + Math.cos(angle - 2.4) * 10, COMPASS.y + Math.sin(angle - 2.4) * 10);
  ctx.closePath();
  ctx.fillStyle = PALETTE.sail;
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(tailX, tailY);
  ctx.lineTo(COMPASS.x + Math.cos(angle + 2.4) * 10, COMPASS.y + Math.sin(angle + 2.4) * 10);
  ctx.lineTo(COMPASS.x + Math.cos(angle - 2.4) * 10, COMPASS.y + Math.sin(angle - 2.4) * 10);
  ctx.closePath();
  ctx.fillStyle = PALETTE.gold;
  ctx.fill();
  ctx.beginPath();
  ctx.arc(COMPASS.x, COMPASS.y, 6, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.red;
  ctx.fill();
  ctx.fillStyle = PALETTE.parchment;
  ctx.font = FONT_SMALL;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("N", COMPASS.x, COMPASS.y - COMPASS.r - 14);
  ctx.fillText("S", COMPASS.x, COMPASS.y + COMPASS.r + 14);
  ctx.fillText("E", COMPASS.x + COMPASS.r + 14, COMPASS.y);
  ctx.fillText("W", COMPASS.x - COMPASS.r - 14, COMPASS.y);
  ctx.restore();
}
