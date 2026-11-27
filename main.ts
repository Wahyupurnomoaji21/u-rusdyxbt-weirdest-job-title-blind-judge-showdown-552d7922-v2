// Weirdest Job Title — v2 entry
//
// One job title, written to entry.txt in the grader's output directory.
// The title below is the whole submission: a lead role that sounds like a
// genuine corporate posting, until the twist lands — the printers.
//
// Why this title works: everyone who has worked in an office has met an
// angry printer — paper jams at 17:59, "PC LOAD LETTER" for no reason, a
// queue that eats the quarterly report. This person does not fix printers.
// They talk them down.
//
// Layout of this file:
//   1. the entry title and its character gate,
//   2. small helpers (failure, validation, output directory),
//   3. the two pipeline steps — buildEntry() then writeEntryFile(),
//   4. main(), which wires the steps together in order.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

// --- 1. Entry title and character gate -------------------------------------

// The submission itself: one job title, 1–60 characters.
const JOB_TITLE = "Lead Whisperer for Angry Office Printers";

const GATE_MIN = 1;
const GATE_MAX = 60;

// --- 2. Helpers -------------------------------------------------------------

function fail(message: string): never {
  throw new Error(`[weirdest-job-title-v2] ${message}`);
}

function titleIsValid(title: string): boolean {
  const trimmed = title.trim();
  return (
    title.length >= GATE_MIN &&
    title.length <= GATE_MAX &&
    trimmed.length > 0 &&
    title === trimmed
  );
}

function outputDirectory(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv.trim().length > 0) {
    return resolve(fromEnv);
  }
  return resolve("/output");
}

// --- 3. Pipeline steps ------------------------------------------------------

// Entry determination: pick the single title this program submits and
// validate it against the competition gate before anything is written.
function buildEntry(): string {
  if (!titleIsValid(JOB_TITLE)) {
    fail(
      `title must be ${GATE_MIN}-${GATE_MAX} chars, got ${JOB_TITLE.length}: ${JSON.stringify(JOB_TITLE)}`,
    );
  }
  return JOB_TITLE;
}

// Output writing: create the directory if needed, write entry.txt, then
// re-read it and confirm the bytes match exactly before reporting success.
function writeEntryFile(dir: string, title: string): string {
  const target = resolve(dir, "entry.txt");
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
  }
  writeFileSync(target, title, { encoding: "utf8" });

  const written = readFileSync(target, { encoding: "utf8" });
  if (written !== title) {
    fail(`wrote ${JSON.stringify(written)} but expected ${JSON.stringify(title)}`);
  }
  return target;
}

// --- 4. Entry point ---------------------------------------------------------

function main(): void {
  const here = fileURLToPath(import.meta.url);
  console.log(`weirdest-job-title-v2: starting from ${here}`);

  const title = buildEntry();
  const target = writeEntryFile(outputDirectory(), title);

  console.log(
    `weirdest-job-title-v2: wrote ${title.length}-char title to ${target}`,
  );
}

main();
