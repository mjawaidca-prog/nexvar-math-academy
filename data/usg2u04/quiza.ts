// Quiz A - first attempt form
// US G2 comparing lengths (CCSS 2.MD.A.4)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const USG2U04_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1,
    type: "short",
    question: "A pen is 6 inches long. A crayon is 4 inches long. How much longer is the pen? Answer in inches.",
    answer: "2 inches",
    accept: ["2", "2 in"],
    hints: ["", "", ""],
  },
  {
    n: 2,
    type: "short",
    question: "A leaf is 11 centimeters long. A petal is 7 centimeters long. How much longer is the leaf? Answer in centimeters.",
    answer: "4 centimeters",
    accept: ["4", "4 cm"],
    hints: ["", "", ""],
  },
  {
    n: 3,
    type: "mc",
    question: "A rope is 15 feet long. A cord is 10 feet long. How much longer is the rope?",
    choices: ["25 feet", "5 feet", "10 feet"],
    answer: "5 feet",
    hints: ["", "", ""],
  },
  {
    n: 4,
    type: "short",
    question: "Three strings: 9 inches, 13 inches, 11 inches. How much longer is the longest than the shortest? Answer in inches.",
    answer: "4 inches",
    accept: ["4", "4 in"],
    hints: ["", "", ""],
  },
  {
    n: 5,
    type: "short",
    question: "A desk is 24 inches wide. A book is 9 inches wide. How much wider is the desk? Answer in inches.",
    answer: "15 inches",
    accept: ["15", "15 in"],
    hints: ["", "", ""],
  },
  {
    n: 6,
    type: "mc",
    question: "Which is the longest: 7 feet, 5 feet, or 6 feet?",
    choices: ["5 feet", "6 feet", "7 feet"],
    answer: "7 feet",
    hints: ["", "", ""],
  },
  {
    n: 7,
    type: "short",
    question: "A ribbon is 18 centimeters long. A lace is 12 centimeters long. How much longer is the ribbon? Answer in centimeters.",
    answer: "6 centimeters",
    accept: ["6", "6 cm"],
    hints: ["", "", ""],
  },
  {
    n: 8,
    type: "short",
    question: "Mia says a 12-inch ribbon is 20 inches longer than an 8-inch ribbon, because 12 + 8 = 20. Find Mia's mistake: how much longer is it really? Answer in inches.",
    answer: "4 inches",
    accept: ["4", "4 in"],
    gate: true, gateLabel: "Gate - error analysis",
    hints: ["", "", ""],
  },
  {
    n: 9,
    type: "short",
    question: "A garden bed is 8 feet long. A path is 3 feet long. How much longer is the garden bed? Answer in feet.",
    answer: "5 feet",
    accept: ["5", "5 ft"],
    hints: ["", "", ""],
  },
  {
    n: 10,
    type: "short",
    question: "(a) A towel is 20 inches long and a cloth is 14 inches long. How much longer is the towel? Answer in inches. (b) Three towels are 20 inches, 17 inches and 19 inches. Which length is the shortest? Answer as a number of inches.",
    answer: "(a) 6 inches (b) 17 inches",
    accept: ["6; 17", "(a) 6 inches. (b) 17 inches"],
    gate: true, gateLabel: "Gate - must-pass",
    hints: ["", "", ""],
  },
];
