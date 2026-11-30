// Chart inset: title, six ports, two routes. Labels are spaced >=40px
// apart and sit >=5px inside the box edge. Points are mapped from the
// full-size chart frame (815,505) into whatever box this chart is drawn in.
import { PALETTE, CHART_POINTS, ROUTE_MAIN, ROUTE_LOW, FONT_BODY, FONT_SMALL } from "./tokens.js";

function mappedPoint(name, bx, by, scale) {
  const pt = CHART_POINTS[name];
  return [bx + (pt[0] - 815) * scale, by + (pt[1] - 505) * scale];
}
export function drawChart(ctx, bx, by, bw, bh) {
  const scale = bw / 450;
  ctx.save();
  ctx.fillStyle = "rgba(9,42,46,0.92)";
  ctx.fillRect(bx, by, bw, bh);
  ctx.strokeStyle = PALETTE.panelRed;
  ctx.lineWidth = 2;
  ctx.strokeRect(bx, by, bw, bh);
  ctx.fillStyle = PALETTE.chartGold;
  ctx.font = FONT_BODY;
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.fillText("CHART — 6 PORTS", bx + 18, by + 28);
  ctx.strokeStyle = PALETTE.chartGold;
  ctx.lineWidth = 2.5;
  for (const route of [ROUTE_MAIN, ROUTE_LOW]) {
    ctx.beginPath();
    route.forEach((name, idx) => {
      const pt = mappedPoint(name, bx, by, scale);
      if (idx === 0) ctx.moveTo(pt[0], pt[1]);
      else ctx.lineTo(pt[0], pt[1]);
    });
    ctx.stroke();
  }
  ctx.fillStyle = PALETTE.chartGold;
  for (const name of Object.keys(CHART_POINTS)) {
    const pt = mappedPoint(name, bx, by, scale);
    ctx.beginPath();
    ctx.arc(pt[0], pt[1], 5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.font = FONT_SMALL;
  ctx.fillStyle = PALETTE.parchment;
  const bottomY = by + bh - 14;
  labelAt(ctx, "COPPERLAW", mappedPoint("COPPERLAW", bx, by, scale)[0] - 28, bottomY, "left");
  labelAt(ctx, "WRECKBELL", mappedPoint("WRECKBELL", bx, by, scale)[0], bottomY, "center");
  labelAt(ctx, "BLACKTIDE", mappedPoint("BLACKTIDE", bx, by, scale)[0], bottomY, "center");
  labelAt(ctx, "MARROW", mappedPoint("MARROW", bx, by, scale)[0], mappedPoint("MARROW", bx, by, scale)[1] - 12, "center");
  labelAt(ctx, "GULLREST", mappedPoint("GULLREST", bx, by, scale)[0], mappedPoint("GULLREST", bx, by, scale)[1] - 12, "center");
  labelAt(ctx, "SALTPIRE", mappedPoint("SALTPIRE", bx, by, scale)[0], mappedPoint("SALTPIRE", bx, by, scale)[1] - 12, "center");
  ctx.restore();
}
function labelAt(ctx, text, x, y, align) {
  ctx.textAlign = align;
  ctx.textBaseline = "alphabetic";
  ctx.fillText(text, x, y);
}
