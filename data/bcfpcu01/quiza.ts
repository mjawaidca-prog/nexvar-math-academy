// Quiz A - first attempt form (BC FPC 10, arithmetic sequences)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const BFPCU01_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "What is the next term of 8, 13, 18, 23, ...?",
    answer: "28", accept: ["28"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "What is the common difference of 4, 11, 18, 25, ...?",
    answer: "7", accept: ["7"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A sequence has a = 10 and d = -3. Find t_5.",
    answer: "-2", accept: ["-2"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "Which sequence is arithmetic?",
    choices: ["1, 2, 4, 7, ...", "6, 11, 16, 21, ...", "2, 6, 18, 54, ...", "9, 7, 4, 0, ..."], answer: "6, 11, 16, 21, ...",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Write the general term of 5, 8, 11, 14, ... in the form t_n = (something)n + (something).",
    answer: "t_n = 3n + 2", accept: ["3n + 2", "3n+2"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "For t_n = 4n - 1, find t_9.",
    answer: "35", accept: ["35"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Find t_7 of 30, 27, 24, ...",
    answer: "12", accept: ["12"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Mia finds t_10 of 1, 4, 7, ... by calculating 1 + 10 x 3 = 31. Find her mistake and give the correct t_10.",
    answer: "28", accept: ["28", "The 10th term is 9 steps from the 1st: 1 + 9 x 3 = 28"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "In the sequence 5, 9, 13, ..., which term number has the value 57?",
    answer: "14", accept: ["the 14th term", "14th", "n = 14"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "(a) What is the common difference of 3, 3, 3, 3, ...? (b) Find t_20 of 6, 9, 12, ...",
    answer: "(a) 0 (b) 63", accept: ["0; 63", "(a) 0 (b) 63"],
    hints: ["", "", ""],
  },
];
