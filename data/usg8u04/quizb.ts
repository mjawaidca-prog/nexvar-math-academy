// Quiz B - parallel retake form
// CCSS 8.G.B.8, 8.F.B.5
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const USG8U04_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find the distance between (0, 0) and (12, 5).",
    answer: "13", accept: ["13 units", "d = 13"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Find the distance between (7, 1) and (7, 9).",
    answer: "8", accept: ["8 units", "d = 8"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "A quantity's graph is flat for a while, then rises steadily. In words, the quantity:",
    choices: [
      "Decreased, then stayed constant",
      "Stayed constant, then increased",
      "Increased, then decreased",
      "Stayed constant the whole time",
    ],
    answer: "Stayed constant, then increased",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Find the distance between (2, 8) and (11, 8).",
    answer: "9", accept: ["9 units", "d = 9"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "A graph rises, curving steeper and steeper as it goes. The quantity is:",
    choices: [
      "Increasing at a constant rate",
      "Increasing faster and faster (nonlinear)",
      "Decreasing",
      "Constant",
    ],
    answer: "Increasing faster and faster (nonlinear)",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Find the distance between (4, 1) and (7, 5).",
    answer: "5", accept: ["5 units", "d = 5"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A car's distance from the start of a trip rises in a perfectly straight line. What does the straightness say about its speed?",
    answer: "The speed is constant", accept: ["constant speed", "it travels at a constant (steady) speed"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Tom finds the distance between (1, 1) and (4, 5) by adding all four coordinates: 1 + 1 + 4 + 5 = 11. Find Tom's mistake: what is the correct distance?",
    answer: "5", accept: ["d = 5", "5 units - use the coordinate differences as legs: 3 and 4"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Find the distance between (6, -2) and (6, 4).",
    answer: "6", accept: ["6 units", "d = 6"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Find the distance between (1, 3) and (9, 9). (b) A day's temperatures are: 9 a.m. 61 degrees, 11 a.m. 68 degrees, 1 p.m. 73 degrees, 3 p.m. 75 degrees, 5 p.m. 70 degrees. At what time of day is the temperature highest?",
    answer: "(a) 10 (b) 3 p.m.", accept: ["10; 3 pm", "(a) 10. (b) 3 p.m."],
    hints: ["", "", ""],
  },
];
