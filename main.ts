// Entry point for the Alvarez Household Budget site (Node 22, standard
// library only). The site itself is the static files in app/ next to this
// file: index.html plus its CSS and JS, with nothing loaded over the
// network. This program hands it in: it copies app/ and screenshots/ into
// the output directory and writes dossier.json there, the summary the judge
// reads, using the vendored make.fun library. vendor/makefun-frontend.ts is
// copied from the kit unchanged — the scorer needs dossier.json to be byte
// for byte what its own copy of that library writes.
//
// The program only ever writes into the output directory (MAKEFUN_OUTPUT_DIR
// when set, otherwise /output). It never writes back into this repo: the
// grading sandbox mounts the repo read-only, so a write there would fail.
//
// Local dry run:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's caps: at most 4 screenshots, none over 256 KiB; app/ at most
// 993 files and 16 MiB; the dossier's text budget is 163840 bytes.
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
