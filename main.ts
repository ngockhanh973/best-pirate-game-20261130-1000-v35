// SEADUSK v35 — entrypoint for the make.fun pirate-game bounty.
// Copies game/ and screenshots/ beside this file into $MAKEFUN_OUTPUT_DIR
// (default /output), then writes dossier.json there with buildDossier from
// vendor/makefun-game.ts. Runs as-is under Node 22 (erasable TypeScript,
// no flags, no build, no install). Refusals print and exit 1.

import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';

// The bounty gate's caps (gate.json): text cap shapes the bytes, the rest refuse.
const CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
} as const;

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');

// Never stage into the repository itself: the staging step deletes the old
// game/ and screenshots/ in the output dir first, which would eat the sources.
if (outDir === repoRoot) refuse('MAKEFUN_OUTPUT_DIR must not be the repository itself');

function refuse(message: string): never {
  console.error(`main.ts: refused: ${message}`);
  process.exit(1);
}

// Stage the entry: a fresh copy of game/ and screenshots/ in the output dir.
mkdirSync(outDir, { recursive: true });
for (const name of ['game', 'screenshots'] as const) {
  const src = join(repoRoot, name);
  if (!existsSync(src)) refuse(`missing ${name}/ beside main.ts`);
  const dst = join(outDir, name);
  rmSync(dst, { recursive: true, force: true });
  cpSync(src, dst, { recursive: true });
}

// Build the dossier from the staged copy and write it beside the staged files.
try {
  const dossier = buildDossier(outDir, CAPS);
  const dossierPath = join(outDir, 'dossier.json');
  writeFileSync(dossierPath, dossier);
  console.log(`main.ts: wrote ${dossierPath} (${dossier.length} bytes)`);
} catch (err) {
  if (err instanceof DossierError) {
    refuse(`DossierError${err.limit ? ` [${err.limit}]` : ''}: ${err.message}`);
  }
  throw err;
}
