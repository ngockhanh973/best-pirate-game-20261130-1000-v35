// Entry: ?shot=N renders a preset (same transitions as the keyboard);
// no query renders live play. ?keys=A,B,C replays real key codes through
// the same handler, so a headless probe exercises the live path.
import { freshState, stateForShot } from "./state.js";
import { handleKey, shotForPhase } from "./input.js";
import { renderShot } from "./render.js";

const canvas = document.getElementById("stage");
const ctx = canvas.getContext("2d");
const params = new URLSearchParams(window.location.search);
const shotParam = Number(params.get("shot") || "0");
const state = shotParam >= 1 && shotParam <= 4 ? stateForShot(shotParam) : freshState();
let currentShot = shotParam >= 1 && shotParam <= 4 ? shotParam : 1;
renderShot(ctx, currentShot, state);
const keyList = params.get("keys");
if (keyList) {
  for (const code of keyList.split(",")) handleKey(state, code.trim());
  currentShot = shotForPhase(state);
  renderShot(ctx, currentShot, state);
}
window.addEventListener("keydown", (event) => {
  if (["Space", "ArrowUp", "ArrowDown"].includes(event.code)) event.preventDefault();
  handleKey(state, event.code);
  currentShot = shotForPhase(state);
  renderShot(ctx, currentShot, state);
});
window.__pirateState = state;
