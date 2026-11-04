// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G3U11-sequences.md (outcome 3P1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G3U11_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "In the sequence 22, 24, 26, 28, 30, is every term even or odd?",
    answer: "Even", accept: ["even"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Is this sequence finite or infinite? 7, 14, 21, 28, …",
    answer: "Infinite", accept: ["infinite"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "The missing term in 5, 15, 25, ___, 45 is:",
    choices: ["30", "35", "40", "33"], answer: "35",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "In the sequence 3, 6, 9, 12, 15, the number 12 is in which position?",
    answer: "4th", accept: ["fourth", "4"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Rosa counts her beads by 6s: 6, 12, 18, 24, 30, 36. What is the 6th term, and what multiplication shows it?",
    answer: "36 - 6 × 6 = 36", accept: ["36", "6 × 6 = 36"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Write the last term of this finite sequence: 44, 38, 32, 26, 20.",
    answer: "20",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "The change from term to term in 2, 6, 18, 54 is:",
    choices: ["Add 4 each time", "Add 12 each time", "Multiply by 3 each time", "Multiply by 6 each time"], answer: "Multiply by 3 each time",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Lena says the sequence 5, 10, 20, 40 has the change \"add 5 each time\" because 5 + 5 = 10. Find Lena's mistake and describe the real change.",
    answer: "Lena checked only the first jump. 10 → 20 is +10, not +5, so \"add 5\" is not the steady change. The real change is multiply by 2 (double) each time.",
    accept: ["Multiply by 2 (double) each time", "Lena checked only the first jump; the real change is multiply by 2 (double) each time"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A kangaroo hops by 5s on a number track: 5, 10, 15, 20. It makes one more hop. Where does it land?",
    answer: "25",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Find both missing terms, and describe the change from term to term: 9, ___, 27, ___, 45.",
    answer: "18 and 36; the change is add 9 each time",
    accept: ["18 and 36; add 9 each time", "18, 36; counting by 9s"],
    hints: ["", "", ""],
  },
];
