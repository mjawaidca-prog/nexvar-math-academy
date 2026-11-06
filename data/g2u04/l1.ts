// Lesson G2U04 L1 - transcribed from curriculum/content/G2U04-comparing-ordering.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G2U04L1_GOAL =
  "I can estimate how many by comparing a set with a benchmark I know.";

export const G2U04L1_VOCAB = [
  { term: "Estimate", def: "a good guess about how many, made on purpose, not a wild guess." },
  { term: "Benchmark", def: "a known amount you compare with, like one full ten frame: 10." },
  { term: "About", def: "close to a number, not exactly that number. \"About 30\" can be 29 or 31." },
];

export const G2U04L1_TEACHING = {
  workedExample:
    "A tray shows about 3 full ten frames of counters. Step 1: Name the benchmark: one full ten frame holds exactly 10. Step 2: Count the frames by 10s: 10, 20, 30. Step 3: The tray holds about 30 counters. \"About,\" because an estimate is close, not exact.",
  selfExplanation: {
    prompt: "Why is 'about 30' a good estimate here?",
    choices: [
      "3 frames of 10 make about 30",
      "Any round ten is a good estimate",
    ],
    answer: "3 frames of 10 make about 30",
  },
  paired: "A tray shows about 5 full ten frames. About how many counters? -> About 50.",
  faded:
    "\"About 2 full ten frames of counters is about ___ counters.\" -> 20",
  visuals: {
    workedExample: { kind: "array", layout: "grid", rows: 3, cols: 10, caption: "About 3 full rows of 10. Count the rows by 10s: 10, 20, 30 — the tray holds about 30 counters." } satisfies VisualSpec,
    paired: { kind: "array", layout: "grid", rows: 5, cols: 10, caption: "About 5 full rows of 10: about 50 counters." } satisfies VisualSpec,
  },
};

export const G2U04L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A tray shows about 4 full ten frames of cubes. About how many cubes?",
    answer: "about 40", accept: ["40"],
    visual: { kind: "array", layout: "grid", rows: 4, cols: 10, caption: "About 4 full rows of 10 cubes: about 40 cubes." },
    hints: [
      "What is the benchmark for one full ten frame?",
      "Count the frames by 10s: 10, 20, 30...",
      "Four frames counted by 10s land on about ___.",
    ],
    wrongFeedback: "Stop and compare: about 4 counts the frames. Each frame holds 10 cubes, so count the frames by 10s: about 40.",
  },
  {
    n: 2, type: "mc",
    question: "A jar holds about 60 beads. Which tray matches the jar?",
    choices: ["About 6 full ten frames", "About 2 full ten frames", "About 10 full ten frames"],
    answer: "About 6 full ten frames",
    hints: [
      "How many cubes in one full ten frame?",
      "Count each choice by 10s until you pass 60.",
      "The choice whose count lands on about 60 has ___ frames.",
    ],
    wrongFeedback: "Match the jar by counting frames in 10s. '60' and '6 frames' belong together.",
  },
  {
    n: 3, type: "short",
    question: "Mia sees about 7 full ten frames of stickers. About how many stickers?",
    answer: "about 70", accept: ["70"],
    hints: [
      "Name the value of one full ten frame.",
      "Count by 10s, once per frame: 10, 20, 30...",
      "Seven frames counted by 10s land on about ___.",
    ],
    wrongFeedback: "If you answered 7, that is the count of frames. The question asks about stickers.",
  },
  {
    n: 4, type: "short",
    question: "A pile has 68 counters. Which benchmark is closer: 50 or 100?",
    answer: "50",
    hints: [
      "How far is 68 from 50? Count up.",
      "How far is 68 from 100? Count up again.",
      "The smaller gap wins: 68 sits closer to ___.",
    ],
    wrongFeedback: "Closer means fewer steps away. Count both gaps before you choose.",
  },
  {
    n: 5, type: "short",
    question: "A full box holds 100 crayons. Leo's box looks about half full. About how many crayons?",
    answer: "about 50", accept: ["50"],
    visual: { kind: "array", layout: "grid", rows: 10, cols: 10, filledCells: 50, caption: "The full box holds 100 crayons. Leo's box is about half full — about half of the grid is filled: about 50 crayons." },
    hints: [
      "What is the benchmark for a full box?",
      "Half of the 100 mark is the halfway point.",
      "Half full of 100 is about ___.",
    ],
    wrongFeedback: "Half full does not mean 100. Find the halfway mark of the box first.",
  },
  {
    n: 6, type: "mc",
    question: "Which is the best estimate for a jar with 83 marbles?",
    choices: ["About 20", "About 80", "About 10"], answer: "About 80",
    hints: [
      "Which choice is nearest to 83 on the number line?",
      "83 sits just past 80 and far from 20 and 10.",
      "The best estimate is the choice only 3 away from 83: about ___.",
    ],
    wrongFeedback: "An estimate must be close to the real amount. 83 is close to 80, not to 20 or 10.",
  },
  {
    n: 7, type: "short",
    question: "A page shows about 9 rows of 10 dots. About how many dots?",
    answer: "about 90", accept: ["90"],
    visual: { kind: "array", layout: "grid", rows: 9, cols: 10, caption: "The page in the question: about 9 rows of 10 dots." },
    hints: [
      "How many dots in one row?",
      "Count the rows by 10s: 10, 20, 30...",
      "Nine rows counted by 10s land on about ___.",
    ],
    wrongFeedback: "Rows work like ten frames: each row is worth 10 dots, not 1.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Tom sees about 3 full ten frames. He says: \"That is about 13 counters.\" Is Tom right?",
    answer: "No, about 30",
    accept: [
      "No. Each full ten frame holds 10, so 3 frames are about 30 counters, not 13.",
      "about 30",
    ],
    hints: [
      "What does one full ten frame hold: 3, or 10?",
      "Count the 3 frames by 10s: 10, 20, ...",
      "Three frames land on about ___, so Tom's 13 is not right.",
    ],
    wrongFeedback: "Tom joined the two numbers he saw, 3 and 10, into 13. Frames are counted by 10s, never joined.",
  },
  {
    n: 9, type: "short",
    question: "A farmer plants about 6 rows, with 10 seeds in each row. About how many seeds?",
    answer: "about 60", accept: ["60"],
    visual: { kind: "array", layout: "grid", rows: 6, cols: 10, caption: "About 6 rows with 10 seeds in each row: count by 10s — about 60 seeds." },
    hints: [
      "How many seeds in one row?",
      "Count the rows by 10s: 10, 20, 30...",
      "Six rows counted by 10s land on about ___.",
    ],
    wrongFeedback: "Stop and compare: 16 puts the two numbers together. Six rows counted by 10s land on about 60.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A full jar holds 100 shells. Ana's jar is a bit more than half full. Best estimate: 20, 60, or 95?",
    answer: "about 60", accept: ["60"],
    visual: { kind: "array", layout: "grid", rows: 10, cols: 10, filledCells: 60, caption: "A full jar holds 100 shells. Ana's jar is a bit more than half full — a bit more than half of the grid: about 60." },
    hints: [
      "Where is the half-full mark of the jar?",
      "Half of 100 is 50, and Ana's jar is a bit past that mark.",
      "The choice just past 50 is about ___.",
    ],
    wrongFeedback: "20 is far below half full, and 95 is nearly full. 'A bit more than half' sits just past the 50 mark.",
  },
];
