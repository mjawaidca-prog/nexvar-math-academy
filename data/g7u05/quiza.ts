// Quiz A - first attempt form
// Transcribed from curriculum/content/G7U05-QUIZ-A-and-B.md (outcomes G7-PR1 + PR2)
// No hints in quizzes, by design - hint rungs are empty placeholders.
// Gates for this unit: Q4 and Q9.

import type { PracticeItem } from "../u04";

export const G7U05_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A matchstick pattern uses 6 sticks for Figure 1, 11 for Figure 2, 16 for Figure 3. How many sticks does Figure 5 use?",
    answer: "26 sticks", accept: ["26"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "What is the next term of 5, 9, 13, 17, ...?",
    choices: ["20", "21", "22", "19"], answer: "21",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "For the relation y = 3x + 2, what is y when x = 6?",
    answer: "20",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short", gate: true, gateLabel: "Gate - table from a relation",
    question: "Build the table of values for C = 4n + 3 for n = 1, 2, 3, 4.",
    answer: "7, 11, 15, 19", accept: ["n = 1, 2, 3, 4 -> C = 7, 11, 15, 19", "7,11,15,19"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "A table shows (x, y): (1, 5), (2, 8), (3, 11), (4, 14). Which relation produced it?",
    choices: ["y = 5x", "y = 3x + 2", "y = 2x + 3", "y = x + 4"], answer: "y = 3x + 2",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Relation P is p = 6n - 1. Relation Q is q = 5 + 6(n - 1). Show their values at n = 3 and at n = 4, and state whether the relations are equivalent.",
    answer: "Both give 17 at n = 3 and 23 at n = 4; the relations are equivalent",
    accept: ["17 and 23; yes, equivalent", "Both 17 and 23 - equivalent"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A pay graph is a straight line through (0 h, $0) and (6 h, $90). How much is earned in 10 hours?",
    answer: "$150", accept: ["150", "150 dollars"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short",
    question: "The points (0, 3), (1, 5), (2, 7), (3, 9) lie on a straight line. What is y when x = 10?",
    answer: "23",
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate - conclusion from a graph",
    question: "Two walkers' distance graphs are straight lines from (0, 0). After 3 hours, Walker 1's line is at 12 km and Walker 2's line is at 15 km. Draw a conclusion: which walker is faster, and what is each walker's speed?",
    answer: "Walker 2; 4 km/h and 5 km/h",
    accept: ["Walker 2 is faster: Walker 1 is 4 km/h, Walker 2 is 5 km/h", "Walker 2 is faster - 5 km/h vs 4 km/h"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short",
    question: "Renting a canoe costs C = 12 + 5h dollars for h hours. Predict the cost of an 8-hour rental.",
    answer: "$52", accept: ["52", "52 dollars"],
    hints: ["", "", ""],
  },
];
