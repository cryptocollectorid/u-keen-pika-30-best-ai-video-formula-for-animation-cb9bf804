// Best AI Video Formula for Animation — Lock Character, Sound & Quality
// Writes the complete formula (<=1000 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Self-contained: no network, no secrets, no reads outside this repo.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The formula is assembled from parts so each section stays editable;
// joining with "\n" reproduces the exact text below (no trailing newline).
const PARTS: string[] = [
  "AI ANIMATION FORMULA — LOCK CHAR, SOUND, QUALITY",
  "TEMPLATE: [CHAR]+[ACTION]+[SETTING]+[LIGHT]+[STYLE]+[CAMERA], same order every scene.",
  "FLOW: 1 sheet 2 ref frame 3 seed 4 gen 5 check vs sheet 6 fix drift 7 sound 8 edit.",
  "TOOLS: Midjourney v6 (img2img ref), Runway Gen-4/Kling 2.1 (video), ElevenLabs (voice), CapCut (edit).",
  'CHAR LOCK: sheet: "Milo: small orange tabby, big green eyes, blue knitted scarf"; seed 42; ref image every scene; never re-describe.',
  "SOUND LOCK: 1 voice/char — ElevenLabs clone, Milo warm meow; SFX soft rain; music gentle piano 60bpm, same track all scenes.",
  "QUALITY LOCK: 9:16, 24fps, Pixar-style 3D, soft warm light, motion 5/10, no morph, no style drift.",
  "NEG: no extra limbs, no text, no watermark.",
  "MILO: S1 Milo walks alone, gentle rain, lantern unlit. S2 lantern lights warm gold, rain turns to sparkles. S3 Milo shares light with friends under one big umbrella.",
  "HANDOFF: last frame = next scene ref; keep seed, sheet, voice, music; re-check sheet each scene.",
];
const entry = PARTS.join("\n");

// Gate self-check: the sealed scorer requires UTF-8 text of 1..1000 chars,
// not only whitespace. Fail loudly instead of writing an invalid entry.
const len = [...entry].length;
if (len < 1 || len > 1000 || entry.trim().length === 0) {
  throw new Error(`entry length ${len} is outside the 1..1000 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
