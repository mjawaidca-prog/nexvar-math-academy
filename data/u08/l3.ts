// Lesson U08 L3 - transcribed from curriculum/content/U08-L3-area-of-a-triangle.md
import type { PracticeItem } from "../u04";
import type { U08LessonData } from "./index";

export const U08L3_GOAL =
  "I can find the area of a triangle by computing the area of the parallelogram with the same base and height and taking half - because two matching triangles fill it exactly.";

export const U08L3_VOCAB = [
  { term: "Diagonal", def: "a line from one corner of a parallelogram to the opposite corner; it cuts the parallelogram into two matching triangles." },
  { term: "Congruent", def: "exactly the same size and shape; the two triangles made by a diagonal are congruent, so their areas are equal." },
  { term: "Vertex", def: "a corner of a shape; a triangle's height is measured from the vertex opposite the base." },
  { term: "Height (of a triangle)", def: "the perpendicular distance from the base to the opposite vertex - still measured at a square corner, never along a slanted side." },
];

export const U08L3_TEACHING: U08LessonData["teaching"] = {
  workedExample:
    "A triangle with base 8 cm and height 6 cm. Step 1: Complete the parallelogram: same base 8 cm, same height 6 cm. Its area is 8 x 6 = 48 cm2. Step 2: A diagonal splits that parallelogram into two congruent triangles. Step 3: Each triangle is exactly half: A = 48 / 2 = 24 cm2. Formula: A = b x h / 2. Say it plainly: the / 2 is not decoration - it is there because the triangle is half of the same-base, same-height parallelogram.",
  selfExplanation: {
    prompt: "Why does the triangle formula divide by 2?",
    choices: [
      "Two congruent triangles fill the parallelogram with the same base and height, so one triangle is half of it",
      "All area answers must be halved",
      "Because triangles are half as tall as parallelograms",
    ],
    answer: "Two congruent triangles fill the parallelogram with the same base and height, so one triangle is half of it",
  },
  paired: "Base 10 cm, height 4 cm. -> Parallelogram would be 40 cm2, so the triangle is 40 / 2 = 20 cm2",
  faded:
    "\"Base 7 cm, height 6 cm: A = 7 x 6 / ___ = ___ cm2\" -> 2; 21 cm2",
  visuals: {
    workedExample: {
      kind: "polygons",
      shapes: [
        {
          preset: "scaleneTriangle",
          w: 8,
          h: 6,
          sideLabels: [null, "b = 8 cm", null],
          dashedHeight: { label: "h = 6 cm" },
          ghostParallelogram: true,
        },
      ],
      caption: "The dashed outline completes the parallelogram with the same base, 8 cm, and the same height, 6 cm: 8 × 6 = 48 cm². A diagonal splits it into two matching triangles, so this triangle is exactly half: 48 ÷ 2 = 24 cm².",
    },
    paired: {
      kind: "polygons",
      shapes: [
        {
          preset: "scaleneTriangle",
          w: 10,
          h: 4,
          sideLabels: [null, "b = 10 cm", null],
          dashedHeight: { label: "h = 4 cm" },
          ghostParallelogram: true,
        },
      ],
      caption: "The matching parallelogram would be 10 × 4 = 40 cm², so the triangle is half of it: 40 ÷ 2 = 20 cm².",
    },
  },
};

