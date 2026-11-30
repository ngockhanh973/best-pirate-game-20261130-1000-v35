// Render dispatcher: one canvas, one state, one shot at a time.
import { drawShot } from "./shots.js";

export function renderShot(ctx, shotNum, state) {
  ctx.clearRect(0, 0, 1280, 800);
  drawShot(ctx, shotNum, state);
  const probe = document.getElementById("probe");
  if (probe) {
    probe.textContent = JSON.stringify({
      shot: shotNum, phase: state.phase, gold: state.gold, cacao: state.cacao,
      powder: state.powder, hull: state.hull, heel: state.heel, speed: state.speed,
      windDir: state.windDir, windKt: state.windKt, reload: state.reload,
      kills: state.kills, ports: state.ports, ballast: state.ballast,
      picked: state.picked, bought: state.bought, fired: state.fired,
      dumped: state.dumped, enemyHull: state.enemyHull,
    });
  }
}
