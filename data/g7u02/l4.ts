// Lesson G7U02 L4 - transcribed from curriculum/content/G7U02-L4-percent-of-a-number.md
import type { PracticeItem } from "../u04";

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
    ],
    answer: "5 is half of 10, and the part scales with the percent",
  },
  paired: "Find 25% of 48. -> Half is 24, half again -> 12",
  faded:
    "\"1% of 350: divide by 100 -> ___; so 3% of 350 = 3 x ___ = ___\" -> 3.5; 3.5; 10.5",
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
  },
  {
    n: 6, type: "short",
    question: "Find 75% of 48.",
    answer: "36",
    hints: [
      "75% = 50% + which benchmark?",
      "50% of 48 = 24; 25% of 48 = 12.",
      "24 + 12 = 36.",
    ],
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
  },
];
