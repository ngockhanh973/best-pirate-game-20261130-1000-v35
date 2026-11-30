// Wake: pale dashes trailing behind the hull, clear of every label.
import { PALETTE } from "./tokens.js";

export function drawWake(ctx, shipX, shipY, heelDeg) {
  ctx.save();
  ctx.translate(shipX, shipY);
  ctx.rotate((heelDeg * Math.PI) / 180);
  ctx.strokeStyle = "rgba(244,231,200,0.55)";
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  const wakeRows = [
    { y: 62, from: -210, to: -130 },
    { y: 84, from: -185, to: -130 },
    { y: 106, from: -160, to: -130 },
  ];
  for (const row of wakeRows) {
    for (let wx = row.from; wx < row.to; wx += 44) {
      ctx.beginPath(); ctx.moveTo(wx, row.y); ctx.lineTo(wx + 24, row.y); ctx.stroke();
    }
  }
  ctx.restore();
}
