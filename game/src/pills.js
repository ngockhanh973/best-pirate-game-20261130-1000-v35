// Parchment pills: rounded, single ink colour, no stray strokes.
import { PALETTE, FONT_BODY, FONT_SMALL } from "./tokens.js";

export function drawPill(ctx, x, y, w, h, text, opts = {}) {
  const fill = opts.fill || PALETTE.parchment;
  const ink = opts.ink || PALETTE.ink;
  const font = opts.font || FONT_BODY;
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, h / 2);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = opts.edge || PALETTE.parchmentEdge;
  ctx.stroke();
  ctx.fillStyle = ink;
  ctx.font = font;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, x + w / 2, y + h / 2 + 1);
  ctx.restore();
}
export function drawPillLeft(ctx, x, y, w, h, text, opts = {}) {
  const fill = opts.fill || PALETTE.parchment;
  const ink = opts.ink || PALETTE.ink;
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, h / 2);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = opts.edge || PALETTE.parchmentEdge;
  ctx.stroke();
  ctx.fillStyle = ink;
  ctx.font = opts.font || FONT_BODY;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText(text, x + 16, y + h / 2 + 1);
  ctx.restore();
}
export function drawRedBanner(ctx, x, y, w, h, line1, line2) {
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 8);
  ctx.fillStyle = PALETTE.panelRed;
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 17px Georgia, 'Times New Roman', serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(line1, x + w / 2, y + 20);
  ctx.font = FONT_SMALL;
  ctx.fillText(line2, x + w / 2, y + 44);
  ctx.restore();
}
