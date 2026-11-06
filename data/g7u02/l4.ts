// Lesson G7U02 L4 - transcribed from curriculum/content/G7U02-L4-percent-of-a-number.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G7U02L4_GOAL =
  "I can find any percent from 1% to 100% of a number by building it from friendly chunks - 10%, 5%, 1% and the benchmark percents 25%, 50%, 75% - on a hundred grid.";

export const G7U02L4_VOCAB = [
  { term: "Percent", def: "\"per hundred\": 35% means 35 out of every 100, the fraction 35/100." },
  { term: "Whole", def: "the full amount a percent is taken of: in \"30% of 90\", the whole is 90." },
  { term: "Part", def: "the amount the percent picks out: in \"30% of 90 = 27\", the part is 27." },
  { term: "Chunking", def: "building a percent from pieces you can find instantly: 35% = 25% + 10%." },
];

export const G7U02L4_TEACHING = {
  workedExample:
    "Find 10%, 5% and 1% of 240. Step 1: Percent means \"out of 100\", and 100% of 240 is 240 itself. Step 2: 10% is one tenth of the whole: 240 / 10 = 24. On the hundred grid, that is one full row of the ten rows. Step 3: 5% is half of 10%: 24 / 2 = 12. And 1% is one hundredth: 240 / 100 = 2.4. Step 4: The benchmarks ride along free: 50% = half = 120; 25% = half of a half = 60; 75% = 50% + 25% = 180. Say it plainly: if you can find 10%, 5%, 1%, 25%, 50% and 75% of anything, you can build EVERY percent from 1 to 100 - the rest is addition.",
  selfExplanation: {
    prompt: "5% of a number is found by halving 10% because...",
    choices: [
      "5 is half of 10, and the part scales with the percent",
      "Halving is always the second step in math",
      "Because 10% is found by dividing by 100",
    ],
    answer: "5 is half of 10, and the part scales with the percent",
  },
  paired: "Find 25% of 48. -> Half is 24, half again -> 12",
  faded:
    "\"1% of 350: divide by 100 -> ___; so 3% of 350 = 3 x ___ = ___\" -> 3.5; 3.5; 10.5",
  visuals: {
    workedExample: {
      kind: "array",
      layout: "grid",
      rows: 10,
      cols: 10,
      cell: "tile",
      filledCells: 10,
      caption: "The hundred grid for 240: one full row of the ten rows is 10% of the whole, and 10% of 240 is 24. Half that row is 5% = 12; a single cell is 1% = 2.4. The benchmarks ride along: 50% = 120, 25% = 60, 75% = 180."
    } satisfies VisualSpec,
    paired: {
      kind: "array",
      layout: "grid",
      rows: 10,
      cols: 10,
      cell: "tile",
      filledCells: 25,
      caption: "25 of the 100 cells shaded: 25% is a benchmark — half of a half. Of 48: half is 24, half again is the part this grid picks out."
    } satisfies VisualSpec,
  },
};

