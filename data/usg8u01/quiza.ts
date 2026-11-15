// Quiz A - first attempt form
// CCSS 8.EE.C.8 (a, b, c)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const USG8U01_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Is (3, 5) a solution of the system y = 2x - 1 and y = x + 2? Answer yes or no.",
    answer: "Yes", accept: ["yes"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Solve by substitution: y = x + 3 and 2x + y = 15. Give the solution as an ordered pair.",
    answer: "(4, 7)", accept: ["(4,7)", "x = 4, y = 7"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Solve by elimination: 4x + 3y = 25 and 4x - 3y = 7. Give the solution as an ordered pair.",
    answer: "(4, 3)", accept: ["(4,3)", "x = 4, y = 3"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "The graphs of a system are two parallel lines. The system has:",
    choices: ["Exactly one solution", "No solution", "Infinitely many solutions", "Two solutions"],
    answer: "No solution",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Solve: y = 5x and x + y = 18. Give the solution as an ordered pair.",
    answer: "(3, 15)", accept: ["(3,15)", "x = 3, y = 15"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Which system models: 'The sum of two numbers is 14, and the first number (x) is twice the second (y)'?",
    choices: [
      "x + y = 14 and x = 2y",
      "x + y = 14 and y = 2x",
      "x - y = 14 and x = 2y",
      "x + y = 14 and x + 2 = y",
    ],
    answer: "x + y = 14 and x = 2y",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Plan A costs $15 plus $4 per month. Plan B costs $27 plus $2 per month. After how many months do the plans cost the same?",
    answer: "6 months", accept: ["6", "6 mo"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Max says the system x + y = 8 and 2x + 2y = 16 has NO solution 'because the second equation is different from the first.' Find Max's mistake: how many solutions does the system really have?",
    answer: "Infinitely many", accept: ["infinitely many solutions", "infinite - the second equation is the first one doubled"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Solve by elimination: 2x + 3y = 16 and 2x - 3y = 4. Give the solution as an ordered pair.",
    answer: "(5, 2)", accept: ["(5,2)", "x = 5, y = 2"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A class has 24 students. There are 2 more boys than girls. (a) How many boys? (b) How many girls?",
    answer: "(a) 13 (b) 11", accept: ["13; 11", "(a) 13 boys. (b) 11 girls."],
    hints: ["", "", ""],
  },
];
