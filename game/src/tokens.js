// SEADUSK tokens: one identity, one palette, one canon. Every number and
// label on screen comes from here; drawing code never hardcodes them.
export const IDENTITY = "SEADUSK";
export const SHIP_NAME = "SEA MERIDIAN";
export const ENEMY_NAME = "CRIMSON SLOOP";
export const PALETTE = {
  skyTop: "#241536",
  skyMid: "#5a2a4a",
  horizon: "#d96a35",
  sea: "#0d3a40",
  seaLine: "#17505a",
  wave: "#2a6b66",
  parchment: "#f3e4c3",
  parchmentEdge: "#8a6d3b",
  ink: "#241a12",
  gold: "#e9a83b",
  arcGold: "#ffc93c",
  red: "#df4436",
  redDark: "#a52a20",
  teal: "#2f7f78",
  sail: "#f4e7c8",
  sailShade: "#d9c49a",
  hull: "#4a2c14",
  hullDark: "#33200e",
  gunGold: "#f6c34d",
  enemyDark: "#8e1f16",
  enemyBright: "#e2574a",
  moon: "#f5ead0",
  crater: "#cbb98f",
  chartGold: "#d9a441",
  panelRed: "#c22e22",
};
export const FONT_TITLE = "bold 34px Georgia, 'Times New Roman', serif";
export const FONT_BIG = "bold 30px Georgia, 'Times New Roman', serif";
export const FONT_BODY = "bold 20px Georgia, 'Times New Roman', serif";
export const FONT_SMALL = "15px Georgia, 'Times New Roman', serif";
export const FONT_MICRO = "13px Georgia, 'Times New Roman', serif";
export const CANON = {
  goldStart: 1240, goldAfterBuy: 1060, goldAfterPrize: 2460, goldFinal: 2860,
  cacaoStart: 12, cacaoAfterBuy: 24, cacaoFinal: 18,
  powderStart: 8, powderFinal: 6, crew: 24,
  hullStart: 100, hullFinal: 31,
  heelStart: 14, heelLoaded: 20, heelFinal: 9,
  speedStart: 9.2, speedLoaded: 7.8, speedFinal: 8.4,
  windStart: "NW 14", windFinal: "W 18",
  reloadStart: "3.6s", reloadBuy: "1.6s", reloadCrew: "2.6s", reloadFinal: "4.1s",
  ballastStart: 44, ballastFinal: 60, ballastMax: 120,
  portsStart: 1, portsFinal: 2, killsStart: 0, killsFinal: 1,
  prize: 1400, cargoGold: 640, wages: 240, buyPrice: 180,
};
export const PORTS = ["COPPERLAW", "MARROW", "GULLREST", "SALTPIRE", "WRECKBELL", "BLACKTIDE"];
export const ROUTE_MAIN = ["COPPERLAW", "MARROW", "GULLREST", "SALTPIRE"];
export const ROUTE_LOW = ["COPPERLAW", "WRECKBELL", "BLACKTIDE"];
// Chart point positions (chart box x 815..1265, y 505..715 on shots 1 and 3).
export const CHART_POINTS = {
  COPPERLAW: [855, 675], MARROW: [880, 620], GULLREST: [1010, 585],
  SALTPIRE: [1185, 585], WRECKBELL: [1010, 675], BLACKTIDE: [1185, 675],
};
export const MOON = { x: 640, y: 52, r: 46 };
export const RINGS = { x: 655, y: 365, radii: [55, 95, 135] };
export const TARGET_X = { x: 680, y: 125 };
export const COMPASS = { x: 1010, y: 420, r: 62 };
export const SHIP_SPOT = { shot1: { x: 330, y: 470 }, shot3: { x: 330, y: 480 } };
export const HULL_LENGTH = 440;
export const HULL_THICK = 40;
export const SAILS = [
  { mast: -160, width: 122, height: 168 },
  { mast: -20, width: 142, height: 196 },
  { mast: 120, width: 122, height: 164 },
];
export const GUNPORTS = 9;
