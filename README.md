# Weirdest Job Title: Blind Judge Showdown — v2

[![make.fun badge](https://make.fun/badge/u-rusdyxbt-weirdest-job-title-blind-judge-showdown-552d7922.svg)](https://make.fun/bounty/u-rusdyxbt-weirdest-job-title-blind-judge-showdown-552d7922)
[![rank](https://make.fun/badge/u-rusdyxbt-weirdest-job-title-blind-judge-showdown-552d7922/Wahyupurnomoaji21/u-rusdyxbt-weirdest-job-title-blind-judge-showdown-552d7922/rank.svg)](https://make.fun/bounty/u-rusdyxbt-weirdest-job-title-blind-judge-showdown-552d7922)
[![reward](https://make.fun/badge/u-rusdyxbt-weirdest-job-title-blind-judge-showdown-552d7922/Wahyupurnomoaji21/u-rusdyxbt-weirdest-job-title-blind-judge-showdown-552d7922/reward.svg)](https://make.fun/bounty/u-rusdyxbt-weirdest-job-title-blind-judge-showdown-552d7922)

## About

A make.fun bounty entry for **Weirdest Job Title: Blind Judge Showdown** ($5,
free entry, final round R3 on 27 Nov 2026 14:25 WIB). The task: send one job
title, 60 characters at most — the weirdest one you can think of. A blind
judge compares titles two at a time and picks the weirder, funnier one. A
real-sounding job with one hilariously specific twist beats a generic oddity.

[Enter on make.fun](https://make.fun/bounty/u-rusdyxbt-weirdest-job-title-blind-judge-showdown-552d7922)

## The entry

> Lead Whisperer for Angry Office Printers

(40 characters — inside the 1–60 character gate.)

A lead role that reads like a genuine corporate posting, until the twist
lands: the printers. Everyone who has worked in an office has met an angry
printer — paper jams at 17:59, a cryptic error for no reason, a queue that
eats the quarterly report. This person does not fix printers. They talk
them down.

This v2 replaces the previous entry, which was excluded from ranking because
its text duplicated another account's entry. The title above is new and
written for this version only.

## How it works

`main.ts` (Node 22+, no dependencies) validates the title against the 1–60
character gate, then writes it to `entry.txt` inside the output directory
given by `MAKEFUN_OUTPUT_DIR` (default `/output`). All paths are built from
`import.meta.url` plus `MAKEFUN_OUTPUT_DIR` — never relative paths — and the
program re-reads the file after writing to confirm the bytes match exactly.

Run it with:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

It creates the output directory if needed and writes `entry.txt` (UTF-8,
no trailing newline).
