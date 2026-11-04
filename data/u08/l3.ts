// Lesson U08 L3 - transcribed from curriculum/content/U08-L3-area-of-a-triangle.md
import type { PracticeItem } from "../u04";

export const U08L3_GOAL =
  "I can find the area of a triangle by computing the area of the parallelogram with the same base and height and taking half - because two matching triangles fill it exactly.";

export const U08L3_VOCAB = [
  { term: "Diagonal", def: "a line from one corner of a parallelogram to the opposite corner; it cuts the parallelogram into two matching triangles." },
  { term: "Congruent", def: "exactly the same size and shape; the two triangles made by a diagonal are congruent, so their areas are equal." },
  { term: "Vertex", def: "a corner of a shape; a triangle's height is measured from the vertex opposite the base." },
  { term: "Height (of a triangle)", def: "the perpendicular distance from the base to the opposite vertex - still measured at a square corner, never along a slanted side." },
];

export const U08L3_TEACHING = {
  workedExample:
    "A triangle with base 8 cm and height 6 cm. Step 1: Complete the parallelogram: same base 8 cm, same height 6 cm. Its area is 8 x 6 = 48 cm2. Step 2: A diagonal splits that parallelogram into two congruent triangles. Step 3: Each triangle is exactly half: A = 48 / 2 = 24 cm2. Formula: A = b x h / 2. Say it plainly: the / 2 is not decoration - it is there because the triangle is half of the same-base, same-height parallelogram.",
  selfExplanation: {
    prompt: "Why does the triangle formula divide by 2?",
    choices: [
      "Two congruent triangles fill the parallelogram with the same base and height, so one triangle is half of it",
      "All area answers must be halved",
    ],
    answer: "Two congruent triangles fill the parallelogram with the same base and height, so one triangle is half of it",
  },
  paired: "Base 10 cm, height 4 cm. -> Parallelogram would be 40 cm2, so the triangle is 40 / 2 = 20 cm2",
  faded:
    "\"Base 7 cm, height 6 cm: A = 7 x 6 / ___ = ___ cm2\" -> 2; 21 cm2",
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
  },
];
