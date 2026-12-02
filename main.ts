// Seriously Upgraded Fried Rice Recipe — make.fun program/v1 entry (Node 22).
// Tournament winner (blind pairwise 5-0): smoky charred-scallion chili-crisp
// fried rice, extra-mile variant with sausage swap + sensory toast cue.
// Gate-safe draft: 593 characters (fits a 600-char gate with margin; brief
// elements all present: sauce/protein/veg/egg/aromatic amounts, timed steps
// with heat levels, two variations, three separate/smoky/never-soggy tips).
// Writes the recipe to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output).

import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `Smoky Chili-Crisp Fried Rice
3 cups cold rice. Sauce: 2 tbsp soy, 1 tsp sugar, 1 tsp sesame oil. 80g lap cheong/ham, sliced; 2 eggs beaten; 4 scallions; 100g peas; 2 garlic, minced; 1 tbsp chili crisp.
Wok high, smoking (2 min); char scallions 60 sec, out. Medium: sausage 2 min; garlic 20 sec; scramble eggs 30 sec. Rice in, flat, still 60 sec: crackle + gold edges + nutty smell = cue. Toss 1 min. Sauce on hot edges; peas + scallions; toss 30 sec; crisp on top.
Vars: shrimp + lime; mushroom + double crisp.
Tips: cold rice = separate grains; stillness = smoke; sauce on hot metal = no sog.`;

const MAX_CHARS = 600;

function checkGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) throw new Error(`gate: ${chars} characters, must be 1..${MAX_CHARS}`);
  if (text.trim().length === 0) throw new Error("gate: text is only whitespace");
  const must = ["Sauce:", "2 eggs", "scallions", "Vars:", "Tips:"];
  for (const m of must) if (!text.includes(m)) throw new Error(`gate: missing ${m}`);
  // Brief completeness: timed steps with heat levels must survive any edit.
  for (const t of ["Wok high", "Medium:", "60 sec", "30 sec"]) {
    if (!text.includes(t)) throw new Error(`brief: missing timed step ${t}`);
  }
  if (text.endsWith("\n")) throw new Error("verify: trailing newline would inflate the gate count");
}

function main(): void {
  checkGate(ENTRY);
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "entry.txt");
  const tmp = join(dir, ".entry.txt.tmp");
  writeFileSync(tmp, ENTRY, "utf8");
  renameSync(tmp, file);
  const written = readFileSync(file, "utf8");
  if (written !== ENTRY) throw new Error("verify: entry.txt mismatch");
  checkGate(written);
}

main();
