// Real keyboard play. Every key runs the same transition the shot
// presets use, so screenshots and live play share one state machine.
import { enterPort, pickCard, buyPicked, fireCannon, dumpCargo, sailOn, helmAdjust } from "./state.js";

export function handleKey(state, code) {
  if (code === "KeyR") {
    const fresh = { phase: "sail", gold: 1240, cacao: 12, powder: 8, crew: 24, hull: 100, heel: 14, speed: 9.2, windDir: "NW", windKt: 14, reload: "3.6s", kills: 0, ports: 1, ballast: 44, picked: 0, bought: false, fired: false, dumped: false, enemyHull: 100, struck: false };
    Object.assign(state, fresh);
    return;
  }
  if (code === "KeyA") helmAdjust(state, -1, 0);
  if (code === "KeyD") {
    if (state.phase === "sail" || state.phase === "afterDump" || state.phase === "port") sailOn(state);
    else helmAdjust(state, 1, 0);
  }
  if (code === "KeyW") helmAdjust(state, 0, 0.1);
  if (code === "KeyS") helmAdjust(state, 0, -0.1);
  if (code === "Space") fireCannon(state);
  if (code === "KeyC") dumpCargo(state);
  if (code === "Digit1") pickCard(state, 1);
  if (code === "Digit2") pickCard(state, 2);
  if (code === "Digit3") pickCard(state, 3);
  if (code === "Enter") buyPicked(state);
}
export function shotForPhase(state) {
  if (state.phase === "port") return 2;
  if (state.phase === "battle" || state.phase === "afterDump") return 3;
  if (state.phase === "tally") return 4;
  return 1;
}
