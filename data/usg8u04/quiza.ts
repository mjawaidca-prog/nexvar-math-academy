// Quiz A - first attempt form
// CCSS 8.G.B.8, 8.F.B.5
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const USG8U04_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find the distance between (0, 0) and (8, 6).",
    answer: "10", accept: ["10 units", "d = 10"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Find the distance between (5, 5) and (5, 17).",
    answer: "12", accept: ["12 units", "d = 12"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "A quantity's graph rises steadily, then levels off to flat. In words, the quantity:",
    choices: [
      "Decreased, then increased",
      "Increased, then stayed constant",
      "Stayed constant, then decreased",
      "Increased, then decreased",
    ],
    answer: "Increased, then stayed constant",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Find the distance between (1, 4) and (10, 4).",
    answer: "9", accept: ["9 units", "d = 9"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "On a distance-from-home graph, the graph falls all the way to zero. The person:",
    choices: [
      "Has returned home",
      "Is as far from home as possible",
      "Has stopped halfway",
      "Is walking away slowly",
    ],
    answer: "Has returned home",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Find the distance between (3, 2) and (6, 6).",
    answer: "5", accept: ["5 units", "d = 5"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A pool drains steadily until empty. Describe the water-height graph in two words (direction and linear/nonlinear).",
    answer: "Decreasing and linear", accept: ["decreasing, linear", "decreasing linear"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ana computes the distance between (0, 0) and (6, 8) as sqrt(36 + 64) = sqrt(100) = 100. Find Ana's mistake: what is the correct distance?",
    answer: "10", accept: ["d = 10", "10 units - sqrt(100) is 10, not 100"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Find the distance between (-2, 3) and (4, 3).",
    answer: "6", accept: ["6 units", "d = 6"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Find the distance between (0, 1) and (3, 5). (b) A candle's height graph slopes steadily downward in a straight line. In one word, is the height increasing, decreasing, or constant?",
    answer: "(a) 5 (b) Decreasing", accept: ["5; decreasing", "(a) 5. (b) Decreasing."],
    hints: ["", "", ""],
  },
];
