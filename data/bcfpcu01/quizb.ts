// Quiz B - parallel retake form (BC FPC 10, arithmetic sequences)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const BFPCU01_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "What is the next term of 15, 11, 7, 3, ...?",
    answer: "-1", accept: ["-1"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "What is the common difference of 9, 4, -1, -6, ...?",
    answer: "-5", accept: ["-5"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A sequence has a = 2 and d = 7. Find t_8.",
    answer: "51", accept: ["51"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "Which sequence is arithmetic?",
    choices: ["3, 6, 12, 24, ...", "12, 9, 6, 3, ...", "1, 3, 6, 10, ...", "20, 10, 5, 2.5, ..."], answer: "12, 9, 6, 3, ...",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Write the general term of 10, 13, 16, 19, ... in the form t_n = (something)n + (something).",
    answer: "t_n = 3n + 7", accept: ["3n + 7", "3n+7"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "For t_n = 5n + 2, find t_11.",
    answer: "57", accept: ["57"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Find t_6 of 1, 6, 11, 16, ...",
    answer: "26", accept: ["26"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Noah uses d = 3 for the sequence 4, 9, 14, ... and gets t_5 = 16. Find his mistake and give the correct t_5.",
    answer: "24", accept: ["24", "d = 9 - 4 = 5, not 3: t_5 = 4 + 4 x 5 = 24"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "In the sequence 10, 20, 30, ..., which term number has the value 100?",
    answer: "10", accept: ["the 10th term", "10th", "n = 10"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "(a) What is the common difference of 48, 40, 32, ...? (b) Find t_12 of 7, 7, 7, 7, ...",
    answer: "(a) -8 (b) 7", accept: ["-8; 7", "(a) -8 (b) 7"],
    hints: ["", "", ""],
  },
];
