// Quiz A - first attempt form
// Transcribed from curriculum/content/G5U08-expressions-equations.md (outcome AB-G5-5A1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G5U08_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Evaluate 7n when n = 4.",
    answer: "28",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Evaluate 3k + 5 when k = 6.",
    answer: "23", accept: ["23 (3 x 6 = 18; 18 + 5 = 23)"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Evaluate (8 - 3) x 4.",
    answer: "20", accept: ["20 (8 - 3 = 5; 5 x 4 = 20)"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Write the equation: \"A number plus 11 is 30.\" Use n for the number.",
    answer: "n + 11 = 30", accept: ["n + 11 = 30."],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Solve x + 8 = 19.",
    answer: "x = 11", accept: ["11"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Solve m/6 = 5.",
    answer: "m = 30", accept: ["30"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question:
      "Sara had some points in a game. She lost 9 points and now has 26 points. Write an equation for the points p she started with, and solve it. A verification substitutes the answer back into the equation to test it.",
    answer: "p = 35", accept: ["p - 9 = 26, so p = 35 points. Verification: 35 - 9 = 26.", "35 points", "35"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "To solve n - 7 = 15, Dan subtracts 7 from both sides and gets n = 8. Find Dan's error and solve the equation correctly. A verification substitutes the answer back into n - 7 = 15 to test it.",
    answer: "n = 22", accept: ["Dan used the same operation instead of the inverse - subtracting 7 deepened the -7. Correct: add 7 to both sides: n = 22. Verification: 22 - 7 = 15. (Dan's 8 fails: 8 - 7 = 1, not 15.)", "22"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "What is the value of 10 - 2 x 3?",
    choices: ["24", "4", "16", "14"], answer: "4",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Solve 3n + 7 = 28. A verification substitutes the answer back into 3n + 7 = 28 to test it.",
    answer: "n = 7", accept: ["n = 7. Verification: 3(7) + 7 = 21 + 7 = 28.", "7"],
    hints: ["", "", ""],
  },
];
