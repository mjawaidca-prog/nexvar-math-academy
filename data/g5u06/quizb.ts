// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G5U06-fraction-add-subtract.md (outcome AB-G5-5N6)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G5U06_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Add: 2/13 + 6/13 = ___",
    answer: "8/13",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Subtract: 11/15 - 6/15 = ___ (simplest form)",
    answer: "1/3", accept: ["5/15"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Add, giving the sum in simplest form: 7/16 + 1/16 = ?",
    choices: ["8/32", "1/2", "8/16", "7/16"], answer: "1/2",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Add: 9/10 + 6/10 = ___ (give a mixed number in simplest form)",
    answer: "1 1/2", accept: ["15/10", "1 5/10"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "On a hike, Ana has walked 4/9 of the trail. After the next stretch she has walked another 3/9 of the trail. What fraction of the trail has she walked in all?",
    answer: "7/9 of the trail", accept: ["7/9"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Subtract: 7 6/11 - 3 1/11 = ___",
    answer: "4 5/11",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Subtract, giving the answer in simplest form: 5 3/8 - 2 5/8 = ?",
    choices: ["3 2/8", "2 3/4", "3 6/8", "2 6/8"], answer: "2 3/4",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ben subtracts 5/6 - 2/6 and writes 3/0, \"because 5 - 2 = 3 and 6 - 6 = 0.\" Find Ben's mistake and write the correct difference.",
    answer: "1/2", accept: ["Ben subtracted the denominators. The denominator is never subtracted - it names the part size (and a whole cannot be split into 0 parts): 5/6 - 2/6 = 3/6 = 1/2.", "3/6 = 1/2"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Subtract: 6 3/10 - 3 7/10 = ___ (simplest form)",
    answer: "2 3/5", accept: ["2 6/10"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A water cooler held 5 4/7 L. A class drank 2 6/7 L, then the teacher added 1 5/7 L. How much water is in the cooler now?",
    answer: "4 3/7 L", accept: ["4 3/7 L (Step 1: 5 4/7 - 2 6/7 -> regroup 4 11/7 - 2 6/7 = 2 5/7. Step 2: 2 5/7 + 1 5/7 = 3 10/7 = 4 3/7)", "4 3/7"],
    hints: ["", "", ""],
  },
];
