// Weirdest Job Title — v2 entry
//
// One job title, written to entry.txt in the grader's output directory.
// The title below is the whole submission: a lead role that sounds like a
// genuine corporate posting, until the twist lands — the printers. Everyone
// who has worked in an office has met an angry printer: paper jams at 17:59,
// "PC LOAD LETTER" for no reason, a queue that eats the quarterly report.
// This person does not fix printers. They talk them down.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const JOB_TITLE = "Lead Whisperer for Angry Office Printers";

const GATE_MIN = 1;
const GATE_MAX = 60;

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

function main(): void {
  const here = fileURLToPath(import.meta.url);
  console.log(`weirdest-job-title-v2: starting from ${here}`);

  if (!titleIsValid(JOB_TITLE)) {
    fail(
      `title must be ${GATE_MIN}-${GATE_MAX} chars, got ${JOB_TITLE.length}: ${JSON.stringify(JOB_TITLE)}`,
    );
  }

  const dir = outputDirectory();
  const target = resolve(dir, "entry.txt");

  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
  }
  writeFileSync(target, JOB_TITLE, { encoding: "utf8" });

  const written = readFileSync(target, { encoding: "utf8" });
  if (written !== JOB_TITLE) {
    fail(`wrote ${JSON.stringify(written)} but expected ${JSON.stringify(JOB_TITLE)}`);
  }

  console.log(
    `weirdest-job-title-v2: wrote ${JOB_TITLE.length}-char title to ${target}`,
  );
}

main();
