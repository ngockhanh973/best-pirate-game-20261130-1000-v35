// Top panels: ship name + gold + hull bar (left), helm numbers (right).
import { PALETTE, SHIP_NAME, FONT_TITLE, FONT_BIG, FONT_BODY, FONT_SMALL } from "./tokens.js";

export function drawShipPanel(ctx, state) {
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(14, 10, 560, 110, 10);
  ctx.fillStyle = PALETTE.parchment;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = PALETTE.parchmentEdge;
  ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.font = FONT_TITLE;
  ctx.fillText(SHIP_NAME, 30, 46);
  ctx.font = FONT_BIG;
  ctx.fillText("GOLD " + state.gold.toLocaleString("en-US"), 30, 82);
  ctx.font = FONT_BODY;
  const hullLabel = "HULL " + state.hull + "%";
  ctx.fillText(hullLabel, 30, 102);
  // Hull bar right after the label, ink-measured so text never overlaps.
  const labelW = ctx.measureText(hullLabel).width;
  const barX = 30 + labelW + 14;
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(barX, 88, 110, 14);
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(barX, 88, 110, 14);
  ctx.fillStyle = state.hull > 50 ? PALETTE.teal : PALETTE.red;
  ctx.fillRect(barX + 1, 89, 108 * (state.hull / 100), 12);
  const cargoX = barX + 126;
  ctx.fillStyle = PALETTE.ink;
  ctx.font = "14px Georgia, 'Times New Roman', serif";
  ctx.fillText("CREW " + state.crew + " · CACAO " + state.cacao + " · POWDER " + state.powder, cargoX, 101);
  ctx.restore();
}
export function drawHelmPanel(ctx, state) {
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(800, 10, 466, 110, 10);
  ctx.fillStyle = PALETTE.parchment;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = PALETTE.parchmentEdge;
  ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.font = FONT_BODY;
  ctx.fillText("HEEL " + state.heel + "°", 822, 36);
  ctx.fillText("SPEED " + state.speed.toFixed(1) + " kn", 822, 62);
  ctx.fillText("WIND " + state.windDir + " " + state.windKt + " kt", 822, 88);
  ctx.font = FONT_SMALL;
  ctx.fillText(
    "Reload " + state.reload + " · Kills " + state.kills + " · Ports " + state.ports + "/6",
    822, 106 - 4,
  );
  ctx.restore();
}
