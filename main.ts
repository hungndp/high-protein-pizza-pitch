// high-protein-pizza-pitch — main.ts
// Writes the 1 kg high-protein pizza pitch to <MAKEFUN_OUTPUT_DIR>/entry.txt.
// Node 22+ runs this TypeScript directly (no build step, stdlib only).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const HOOK =
  "One kilo, 145 g of protein — and the crust does the heavy lifting.";

const RECIPE =
  "Knead 200 g egg white and 100 g cottage cheese into 250 g flour, spread passata, " +
  "top with 200 g turkey breast, 150 g mozzarella and a snowfall of Parmesan.";

const BAKE =
  "Twenty minutes at 220°C: crisp base, bubbling cheese, dinner that eats like pizza " +
  "night and counts like meal prep.";

const CLOSE = "Bake it tonight.";

const PITCH = [HOOK, RECIPE, BAKE, CLOSE].join(" ");

// The competition gate: entry.txt must be UTF-8 text of 1 to 600 characters.
const GATE_MIN = 1;
const GATE_MAX = 600;

function writePitch(text: string, dir: string): string {
  if (text.length < GATE_MIN || text.length > GATE_MAX) {
    throw new Error(
      `pitch is ${text.length} chars, outside the ${GATE_MIN}-${GATE_MAX} gate`,
    );
  }
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, text, "utf8");
  return target;
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
const written = writePitch(PITCH, outDir);

// Read back what landed on disk: the file must be byte-identical to the pitch.
const onDisk = readFileSync(written, "utf8");
if (onDisk !== PITCH) {
  throw new Error("entry.txt on disk differs from the pitch");
}
console.log(`wrote ${written} (${PITCH.length} chars)`);
