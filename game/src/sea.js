// Chart sea: deep teal field, faint grid, wave dashes, depth shading.
import { PALETTE } from "./tokens.js";

export function drawSea(ctx) {
  const seaGrad = ctx.createLinearGradient(0, 102, 0, 800);
  seaGrad.addColorStop(0, "#0f4248");
  seaGrad.addColorStop(1, PALETTE.sea);
  ctx.fillStyle = seaGrad;
  ctx.fillRect(0, 102, 1280, 698);
  ctx.strokeStyle = PALETTE.seaLine;
  ctx.lineWidth = 1;
  for (let gx = 80; gx < 1280; gx += 80) {
    ctx.beginPath(); ctx.moveTo(gx, 102); ctx.lineTo(gx, 800); ctx.stroke();
  }
  for (let gy = 180; gy < 800; gy += 78) {
    ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(1280, gy); ctx.stroke();
  }
  // Wave dashes in loose rows, kept clear of panels and the chart box.
  ctx.strokeStyle = PALETTE.wave;
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  const waveRows = [150, 215, 300, 380, 460, 545, 640, 720];
  for (let rowIdx = 0; rowIdx < waveRows.length; rowIdx += 1) {
    const wy = waveRows[rowIdx];
    for (let wx = 30 + (rowIdx % 2) * 40; wx < 1260; wx += 130) {
      ctx.beginPath(); ctx.moveTo(wx, wy); ctx.lineTo(wx + 34, wy); ctx.stroke();
    }
  }
}
