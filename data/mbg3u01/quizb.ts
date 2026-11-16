// Quiz B - parallel retake form
// MB G3 3.N.10 - addition facts and related subtraction facts to 18.
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const MBG3U01_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Which fact is a doubles fact?",
    choices: ["8 + 9", "9 + 9", "6 + 8"],
    answer: "9 + 9",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Find the double: 6 + 6 = ?",
    answer: "12", accept: ["12 in total"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "To use make-10 on 9 + 5, first add ___ to 9 to make 10. What number goes in the blank?",
    answer: "1", accept: ["1 more"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "You know the double 8 + 8 = 16. Use a near double to find 8 + 9.",
    choices: ["15", "17", "18"],
    answer: "17",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Use think-addition to find 14 - 5 = ?",
    answer: "9", accept: ["9 in total"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "You know 7 + 8 = 15. Use the fact family to find 15 - 8 = ?",
    answer: "7", accept: ["7 in total"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Find 12 - 7. Think: 7 + ? = 12.",
    choices: ["4", "5", "6"],
    answer: "5",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Use think-addition to find 17 - 9 = ?",
    answer: "8", accept: ["8 in total"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "Noah says, '7 + 6 = 13.' Is Noah correct?",
    choices: [
      "Yes - 7 + 6 = 13",
      "No - 7 + 6 = 12",
      "No - 7 + 6 = 14",
    ],
    answer: "Yes - 7 + 6 = 13",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question: "Eva says, '15 - 6 = 8, because 6 + 8 = 14.' Is Eva correct?",
    choices: [
      "Yes - 15 - 6 = 8",
      "No - 15 - 6 = 9",
      "No - 15 - 6 = 10",
    ],
    answer: "No - 15 - 6 = 9",
    hints: ["", "", ""],
  },
];
