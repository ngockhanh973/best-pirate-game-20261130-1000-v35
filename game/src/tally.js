// The tally (shot 4): voyage chart, ledger, next voyage. The gold
// "★ NEW BEST" pill sits directly under GOLD 2,860, as in v24.
import { PALETTE, FONT_TITLE, FONT_BIG, FONT_BODY, FONT_SMALL } from "./tokens.js";
import { drawChart } from "./chart.js";
import { drawMiniChart } from "./minicharts.js";
import { drawPill } from "./pills.js";

export function drawTally(ctx, state) {
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(90, 30, 1100, 685, 14);
  ctx.fillStyle = PALETTE.parchment;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = PALETTE.parchmentEdge;
  ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  ctx.font = "bold 42px Georgia, 'Times New Roman', serif";
  ctx.fillText("THE TALLY", 640, 88);
  ctx.fillStyle = PALETTE.gold;
  ctx.font = FONT_BIG;
  ctx.fillText("GOLD 2,860", 640, 128);
  // Restored badge: gold oval pill under the final gold.
  drawPill(ctx, 555, 142, 170, 34, "★ NEW BEST", { fill: PALETTE.gold, edge: "#b57f1e" });
  // Left: voyage chart + mini charts.
  ctx.fillStyle = PALETTE.ink;
  ctx.textAlign = "left";
  ctx.font = FONT_BODY;
  ctx.fillText("THE VOYAGE", 130, 212);
  drawChart(ctx, 130, 225, 440, 190);
  ctx.font = "italic 16px Georgia, 'Times New Roman', serif";
  ctx.fillText("Copperlaw Reach → Gullrest → Saltpire", 130, 438);
  drawMiniChart(ctx, 130, 452, 210, 72, "HEEL °", PALETTE.red, [14, 20, 9], "9");
  drawMiniChart(ctx, 352, 452, 218, 72, "WIND kt", PALETTE.teal, [14, 16, 18], "18");
  ctx.fillStyle = PALETTE.ink;
  ctx.font = FONT_BODY;
  ctx.fillText("PORTS 2/6 · KILLS 1 · RELOAD 4.1s", 130, 562);
  // Right: ledger.
  ctx.fillText("LEDGER", 620, 212);
  ctx.font = FONT_BODY;
  const rows = [
    ["START GOLD", "1,240"],
    ["PORT: CACAO", "−180"],
    ["PRIZE", "+1,400"],
    ["CARGO SOLD 18 crates", "+640"],
    ["CREW WAGES 24 hands", "−240"],
  ];
  rows.forEach((row, idx) => {
    const ry = 252 + idx * 36;
    ctx.textAlign = "left";
    ctx.fillText(row[0], 620, ry);
    ctx.textAlign = "right";
    ctx.fillText(row[1], 1150, ry);
  });
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(620, 448);
  ctx.lineTo(1150, 448);
  ctx.stroke();
  ctx.textAlign = "left";
  ctx.font = FONT_TITLE;
  ctx.fillText("FINAL GOLD", 620, 492);
  ctx.textAlign = "right";
  ctx.fillText("2,860", 1150, 492);
  ctx.textAlign = "left";
  ctx.font = FONT_BODY;
  ctx.fillText("HULL 31% · HEEL 20° → 9° · WIND NW 14 → W 18", 620, 536);
  ctx.font = FONT_TITLE;
  ctx.fillText("NEXT VOYAGE — PICK 1 OF 3", 620, 580);
  ctx.font = FONT_BODY;
  ctx.fillText("1 · SAIL NORTH — ICE & IVORY", 620, 618);
  ctx.fillText("2 · SAIL EAST — SPICE & STORM", 620, 648);
  ctx.fillText("3 · SAIL SOUTH — WRECK & GOLD", 620, 678);
  ctx.restore();
}
