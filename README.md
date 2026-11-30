# SEADUSK — Best Pirate Game (v35)

A playable pirate trading game for the make.fun bounty
**best-pirate-game-20261130-1000**: sail the dusk sea, chart six ports,
buy cacao, fire on an enemy sloop, dump ballast to stay afloat, and tally
the gold.

Identity: **SEADUSK**. Ship: **SEA MERIDIAN**.

## The four shots

| Shot | Moment | Gold |
| --- | --- | --- |
| 1-sail | Sailing the chart, red arc only | 1,240 |
| 2-port | At port, buying cacao | 1,060 |
| 3-battle | After the broadside, sloop sunk | 2,460 |
| 4-tally | The tally: cargo sold, wages paid | 2,860 |

Canon: gold 1,240 → 1,060 → 2,460 → 2,860 · heel 14° → 20° → 9° ·
wind NW 14 → W 18 kt · hull 100% → 31% · ports 2/6 · kills 1.

## Play

Open `game/index.html` in a desktop browser (or serve `game/` over HTTP —
ES modules need a server, `file://` does not work).

- **W A S D** — helm (turn / trim sails)
- **Space** — fire the broadside
- **C** — dump ballast (6 crates overboard)
- **1 / 2 / 3** — pick cargo at port
- **Enter** — buy the pick
- **D** — sails on · **R** — restart

## Build the dossier

```sh
node main.ts   # writes $MAKEFUN_OUTPUT_DIR/dossier.json (default /output)
```

`main.ts` stages `game/` and `screenshots/` into the output directory and
calls `buildDossier` from `vendor/makefun-game.ts` (the kit's library,
byte-identical to the bounty kit) with the gate caps.
