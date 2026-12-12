// Teal Labyrinth — make.fun build entry point.
// Copies the static game and its screenshots into the output folder,
// then asks the vendored kit library to describe the bundle as a dossier.

import { cpSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError } from "./vendor/makefun-game.ts";

const here = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The kit caps how much text, imagery and game payload a submission may carry.
const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyIntoOutput(folderName: string): void {
  const source = join(here, folderName);
  const target = join(outputDir, folderName);
  mkdirSync(target, { recursive: true });
  cpSync(source, target, { recursive: true });
}

function main(): void {
  mkdirSync(outputDir, { recursive: true });
  copyIntoOutput("game");
  copyIntoOutput("screenshots");

  const dossierBytes = buildDossier(here, caps);
  const dossierPath = join(outputDir, "dossier.json");
  writeFileSync(dossierPath, dossierBytes);
  console.log(`Teal Labyrinth bundle ready: ${dossierPath}`);
}

try {
  main();
} catch (error) {
  if (error instanceof DossierError) {
    console.error(`Dossier error: ${error.message}`);
    process.exitCode = 1;
  } else {
    throw error;
  }
}
