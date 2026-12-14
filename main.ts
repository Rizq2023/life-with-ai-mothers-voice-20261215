// Delegating discipline works. Unfortunately, it found the one voice that works.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const joke =
  "I asked my assistant to stop my doomscrolling. It now reads my screen time aloud in my mother's voice.";

if (joke.length < 1 || joke.length > 140) throw new Error("expected 1-140 characters");
if (joke.split("\n").length !== 1) throw new Error("expected a single line");
// No stray whitespace: the line should read like a confession, not a form.
if (joke !== joke.trim()) throw new Error("trim the edges first");
if (/ {2,}|\t/.test(joke)) throw new Error("irregular spacing inside line");
// Each noun earns its place: assistant, doomscrolling, screen time, mother.
for (const needed of ["assistant", "doomscrolling", "screen time", "mother's voice"]) {
  if (!joke.includes(needed)) throw new Error(`load-bearing detail lost: ${needed}`);
}
// The closer must be the mother's voice, nothing after the punchline.
if (!joke.endsWith("mother's voice.")) throw new Error("punchline must end the line");
// Two beats only: the request, then the consequence.
if (joke.split(". ").length !== 2) throw new Error("expected exactly two beats");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${joke}\n`, "utf8");
if (readFileSync("/output/entry.txt", "utf8").trim() !== joke) {
  throw new Error("written entry does not match source line");
}
console.log(`${joke.length} characters written`);
