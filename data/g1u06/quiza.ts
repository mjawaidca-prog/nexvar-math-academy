// Quiz A - first attempt form
// Transcribed from curriculum/content/G1U06-subtracting-within-20.md (outcome AB-G1-1N2)
// No hints in quizzes, by design - hint rungs are empty placeholders.
// Grade 1 form: 8 questions; gates are Q6 and Q8.

import type { PracticeItem } from "../u04";

export const G1U06_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "12 - 3 = ___",
    answer: "9",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "14 - 7 = ___",
    choices: ["6", "7", "8"], answer: "7",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Start at 15 and hop back 4. Where do you land?",
    answer: "11",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Mia has 17 shells. She gives 5 shells to Ben. How many shells does Mia have now?",
    answer: "12 shells", accept: ["12"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Think: 8 + 8 = 16. What is 16 - 8?",
    answer: "8",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Leo does 16 - 7. He counts back: 16, 15, 14, 13, 12, 11, 10. He says the answer is 10. What did Leo do wrong?",
    answer: "Leo counted 16 as the first hop back, so he only hopped 6 times; 16 - 7 = 9", accept: ["16 - 7 = 9", "Leo counted 16 as the first hop back"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "10 - 0 = ___",
    answer: "10",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Ana has 19 beads. Ben has 12 beads. How many more beads does Ana have?",
    answer: "7 more beads", accept: ["7"],
    hints: ["", "", ""],
  },
];
