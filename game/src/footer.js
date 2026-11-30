// Footer: hint line, identity pill, live ballast pill.
import { PALETTE, IDENTITY, FONT_SMALL } from "./tokens.js";
import { drawPillLeft } from "./pills.js";
import { drawBallastPill } from "./ballast.js";

export function drawFooter(ctx, state) {
  ctx.save();
  ctx.fillStyle = PALETTE.parchment;
  ctx.font = FONT_SMALL;
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.fillText("WASD HELM · SPACE FIRE · C DUMP", 20, 736);
  drawPillLeft(ctx, 20, 744, 410, 38, "CHART OF THE SIX PORTS — " + IDENTITY);
  drawBallastPill(ctx, 450, 744, 430, state);
  ctx.restore();
}
