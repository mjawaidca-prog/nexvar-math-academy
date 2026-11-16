// Quiz A - first attempt form
// MB G3 3.N.10 - addition facts and related subtraction facts to 18.
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const MBG3U01_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Which fact is a doubles fact?",
    choices: ["5 + 6", "6 + 6", "7 + 8"],
    answer: "6 + 6",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Find the double: 7 + 7 = ?",
    answer: "14", accept: ["14 in total"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "To use make-10 on 8 + 7, first add ___ to 8 to make 10. What number goes in the blank?",
    answer: "2", accept: ["2 more"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "You know the double 5 + 5 = 10. Use a near double to find 5 + 6.",
    choices: ["10", "11", "12"],
    answer: "11",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Use think-addition to find 13 - 6 = ?",
    answer: "7", accept: ["7 in total"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "You know 8 + 9 = 17. Use the fact family to find 17 - 9 = ?",
    answer: "8", accept: ["8 in total"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Find 15 - 8. Think: 8 + ? = 15.",
    choices: ["6", "7", "8"],
    answer: "7",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Recall the fact: 9 + 9 = ?",
    answer: "18", accept: ["18 in total"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "Ava says, '8 + 6 = 14.' Is Ava correct?",
    choices: [
      "Yes - 8 + 6 = 14",
      "No - 8 + 6 = 13",
      "No - 8 + 6 = 15",
    ],
    answer: "Yes - 8 + 6 = 14",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question: "Tom says, '16 - 7 = 8, because 7 + 8 = 15.' Is Tom correct?",
    choices: [
      "Yes - 16 - 7 = 8",
      "No - 16 - 7 = 9",
      "No - 16 - 7 = 10",
    ],
    answer: "No - 16 - 7 = 9",
    hints: ["", "", ""],
  },
];