export const U08L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A triangle has base 6 cm and height 4 cm. Find its area.",
    answer: "12 cm2", accept: ["12 cm²", "12", "12 square cm"],
    hints: [
      "First build which shape in your head - the triangle or its parallelogram?",
      "The parallelogram is 6 x 4 = 24 squares; the triangle is half of it.",
      "A = 6 x 4 / 2 = 12 cm2.",
    ],
    wrongFeedback:
      "Build the parallelogram first (6 x 4 = 24), then halve it: A = 12 cm2.",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "scaleneTriangle",
          w: 6,
          h: 4,
          sideLabels: [null, "b = 6 cm", null],
          dashedHeight: { label: "h = 4 cm" },
          ghostParallelogram: true,
          areaLabel: "?",
        },
      ],
      caption: "The dashed outline is the parallelogram this triangle is half of: 6 cm by 4 cm. The ? is the triangle's share of it.",
    },
  },
  {
    n: 2, type: "short",
    question: "A triangle has base 10 m and height 8 m. Find its area.",
    answer: "40 m2", accept: ["40 m²", "40", "40 square m"],
    hints: [
      "What two steps does the formula have?",
      "Parallelogram: 10 x 8 = 80 squares; cut it on the diagonal.",
      "A = 80 / 2 = 40 m2.",
    ],
    wrongFeedback:
      "Parallelogram 10 x 8 = 80, halved: A = 40 m2.",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "scaleneTriangle",
          w: 10,
          h: 8,
          sideLabels: [null, "b = 10 m", null],
          dashedHeight: { label: "h = 8 m" },
          ghostParallelogram: true,
          areaLabel: "?",
        },
      ],
      caption: "Complete the parallelogram first — 10 m by 8 m — then take half of it. The ? is the triangle's area.",
    },
  },
  {
    n: 3, type: "mc",
    question: "A triangle has base 9 cm and height 6 cm. Its area is:",
    choices: ["54 cm2", "27 cm2", "15 cm2", "30 cm2"], answer: "27 cm2",
    hints: [
      "Which option is the full parallelogram - and what must happen to it?",
      "9 x 6 = 54 is the parallelogram; the triangle is one of the two matching halves.",
      "A = 54 / 2 = 27 cm2. (Option A forgets to halve.)",
    ],
    wrongFeedback:
      "You found the area of the whole parallelogram. A diagonal cuts it into two congruent triangles, so the triangle is exactly half: divide by 2.",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "scaleneTriangle",
          w: 9,
          h: 6,
          sideLabels: [null, "b = 9 cm", null],
          dashedHeight: { label: "h = 6 cm" },
          ghostParallelogram: true,
          areaLabel: "?",
        },
      ],
      caption: "The dashed parallelogram is 9 cm by 6 cm. One of the answer choices is that whole parallelogram — the triangle marked ? is only one of its two matching halves.",
    },
  },
  {
    n: 4, type: "short",
    question: "A triangular flag has a base of 30 cm and a height of 20 cm. How much fabric is in the flag?",
    answer: "300 cm2", accept: ["300 cm²", "300", "300 square cm"],
    hints: [
      "\"How much fabric\" asks for area - of which shape?",
      "The matching parallelogram is 30 x 20 = 600 squares of fabric; the flag is half of it.",
      "A = 600 / 2 = 300 cm2.",
    ],
    wrongFeedback:
      "The matching parallelogram is 30 x 20 = 600; the flag is half of it: 300 cm2 of fabric.",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "scaleneTriangle",
          w: 3,
          h: 2,
          sideLabels: [null, "b = 30 cm", null],
          dashedHeight: { label: "h = 20 cm" },
          areaLabel: "?",
        },
      ],
      caption: "The flag is a triangle with base 30 cm and height 20 cm. The ? is the amount of fabric in it, in square centimetres.",
    },
  },
  {
    n: 5, type: "short",
    question: "A triangle has base 7 cm and height 5 cm. Find its area.",
    answer: "17.5 cm2", accept: ["17.5 cm²", "17.5", "17.5 square cm"],
    hints: [
      "Compute the parallelogram first - what do you get?",
      "7 x 5 = 35 squares; half of 35 is 17 whole squares and one half-square.",
      "A = 35 / 2 = 17.5 cm2.",
    ],
    wrongFeedback:
      "7 x 5 = 35 for the parallelogram; half of 35 is 17.5 - A = 17.5 cm2. (A decimal area is fine.)",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "scaleneTriangle",
          w: 7,
          h: 5,
          sideLabels: [null, "b = 7 cm", null],
          dashedHeight: { label: "h = 5 cm" },
          ghostParallelogram: true,
          areaLabel: "?",
        },
      ],
      caption: "The matching parallelogram holds 7 × 5 = 35 squares. Half of 35 is 17 whole squares and one half-square — the ? is the triangle's area.",
    },
  },
  {
    n: 6, type: "mc",
    question: "Which triangle has an area of 18 cm2?",
    choices: ["Base 9 cm, height 2 cm", "Base 6 cm, height 6 cm", "Base 4 cm, height 8 cm", "Base 12 cm, height 2 cm"], answer: "Base 6 cm, height 6 cm",
    hints: [
      "What must b x h equal before halving?",
      "Halve each parallelogram: A) 18 / 2 = 9; B) 36 / 2 = 18; C) 32 / 2 = 16; D) 24 / 2 = 12.",
      "Only B gives 18 cm2.",
    ],
    wrongFeedback:
      "Halve each parallelogram: 9, 18, 16, 12 - only base 6 cm, height 6 cm gives 18 cm2.",
  },
  {
    n: 7, type: "short",
    question: "A triangular sail has a base of 4 m and a height of 3 m. What is the area of the sail?",
    answer: "6 m2", accept: ["6 m²", "6", "6 square m"],
    hints: [
      "Which formula - and does it end with / 2?",
      "Parallelogram 4 x 3 = 12; the sail is one matching half.",
      "A = 12 / 2 = 6 m2.",
    ],
    wrongFeedback:
      "Parallelogram 4 x 3 = 12, halved: A = 6 m2.",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "scaleneTriangle",
          w: 4,
          h: 3,
          sideLabels: [null, "b = 4 m", null],
          dashedHeight: { label: "h = 3 m" },
          areaLabel: "?",
        },
      ],
      caption: "The sail is a triangle with base 4 m and height 3 m. The ? is its area, in square metres.",
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Mina says: \"This triangle has base 12 cm and height 5 cm, so its area is 12 x 5 = 60 cm2.\" Find Mina's mistake and write the correct area.",
    answer: "30 cm2",
    accept: ["30 cm²", "30", "30 square cm", "Mina found the area of the whole parallelogram and forgot to halve it; A = 12 x 5 / 2 = 30 cm2", "12 x 5 / 2 = 30 cm2"],
    hints: [
      "Mina's 60 cm2 is a real area - of which shape?",
      "Draw the diagonal: the triangle is one of two congruent halves of the 60 cm2 parallelogram.",
      "A = 60 / 2 = 30 cm2.",
    ],
    wrongFeedback:
      "You found the area of the whole parallelogram. A diagonal cuts it into two congruent triangles, so the triangle is exactly half: divide by 2.",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "scaleneTriangle",
          w: 12,
          h: 5,
          sideLabels: [null, "b = 12 cm", null],
          dashedHeight: { label: "h = 5 cm" },
          ghostParallelogram: true,
          areaLabel: "?",
        },
      ],
      caption: "Mina's 60 cm² is a real area — it is the dashed parallelogram's, 12 cm by 5 cm. The triangle in front of you is one of the two matching halves of that parallelogram, and its area is marked ?.",
    },
  },
  {
    n: 9, type: "short",
    question: "A parallelogram banner with base 11 cm and height 6 cm is cut along a diagonal into two triangular flags. What is the area of each flag?",
    answer: "33 cm2", accept: ["33 cm²", "33", "33 square cm"],
    hints: [
      "First find the area of the whole banner.",
      "Banner: 11 x 6 = 66 cm2; the diagonal makes two congruent triangles.",
      "Each flag: 66 / 2 = 33 cm2.",
    ],
    wrongFeedback:
      "Whole banner first: 11 x 6 = 66 cm2; the diagonal splits it into two congruent triangles - each flag is 33 cm2.",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "parallelogram",
          w: 11,
          h: 6,
          sideLabels: ["b = 11 cm", null, null, null],
          dashedHeight: { label: "h = 6 cm" },
          areaLabel: "?",
          label: "the banner",
        },
        {
          preset: "scaleneTriangle",
          w: 11,
          h: 6,
          sideLabels: [null, "b = 11 cm", null],
          dashedHeight: { label: "h = 6 cm" },
          areaLabel: "?",
          label: "one flag",
        },
      ],
      caption: "The banner is a parallelogram, 11 cm by 6 cm — find its area first. Cutting it along a diagonal makes two matching triangular flags, so one flag's area, also marked ?, is the banner's area shared equally.",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - slanted side present",
    question: "A triangle has base 14 cm, height 9 cm, and a slanted side of 10 cm. Find its area.",
    answer: "63 cm2", accept: ["63 cm²", "63", "63 square cm"],
    hints: [
      "Three lengths are given - which one does the formula never use?",
      "Parallelogram: 14 x 9 = 126 squares; the 10 cm slant belongs to neither the base nor the perpendicular height. Halve the parallelogram.",
      "A = 126 / 2 = 63 cm2.",
    ],
    wrongFeedback:
      "The height is the perpendicular distance from the base to the opposite vertex. The slanted side is never the height - just as with parallelograms in L1.",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "scaleneTriangle",
          w: 14,
          h: 9,
          sideLabels: ["10 cm", "b = 14 cm", null],
          dashedHeight: { label: "h = 9 cm" },
          areaLabel: "?",
        },
      ],
      caption: "Three lengths are labelled: base 14 cm, height 9 cm — the dashed drop, at a square corner — and a slanted side of 10 cm. The formula never uses the slant. The ? is the triangle's area.",
    },
  },
];
