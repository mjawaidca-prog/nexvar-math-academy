// Quiz B - retake form, parallel to Quiz A
// Transcribed from curriculum/content/G2U05-add-subtract-100.md (outcome AB-MAT2-N2)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G2U05_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "7 + 8 = ___",
    answer: "15",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "17 - 8 = ___",
    answer: "9",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "4 + 8 + 9 = ___",
    choices: ["19", "20", "21", "22"], answer: "21",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "48 + 6 = ___",
    answer: "54",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "39 + 47 = ___",
    answer: "86",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "85 - 58 = ___",
    answer: "27",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "□ - 34 = 52. □ = ___",
    answer: "86",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ruth does 72 - 35. She says: \"5 - 2 = 3 and 7 - 3 = 4, so the answer is 43.\" What is the correct difference?",
    answer: "37",
    accept: ["Ruth flipped the ones - she took 2 from 5, but the problem takes 5 from 2. Subtraction keeps its direction. Counting on from 35 to 72 gives 37. (Check: 37 + 35 = 72.)"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A rope is 95 cm long. Tom cuts off 47 cm. How much rope is left?",
    answer: "48 cm", accept: ["48"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A class collects 64 cans, then adds 28 more cans, then gives away 35 cans. How many cans do they have now?",
    answer: "57 cans", accept: ["57"],
    hints: ["", "", ""],
  },
];
