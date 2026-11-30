// One game state. Every shot is a render of this state after applying the
// same transitions the keyboard drives; no shot draws its own private scene.
import { CANON } from "./tokens.js";

export function freshState() {
  return {
    phase: "sail",
    gold: CANON.goldStart,
    cacao: CANON.cacaoStart,
    powder: CANON.powderStart,
    crew: CANON.crew,
    hull: CANON.hullStart,
    heel: CANON.heelStart,
    speed: CANON.speedStart,
    windDir: "NW",
    windKt: 14,
    reload: CANON.reloadStart,
    kills: CANON.killsStart,
    ports: CANON.portsStart,
    ballast: CANON.ballastStart,
    picked: 0,
    bought: false,
    fired: false,
    dumped: false,
    enemyHull: 100,
    struck: false,
  };
}
export function enterPort(state) {
  state.phase = "port";
}
export function pickCard(state, pickNum) {
  if (state.phase === "port") state.picked = pickNum;
}
export function buyPicked(state) {
  if (state.phase !== "port" || state.picked !== 1 || state.bought) return;
  state.bought = true;
  state.gold = CANON.goldAfterBuy;
  state.cacao = CANON.cacaoAfterBuy;
  state.heel = CANON.heelLoaded;
  state.speed = CANON.speedLoaded;
  state.reload = CANON.reloadBuy;
  state.phase = "sail";
}
export function fireCannon(state) {
  if (state.phase !== "sail" || !state.bought || state.fired) return;
  state.fired = true;
  state.struck = true;
  state.gold = CANON.goldAfterPrize;
  state.hull = CANON.hullFinal;
  state.powder = CANON.powderFinal;
  state.kills = CANON.killsFinal;
  state.ports = CANON.portsFinal;
  state.enemyHull = 42;
  state.phase = "battle";
}
export function dumpCargo(state) {
  if (state.phase !== "battle" || state.dumped) return;
  state.dumped = true;
  state.ballast = CANON.ballastFinal;
  state.cacao = CANON.cacaoFinal;
  state.heel = CANON.heelFinal;
  state.speed = CANON.speedFinal;
  state.reload = CANON.reloadFinal;
  state.windDir = "W";
  state.windKt = 18;
  state.phase = "afterDump";
}
export function sailOn(state) {
  if (state.phase === "afterDump") {
    state.gold = CANON.goldFinal;
    state.cacao = CANON.cacaoFinal;
    state.phase = "tally";
  } else if (state.phase === "sail") {
    state.phase = "port";
  } else if (state.phase === "port") {
    state.phase = "sail";
  }
}
export function helmAdjust(state, deltaHeel, deltaSpeed) {
  if (state.phase === "sail" || state.phase === "battle" || state.phase === "afterDump") {
    state.heel = Math.max(5, Math.min(25, state.heel + deltaHeel));
    state.speed = Math.max(5, Math.min(12, +(state.speed + deltaSpeed).toFixed(1)));
  }
}
export function stateForShot(shotNum) {
  const state = freshState();
  if (shotNum === 2) { enterPort(state); pickCard(state, 1); return state; }
  if (shotNum === 3) {
    enterPort(state); pickCard(state, 1); buyPicked(state);
    fireCannon(state); dumpCargo(state); return state;
  }
  if (shotNum === 4) {
    enterPort(state); pickCard(state, 1); buyPicked(state);
    fireCannon(state); dumpCargo(state); sailOn(state); return state;
  }
  return state;
}
