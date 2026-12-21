// The Clockwork Observatory — hand-in program (Node 22, standard library only).
//
// The game itself is the static site under game/ (one self-contained page,
// game/index.html, no network, no build step). This program is only the
// courier: it copies game/ and screenshots/ from beside this file into the
// output directory (/output in the grader, MAKEFUN_OUTPUT_DIR elsewhere)
// and writes dossier.json there with the vendored make.fun library, which
// is the summary the judge reads. Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// and play the game itself with: node serve.ts  (then http://localhost:8080)

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The caps the scorer enforces, so a local run refuses exactly what the
// grader would refuse: at most 4 screenshots of 256 KiB, a game tree of at
// most 993 entries / 48 MiB, paths of at most 1000 bytes, and a dossier
// text budget of 160 KiB.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyTree(name: string): number {
  const from = join(here, name);
  if (!existsSync(from)) throw new Error(`${name}/ is missing beside main.ts`);
  cpSync(from, join(out, name), { recursive: true });
  let files = 0;
  const walk = (dir: string): void => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      if (entry.isDirectory()) walk(join(dir, entry.name));
      else if (entry.isFile()) files++;
    }
  };
  walk(from);
  return files;
}

// Fail early, in plain words, if the page the browser opens is not there:
// the dossier library would refuse it anyway, but this names the fix.
if (!existsSync(join(here, 'game', 'index.html'))) {
  console.error('clockwork-observatory-escape: game/index.html is missing — nothing to hand in');
  process.exit(1);
}

mkdirSync(out, { recursive: true });
const gameFiles = copyTree('game');
const shotFiles = copyTree('screenshots');

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  const bytes = statSync(join(out, 'dossier.json')).size;
  console.log(
    `clockwork-observatory-escape: handed in ${gameFiles} game file(s), ` +
    `${shotFiles} screenshot(s), dossier.json ${bytes} bytes -> ${out}`,
  );
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  // The grader keeps a run's output from the entrant, so say plainly here,
  // locally, why the dossier was refused, and fail the run.
  console.error(`clockwork-observatory-escape: no dossier.json written: ${err.message}`);
  process.exitCode = 1;
}
