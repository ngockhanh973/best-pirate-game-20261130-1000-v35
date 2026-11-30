// Mini line charts for the tally: heel (red) and wind (teal), each with
// its own coloured axis label and end values.
import { PALETTE, FONT_SMALL } from "./tokens.js";

export function drawMiniChart(ctx, x, y, w, h, label, colour, values, endLabel) {
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 8);
  ctx.fillStyle = PALETTE.parchment;
  ctx.fill();
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = PALETTE.parchmentEdge;
  ctx.stroke();
  ctx.fillStyle = colour;
  ctx.font = FONT_SMALL;
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.fillText(label, x + 8, y + 16);
  const minV = Math.min(...values);
  const maxV = Math.max(...values);
  const span = maxV - minV || 1;
  const plotW = w - 24;
  const plotH = h - 44;
  ctx.strokeStyle = colour;
  ctx.lineWidth = 2;
  ctx.beginPath();
  values.forEach((val, idx) => {
    const px = x + 12 + (plotW * idx) / (values.length - 1);
    const py = y + 24 + plotH - ((val - minV) / span) * plotH;
    if (idx === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  });
  ctx.stroke();
  ctx.fillStyle = colour;
  values.forEach((val, idx) => {
    const px = x + 12 + (plotW * idx) / (values.length - 1);
    const py = y + 24 + plotH - ((val - minV) / span) * plotH;
    ctx.beginPath();
    ctx.arc(px, py, 3.5, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.font = FONT_SMALL;
  ctx.textAlign = "left";
  ctx.fillText(String(values[0]), x + 8, y + h - 6);
  ctx.textAlign = "right";
  ctx.fillText(endLabel, x + w - 8, y + h - 6);
  ctx.restore();
}
