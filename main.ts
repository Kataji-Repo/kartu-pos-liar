// Kartu Pos Liar hand-in program (Node 22, standard library only).
// The game itself is the static site under game/; this program copies
// game/ and screenshots/ beside it into /output and writes the dossier
// the judge reads, using the kit's vendored buildDossier unchanged.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output, so a
// local check is: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
cpSync(join(here, "game"), join(out, "game"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

// The scorer's own caps, so the dossier written here is byte for byte
// the one the gate rebuilds from the same game/ and screenshots/.
const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

writeFileSync(join(out, "dossier.json"), buildDossier(out, caps));
console.log(`Kartu Pos Liar: game, screenshots and dossier.json written to ${out}`);
