// Quiz B - parallel retake form
// US G2 comparing lengths (CCSS 2.MD.A.4)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const USG2U04_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1,
    type: "short",
    question: "A straw is 8 inches long. A stir stick is 5 inches long. How much longer is the straw? Answer in inches.",
    answer: "3 inches",
    accept: ["3", "3 in"],
    hints: ["", "", ""],
  },
  {
    n: 2,
    type: "short",
    question: "A shell is 10 centimeters wide. A pebble is 6 centimeters wide. How much wider is the shell? Answer in centimeters.",
    answer: "4 centimeters",
    accept: ["4", "4 cm"],
    hints: ["", "", ""],
  },
  {
    n: 3,
    type: "mc",
    question: "A banner is 12 feet long. A flag is 7 feet long. How much longer is the banner?",
    choices: ["19 feet", "5 feet", "7 feet"],
    answer: "5 feet",
    hints: ["", "", ""],
  },
  {
    n: 4,
    type: "short",
    question: "Three tapes: 7 inches, 12 inches, 10 inches. How much longer is the longest than the shortest? Answer in inches.",
    answer: "5 inches",
    accept: ["5", "5 in"],
    hints: ["", "", ""],
  },
  {
    n: 5,
    type: "short",
    question: "A table is 30 inches long. A tray is 12 inches long. How much longer is the table? Answer in inches.",
    answer: "18 inches",
    accept: ["18", "18 in"],
    hints: ["", "", ""],
  },
  {
    n: 6,
    type: "mc",
    question: "Which is the shortest: 9 feet, 11 feet, or 10 feet?",
    choices: ["9 feet", "10 feet", "11 feet"],
    answer: "9 feet",
    hints: ["", "", ""],
  },
  {
    n: 7,
    type: "short",
    question: "A ribbon is 21 centimeters long. A strip is 13 centimeters long. How much longer is the ribbon? Answer in centimeters.",
    answer: "8 centimeters",
    accept: ["8", "8 cm"],
    hints: ["", "", ""],
  },
  {
    n: 8,
    type: "short",
    question: "Leo says a 14-inch board is 24 inches longer than a 10-inch board, because 14 + 10 = 24. Find Leo's mistake: how much longer is it really? Answer in inches.",
    answer: "4 inches",
    accept: ["4", "4 in"],
    gate: true, gateLabel: "Gate - error analysis",
    hints: ["", "", ""],
  },
  {
    n: 9,
    type: "short",
    question: "A fence is 9 feet long. A gate is 4 feet long. How much longer is the fence? Answer in feet.",
    answer: "5 feet",
    accept: ["5", "5 ft"],
    hints: ["", "", ""],
  },
  {
    n: 10,
    type: "short",
    question: "(a) A blanket is 22 inches long and a mat is 15 inches long. How much longer is the blanket? Answer in inches. (b) Three blankets are 22 inches, 25 inches and 21 inches. Which length is the longest? Answer as a number of inches.",
    answer: "(a) 7 inches (b) 25 inches",
    accept: ["7; 25", "(a) 7 inches. (b) 25 inches"],
    gate: true, gateLabel: "Gate - must-pass",
    hints: ["", "", ""],
  },
];
