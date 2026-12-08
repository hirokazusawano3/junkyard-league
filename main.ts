// JUNKYARD LEAGUE — Magnet Football: hand-in program.
//
// The grader runs this file in the sandbox. It copies the entry — the
// static game in game/ and the screenshots in screenshots/ — into the
// output directory, then builds the dossier the judge reads from that
// output, using the kit's vendored buildDossier with the scorer's caps.
//
// Locally:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// (Node 22.18+ runs the TypeScript as it stands.)

import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, type DossierCaps } from "./vendor/makefun-game.ts";

const here = fileURLToPath(new URL(".", import.meta.url));

// In the sandbox the output is /output (or MAKEFUN_OUTPUT_DIR). On a
// plain local run neither exists, so fall back to ./out beside this
// file rather than copying the entry onto itself.
const out = process.env.MAKEFUN_OUTPUT_DIR ?? (existsSync("/output") ? "/output" : join(here, "out"));

mkdirSync(out, { recursive: true });
for (const folder of ["game", "screenshots"]) {
  const from = join(here, folder);
  if (existsSync(from)) cpSync(from, join(out, folder), { recursive: true });
}

// The scorer's caps: at most 4 screenshots, each at most 256 KiB, and
// the dossier text (the game block plus the sources) capped at 160 KiB.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, "dossier.json"), dossier);
  const shots = readdirSync(join(out, "screenshots")).filter((n) => !n.startsWith(".")).sort();
  console.log(`dossier.json written (${dossier.length} bytes, ${shots.length} screenshots, cover: ${shots[0]})`);
} catch (err) {
  // A refusal here is one the grader would make too — print it plainly
  // and fail, so a local run shows exactly what to fix before entering.
  console.error(`main.ts: no dossier written — ${err instanceof Error ? err.message : String(err)}`);
  process.exitCode = 1;
}
