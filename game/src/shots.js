// One file draws all four shots from the same state. Shot 1 draws ONLY
// the red arc; shot 3 adds the gold arc after the dump; shot 4 is the tally.
import { PALETTE, FONT_BIG, FONT_BODY, FONT_SMALL, MOON } from "./tokens.js";
import { drawSky } from "./sky.js";
import { drawSea } from "./sea.js";
import { drawWake } from "./wake.js";
import { drawIsland } from "./islands.js";
import { drawShip } from "./ship.js";
import { drawSloop } from "./sloop.js";
import { drawRings, drawRedArc, drawGoldArc } from "./arcs.js";
import { drawChart } from "./chart.js";
import { drawCompass } from "./compass.js";
import { drawPill, drawRedBanner } from "./pills.js";
import { drawShipPanel, drawHelmPanel } from "./panels.js";
import { drawFooter } from "./footer.js";
import { drawCrates } from "./crates.js";
import { drawDamage } from "./labels.js";
import { drawTally } from "./tally.js";
function drawSailScene(ctx, state, shotNum) {
  const spot = shotNum === 3 ? { x: 330, y: 480 } : { x: 330, y: 470 };
  const heel = shotNum === 3 ? 9 : 14;
  drawSky(ctx, MOON); drawSea(ctx);
  drawIsland(ctx, 120, 250, "MARROW CAY", true);
  drawIsland(ctx, 120, 600, "COPPERLAW REACH", false);
  drawDamage(ctx, "−69", 85, 340);
  drawRings(ctx); drawWake(ctx, spot.x, spot.y, heel);
  drawShip(ctx, spot.x, spot.y, heel, 1, shotNum === 3 ? 538 : 545);
  drawSloop(ctx, 870, 225, 1, 295);
  drawCompass(ctx, shotNum === 3 ? "W" : "NW");
  drawChart(ctx, 815, 505, 450, 210);
  drawShipPanel(ctx, state); drawHelmPanel(ctx, state); drawFooter(ctx, state);
}
function gullrestLabel(ctx) {
  ctx.fillStyle = PALETTE.parchment; ctx.font = FONT_SMALL;
  ctx.textAlign = "right"; ctx.textBaseline = "alphabetic";
  ctx.fillText("GULLREST", 650, 132);
}
export function drawShot(ctx, shotNum, state) {
  if (shotNum === 1) {
    drawSailScene(ctx, state, 1); drawRedArc(ctx, 1);
    drawPill(ctx, 140, 130, 350, 36, "ARC BENDS WITH HEEL — MISS");
    gullrestLabel(ctx); drawPill(ctx, 620, 550, 210, 38, "ENEMY 2.1 nm");
  } else if (shotNum === 3) {
    drawSailScene(ctx, state, 3); drawRedArc(ctx, 3); drawGoldArc(ctx);
    drawDamage(ctx, "−29", 655, 452);
    drawPill(ctx, 16, 168, 240, 36, "BEFORE — HEEL 20° · WIDE", { font: "bold 18px Georgia, 'Times New Roman', serif" });
    drawRedBanner(ctx, 272, 150, 250, 60, "DUMP CARGO TO LEVEL GUNS", "HEEL 20° → 9° · SPEED 7.8 → 8.4 kn");
    gullrestLabel(ctx);
    drawPill(ctx, 255, 560, 370, 38, "AFTER DUMP — HEEL 9° · ON TARGET", { font: "bold 19px Georgia, 'Times New Roman', serif" });
    drawPill(ctx, 640, 560, 190, 38, "ENEMY HULL 42%");
    drawCrates(ctx, 250, 648, 6); drawPill(ctx, 560, 648, 110, 38, "−29 ×2");
    ctx.fillStyle = PALETTE.parchment; ctx.font = FONT_BODY;
    ctx.textAlign = "center"; ctx.textBaseline = "alphabetic";
    ctx.fillText("WRECKBELL SOUND — 6 CRATES OVERBOARD", 330, 712);
  } else if (shotNum === 2) { drawPortScene(ctx, state);
  } else {
    drawSky(ctx, { x: 640, y: 25 }); drawSea(ctx);
    drawTally(ctx, state); drawFooter(ctx, state);
  }
}
function drawPortScene(ctx, state) {
  drawSky(ctx, { x: 75, y: 55 }); drawSea(ctx);
  ctx.fillStyle = PALETTE.parchment;
  ctx.font = "bold 46px Georgia, 'Times New Roman', serif";
  ctx.textAlign = "center"; ctx.textBaseline = "alphabetic";
  ctx.fillText("COPPERLAW REACH", 640, 66);
  ctx.font = "italic 18px Georgia, 'Times New Roman', serif";
  ctx.fillText("Cheap cacao — load deep, sell far.", 640, 118);
  ctx.fillStyle = PALETTE.gold; ctx.font = FONT_BIG;
  ctx.fillText("PICK 1 OF 3 — GOLD 1,240", 640, 152);
  drawPill(ctx, 860, 168, 240, 36, "ENEMY 4.5 nm");
  const cards = [
    { x: 140, key: "1", name: "CACAO", plus: "+12 crates", price: "−180g", lines: ["HEEL 14° → 20°", "SPEED 9.2 → 7.8 kn", "GOLD → 1,060"] },
    { x: 490, key: "2", name: "POWDER", plus: "+8 kegs", price: "−140g", lines: ["RELOAD 3.6s → 1.6s", "HEEL 14° → 17°", "AMMO FOR 8 VOLLEYS"] },
    { x: 840, key: "3", name: "CREW", plus: "+6 hands", price: "−200g", lines: ["RELOAD 3.6s → 2.6s", "SPEED 9.2 → 9.8 kn", "WAGES +60g A VOYAGE"] },
  ];
  for (const card of cards) {
    const picked = state.picked === Number(card.key);
    ctx.beginPath(); ctx.roundRect(card.x, 215, 300, 350, 12);
    ctx.fillStyle = PALETTE.parchment; ctx.fill();
    ctx.lineWidth = picked ? 4 : 2;
    ctx.strokeStyle = picked ? PALETTE.gold : PALETTE.parchmentEdge; ctx.stroke();
    ctx.fillStyle = PALETTE.ink; ctx.textAlign = "center"; ctx.font = FONT_BIG;
    ctx.fillText(card.name, card.x + 150, 278);
    ctx.fillStyle = PALETTE.red; ctx.font = FONT_BODY;
    ctx.fillText(card.plus, card.x + 150, 312);
    ctx.fillStyle = PALETTE.ink; ctx.font = "bold 44px Georgia, 'Times New Roman', serif";
    ctx.fillText(card.price, card.x + 150, 388);
    ctx.strokeStyle = PALETTE.parchmentEdge; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(card.x + 30, 415); ctx.lineTo(card.x + 270, 415); ctx.stroke();
    ctx.font = FONT_BODY;
    ctx.fillText(card.lines[0], card.x + 150, 452);
    ctx.fillText(card.lines[1], card.x + 150, 482);
    ctx.fillText(card.lines[2], card.x + 150, 512);
    ctx.font = FONT_SMALL;
    ctx.fillText("Press " + card.key + " · ENTER to buy", card.x + 150, 548);
  }
  if (state.picked === 1) drawPill(ctx, 215, 192, 150, 30, "✓ PICKED", { font: FONT_SMALL });
  drawShip(ctx, 200, 665, 14, 0.45, 705);
  drawSloop(ctx, 980, 668, 0.65, 700);
  drawPill(ctx, 400, 640, 480, 56, "HEEL 14° → 20°");
  ctx.fillStyle = PALETTE.ink; ctx.font = FONT_SMALL; ctx.textAlign = "center";
  ctx.fillText("HOLD NOW — CACAO 12 · POWDER 8 · CREW 24", 640, 692);
  drawPill(ctx, 880, 708, 220, 34, "SAIL ON");
  drawFooter(ctx, state);
}