export const G7U02L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find 50% of 84.",
    answer: "42",
    hints: [
      "50% is which benchmark fraction?",
      "Half of the whole: shade 50 of 100 cells on the hundred grid.",
      "84 / 2 = 42.",
    ],
    wrongFeedback:
      "50% is the benchmark half - shade half the hundred grid. Half of the whole 84 is 84 / 2 = 42.",
    visual: {
      kind: "array",
      layout: "grid",
      rows: 10,
      cols: 10,
      cell: "tile",
      filledCells: 50,
      caption: "Half the grid shaded: 50% is the benchmark fraction 1/2, so the part is half of the whole, 84."
    },
  },
  {
    n: 2, type: "short",
    question: "Find 25% of 60.",
    answer: "15",
    hints: [
      "25% is a benchmark - what fraction is it?",
      "Halve, then halve again: 60 -> 30 -> ?",
      "Half of half of 60 = 15.",
    ],
    wrongFeedback:
      "25% is a quarter - half of a half. Halve the whole: 60 -> 30; halve again: 30 -> 15. So 25% of 60 is 15.",
    visual: {
      kind: "array",
      layout: "grid",
      rows: 10,
      cols: 10,
      cell: "tile",
      filledCells: 25,
      caption: "A quarter of the grid shaded: 25% means halve, then halve again — 60 → 30 → the part."
    },
  },
  {
    n: 3, type: "mc",
    question: "10% of 250 =",
    choices: ["2.5", "25", "250", "2,500"], answer: "25",
    hints: [
      "10% means one tenth - what happens to a number when you take a tenth of it?",
      "A tenth of 250: shift every digit one place smaller - or divide by 10.",
      "250 / 10 = 25. (2.5 is 1%; 2,500 is x10, the wrong direction.)",
    ],
    wrongFeedback:
      "10% means one tenth of the whole, so divide by 10 - every digit shifts one place smaller: 250 / 10 = 25. (2.5 is 1%, one shift too many; 2,500 multiplies instead of dividing.)",
    visual: {
      kind: "array",
      layout: "grid",
      rows: 10,
      cols: 10,
      cell: "tile",
      filledCells: 10,
      caption: "One row of ten shaded: 10% is one tenth of the whole. Taking a tenth of 250 shifts every digit one place smaller — divide by 10."
    },
  },
  {
    n: 4, type: "short",
    question: "Find 30% of 90.",
    answer: "27",
    hints: [
      "30% is three chunks of which unit chunk?",
      "10% of 90 = 9; you need three of those.",
      "3 x 9 = 27.",
    ],
    wrongFeedback:
      "Build 30% from the unit chunk: 10% of 90 = 9, and 30% is three of those chunks - 3 x 9 = 27.",
    visual: {
      kind: "array",
      layout: "grid",
      rows: 10,
      cols: 10,
      cell: "tile",
      filledCells: 30,
      caption: "Three full rows shaded: 30% is three chunks of 10%. One chunk of 90 is 9 — stack three of them."
    },
  },
  {
    n: 5, type: "short",
    question: "A class has 40 students, and 35% of them walk to school. How many students walk?",
    answer: "14 students", accept: ["14"],
    hints: [
      "Build 35% from benchmarks: which two chunks add to 35?",
      "25% of 40 = 10 and 10% of 40 = 4 - now combine.",
      "10 + 4 = 14 students.",
    ],
    wrongFeedback:
      "Chunk 35% into benchmarks that add to 35: 25% + 10%. Of 40 students, 25% is 10 and 10% is 4 - combine the chunks: 10 + 4 = 14 students walk.",
    visual: {
      kind: "array",
      layout: "grid",
      rows: 10,
      cols: 10,
      cell: "tile",
      filledCells: 35,
      caption: "35% built from benchmarks: a quarter of the grid (25%) plus one row (10%). Of 40 students, those chunks are 10 and 4 — combine them."
    },
  },
  {
    n: 6, type: "short",
    question: "Find 75% of 56.",
    answer: "42",
    hints: [
      "75% = 50% + which benchmark?",
      "50% of 56 = 28; 25% of 56 = 14.",
      "28 + 14 = 42.",
    ],
    wrongFeedback:
      "Build 75% from benchmarks: 50% + 25%. Of 56, 50% is 28 and 25% is 14 - add the chunks: 28 + 14 = 42.",
    visual: {
      kind: "array",
      layout: "grid",
      rows: 10,
      cols: 10,
      cell: "tile",
      filledCells: 75,
      caption: "75% shaded: 50% plus 25%. Of 56, those chunks are 28 and 14 — the part is their sum."
    },
  },
  {
    n: 7, type: "short",
    question: "Find 5% of 300.",
    answer: "15",
    hints: [
      "5% is half of which chunk?",
      "10% of 300 = 30; halve it.",
      "30 / 2 = 15.",
    ],
    wrongFeedback:
      "5% is half of the 10% chunk: 10% of 300 = 30, and half of that is 15.",
    visual: {
      kind: "array",
      layout: "grid",
      rows: 10,
      cols: 10,
      cell: "tile",
      filledCells: 5,
      caption: "Half of one row shaded: 5% is half of the 10% chunk. 10% of 300 is 30 — halve it."
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ken needs 40% of 70. He computes 70 / 40 = 1.75 and says, \"Percent means divide by the percent.\" Find Ken's mistake and give the correct value.",
    answer: "28", accept: ["Ken divided by the percent instead of taking the percent OF the number. Percent means \"out of 100\", not \"divide by the percent number\". Build it: 10% of 70 = 7, so 40% = 4 x 7 = 28.", "40% of 70 = 28"],
    hints: [
      "Sanity check first: 40% of 70 should be a bit less than half of 70 - is 1.75 anywhere near?",
      "Show the chunk build on the grid: find 10% of 70, then stack four of them.",
      "10% = 7; 40% = 4 x 7 = 28. Ken's 1.75 fails the reasonableness test by a mile.",
    ],
    wrongFeedback:
      "Percent means \"out of 100\". 40% of 70 is a chunk OF 70 - build it from 10% pieces: 10% of 70 is 7, so 40% is 28. Dividing 70 by 40 answers a question nobody asked.",
    visual: {
      kind: "array",
      layout: "grid",
      rows: 10,
      cols: 10,
      cell: "tile",
      filledCells: 40,
      caption: "40% shaded is four 10% rows — a chunk OF the number 70, not 70 divided by 40. One row of 70 is 7; Ken's 1.75 is nowhere near the 'a bit less than half of 70' this picture demands."
    },
  },
  {
    n: 9, type: "short",
    question: "A novel has 200 pages. Mariam has read 60% of it. How many pages has she read?",
    answer: "120 pages", accept: ["120"],
    hints: [
      "60% chunks nicely as 50% + 10% - or as six 10% chunks. Pick one.",
      "10% of 200 = 20; six chunks -> 6 x 20.",
      "120 pages.",
    ],
    wrongFeedback:
      "Build 60% from the unit chunk: 10% of 200 pages = 20 pages, and 60% is six chunks - 6 x 20 = 120 pages read.",
    visual: {
      kind: "array",
      layout: "grid",
      rows: 10,
      cols: 10,
      cell: "tile",
      filledCells: 60,
      caption: "60% shaded: build it as 50% + 10%, or as six 10% chunks. Of 200 pages, one chunk is 20 pages."
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Find 90% of 130. (There is a one-subtraction shortcut.)",
    answer: "117",
    hints: [
      "90% is close to the whole thing - what is 100% of 130, and what chunk is missing?",
      "90% = 100% - 10%. Find 10% of 130.",
      "130 - 13 = 117.",
    ],
    wrongFeedback:
      "90% of 130 is nine 10% chunks: 10% of 130 is 13, so 90% is 9 x 13 = 117. (Or count back from the whole: 130 - 13 = 117.)",
    visual: {
      kind: "array",
      layout: "grid",
      rows: 10,
      cols: 10,
      cell: "tile",
      filledCells: 90,
      caption: "90% shaded — and the UNSHADED strip is the shortcut: it is one 10% row. The whole is 130, one row is 13, so the shaded part is the whole minus that strip."
    },
  },
];
