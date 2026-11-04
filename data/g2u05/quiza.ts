// Quiz A - first attempt form
// Transcribed from curriculum/content/G2U05-add-subtract-100.md (outcome AB-MAT2-N2)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G2U05_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "8 + 6 = ___",
    answer: "14",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "16 - 9 = ___",
    answer: "7",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "7 + 5 + 8 = ___",
    choices: ["19", "20", "21", "22"], answer: "20",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "39 + 5 = ___",
    answer: "44",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "47 + 36 = ___",
    answer: "83",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "92 - 54 = ___",
    answer: "38",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "35 + □ = 71. □ = ___",
    answer: "36",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Omar does 84 - 37. He says: \"7 - 4 = 3 and 8 - 3 = 5, so the answer is 53.\" Find Omar's mistake and give the correct difference.",
    answer: "47",
    accept: ["Omar flipped the ones - he took 4 from 7, but the problem takes 7 from 4. Subtraction keeps its direction. Counting on from 37 to 84 gives 47. (Check: 47 + 37 = 84.)"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "One ribbon is 73 cm long. A second ribbon is 19 cm long. How long are they together?",
    answer: "92 cm", accept: ["92"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A box holds 86 beads. Ana takes out 29 beads, then puts back 15 beads. How many beads are in the box now?",
    answer: "72 beads", accept: ["72"],
    hints: ["", "", ""],
  },
];
