// Quiz A - first attempt form
// Transcribed from curriculum/content/C10U01-measurement-systems.md (outcome AB-MAT10C-M1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const C10U01_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Convert 4.2 km to metres.",
    answer: "4200 m", accept: ["4,200 m"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "Which unit is best for the length of a smartphone?",
    choices: ["km", "m", "cm", "mi"], answer: "cm",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Convert 15 in to centimetres. (Factor: 1 in = 2.54 cm.)",
    answer: "38.1 cm",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Find the perimeter of a rectangular yard 11 m long and 6 m wide.",
    answer: "34 m",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Find the circumference of a circle with radius 5 cm. (Use pi = 3.14.)",
    answer: "31.4 cm",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Which is a reasonable length for a school bus?",
    choices: ["1.2 m", "12 m", "120 m", "1200 m"], answer: "12 m",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A square has perimeter 36 in. Find the length of one side.",
    answer: "9 in",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Nia converts 90 cm to inches by writing 90 x 2.54 = 228.6 in. (Factor: 1 in = 2.54 cm.) Find Nia's mistake and give the correct conversion.",
    answer: "About 35.4 in - she multiplied instead of dividing; inches are the larger unit, so the count must shrink: 90 / 2.54 is about 35.4 in", accept: ["She multiplied instead of dividing. Inches are the larger unit, so the count must shrink: 90 / 2.54 is about 35.4 in. Reasonableness check: 90 cm is just under a metre - about 36 in - nowhere near 228.6 in."],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A photo frame is 30 cm wide and 40 cm long. Ribbon is glued around its outer edge. How many metres of ribbon are needed?",
    answer: "1.4 m", accept: ["1.4 m (P = 2(30 + 40) = 140 cm = 1.4 m)"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A garden hose is 75 ft long. A garden path is 20 m long. Is the hose long enough to run the full length of the path with 2 m of hose to spare? Justify with a conversion. (Factor: 1 ft = 30.48 cm.)",
    answer: "Yes - the hose is 75 x 30.48 = 2286 cm = 22.86 m, and 22.86 m is more than the 22 m needed (20 m path + 2 m spare)", accept: ["Yes. Hose: 75 x 30.48 = 2286 cm = 22.86 m. Needed: 20 + 2 = 22 m. 22.86 > 22, so the hose reaches with about 0.86 m beyond the required spare.", "Yes; 22.86 m > 22 m", "Yes - 22.86 m"],
    hints: ["", "", ""],
  },
];
