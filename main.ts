// Solmara Tidebound — packaging step for the make.fun card-game bounty.
//
// The playable game lives in ./game as plain static files (index.html plus
// src/engine.js; no libraries, no network). This script's only job is to
// assemble the hand-in directory the grader expects:
//
//   <output>/game/          copy of ./game
//   <output>/screenshots/   copy of ./screenshots (3-4 PNG/JPEG stills)
//   <output>/dossier.json   summary produced by vendor/makefun-game.ts
//
// The output directory is /output inside the grader container. For a local
// dry run, point MAKEFUN_OUTPUT_DIR somewhere writable instead:
//
//   rm -rf out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// To play the game itself, serve this folder (`node serve.ts`) or simply
// open game/index.html in a desktop browser — it works fully offline.

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

// Scorer limits for this bounty. Passing them to buildDossier makes a local
// run fail on exactly the same things the grader would refuse: oversized
// dossier text, too many / too large screenshots, or a bloated game tree.
const LIMITS: DossierCaps = {
  text_max_bytes: 163_840, // 160 KiB of dossier text
  screenshots: { max: 4, max_bytes: 262_144 }, // up to 4 stills, 256 KiB each
  game_max_files: 993,
  game_max_bytes: 50_331_648, // 48 MiB across game/
  game_path_max_bytes: 1_000,
};

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');

/** Abort with a single, actionable message instead of a raw stack trace. */
function fail(problem: string, hint: string): never {
  console.error(`tidebound: ${problem}`);
  console.error(`tidebound: fix: ${hint}`);
  process.exit(1);
}

/** Names of the visible (non-dotfile) entries directly inside a directory. */
function visibleEntries(dir: string): string[] {
  return readdirSync(dir)
    .filter((name) => !name.startsWith('.'))
    .sort();
}

/**
 * Sanity-check the source tree before copying anything, so a missing page
 * or a wrong screenshot count is reported in plain words here rather than
 * surfacing later as an opaque dossier refusal.
 * Returns the screenshot file names (first one is the cover image).
 */
function checkSources(): string[] {
  const page = join(repoRoot, 'game', 'index.html');
  if (!existsSync(page) || !statSync(page).isFile()) {
    fail(
      'game/index.html is missing — there is no page for the browser to open.',
      'restore game/index.html (the Tidebound presentation layer) and re-run.',
    );
  }

  const shotsDir = join(repoRoot, 'screenshots');
  if (!existsSync(shotsDir)) {
    fail(
      'screenshots/ directory is missing.',
      'add 3 or 4 PNG/JPEG screenshots (title, battle, reward, boss) and re-run.',
    );
  }
  const shots = visibleEntries(shotsDir).filter((name) =>
    statSync(join(shotsDir, name)).isFile(),
  );
  if (shots.length < 3 || shots.length > 4) {
    fail(
      `expected 3-4 screenshots, found ${shots.length}` +
        (shots.length > 0 ? ` (${shots.join(', ')})` : '') +
        '.',
      'keep exactly the title/battle/reward/boss stills in screenshots/ — extra files belong elsewhere.',
    );
  }
  const odd = shots.filter((name) => !/\.(png|jpe?g)$/i.test(name));
  if (odd.length > 0) {
    fail(
      `screenshots/ holds non-image file(s): ${odd.join(', ')}.`,
      'move them out of screenshots/; only PNG/JPEG stills may live there.',
    );
  }
  return shots;
}

/** Copy one source folder into the output tree, creating parents as needed. */
function stageFolder(name: 'game' | 'screenshots'): void {
  const from = join(repoRoot, name);
  const to = join(outputDir, name);
  mkdirSync(to, { recursive: true });
  cpSync(from, to, { recursive: true });
}

function main(): void {
  const shots = checkSources();

  mkdirSync(outputDir, { recursive: true });
  stageFolder('game');
  stageFolder('screenshots');

  let dossier: Uint8Array;
  try {
    dossier = buildDossier(outputDir, LIMITS);
  } catch (err) {
    if (err instanceof DossierError) {
      fail(
        `the dossier builder refused this entry: ${err.message}`,
        'shrink or remove whatever the message names, then re-run locally before submitting.',
      );
    }
    throw err;
  }
  writeFileSync(join(outputDir, 'dossier.json'), dossier);

  // Short receipt so a local run (or a log skim) confirms what was staged.
  const gameFiles = visibleEntries(join(outputDir, 'game'));
  console.log(`tidebound: staged game/ (${gameFiles.join(', ')}) -> ${join(outputDir, 'game')}`);
  console.log(`tidebound: staged ${shots.length} screenshots (${shots.join(', ')})`);
  console.log(
    `tidebound: wrote dossier.json (${dossier.byteLength.toLocaleString('en-US')} bytes) in ${outputDir}`,
  );
}

main();
