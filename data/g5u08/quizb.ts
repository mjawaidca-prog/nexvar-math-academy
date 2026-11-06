// Quiz B - parallel retake form
// Transcribed from curriculum/content/G5U08-expressions-equations.md (outcome AB-G5-5A1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G5U08_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Evaluate 6t when t = 5.",
    answer: "30",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Evaluate 2y + 9 when y = 8.",
    answer: "25", accept: ["25 (2 x 8 = 16; 16 + 9 = 25)"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Evaluate 4 x (6 + 3).",
    answer: "36", accept: ["36 (6 + 3 = 9; 4 x 9 = 36)"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Write the equation: \"A number minus 4 is 18.\" Use n for the number.",
    answer: "n - 4 = 18", accept: ["n - 4 = 18."],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Solve y - 9 = 16.",
    answer: "y = 25", accept: ["25"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Solve k/3 = 9.",
    answer: "k = 27", accept: ["27"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question:
      "A florist packs roses into bunches of 8. She packs 56 roses in total. Write an equation for the number of bunches b, and solve it. A verification substitutes the answer back into the equation to test it.",
    answer: "b = 7", accept: ["8b = 56, so b = 7 bunches. Verification: 8 x 7 = 56.", "7 bunches", "7"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "To solve 5n = 45, Ana multiplies both sides by 5 and gets n = 225. Find Ana's error and solve the equation correctly. A verification substitutes the answer back into 5n = 45 to test it.",
    answer: "n = 9", accept: ["Ana used the same operation instead of the inverse - multiplying by 5 made the product bigger (and 225 fails: 5 x 225 = 1125, not 45). Correct: divide both sides by 5: n = 9. Verification: 5 x 9 = 45.", "9"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "What is the value of 15 - 3 x 4?",
    choices: ["48", "3", "27", "12"], answer: "3",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Solve 4k - 5 = 27. A verification substitutes the answer back into 4k - 5 = 27 to test it.",
    answer: "k = 8", accept: ["k = 8. Verification: 4(8) - 5 = 32 - 5 = 27.", "8"],
    hints: ["", "", ""],
  },
];
