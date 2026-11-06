// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G7U05-QUIZ-A-and-B.md (outcomes G7-PR1 + PR2)
// No hints in quizzes, by design - hint rungs are empty placeholders.
// Gates for this unit: Q4 and Q9.

import type { PracticeItem } from "../u04";

export const G7U05_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A matchstick pattern uses 5 sticks for Figure 1, 8 for Figure 2, 11 for Figure 3. How many sticks does Figure 5 use?",
    answer: "17 sticks", accept: ["17"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "What is the next term of 6, 11, 16, 21, ...?",
    choices: ["25", "26", "27", "24"], answer: "26",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "For the relation y = 4x - 1, what is y when x = 6?",
    answer: "23",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short", gate: true, gateLabel: "Gate - table from a relation",
    question: "Build the table of values for C = 5n + 2 for n = 1, 2, 3, 4.",
    answer: "7, 12, 17, 22", accept: ["n = 1, 2, 3, 4 -> C = 7, 12, 17, 22", "7,12,17,22"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "A table shows (x, y): (1, 6), (2, 10), (3, 14), (4, 18). Which relation produced it?",
    choices: ["y = 6x", "y = 4x + 2", "y = 2x + 4", "y = x + 5"], answer: "y = 4x + 2",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Relation M is m = 8n - 3. Relation K is k = 5 + 8(n - 1). Show their values at n = 3 and at n = 4, and state whether the relations are equivalent.",
    answer: "Both give 21 at n = 3 and 29 at n = 4; the relations are equivalent",
    accept: ["21 and 29; yes, equivalent", "Both 21 and 29 - equivalent"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A pay graph is a straight line through (0 h, $0) and (5 h, $100). How much is earned in 8 hours?",
    answer: "$160", accept: ["160", "160 dollars"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short",
    question: "The points (0, 5), (1, 8), (2, 11), (3, 14) lie on a straight line. What is y when x = 10?",
    answer: "35",
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate - conclusion from a graph",
    question: "Two walkers' distance graphs are straight lines from (0, 0). After 4 hours, Walker 1's line is at 16 km and Walker 2's line is at 20 km. Draw a conclusion: which walker is faster, and what is each walker's speed?",
    answer: "Walker 2; 4 km/h and 5 km/h",
    accept: ["Walker 2 is faster: Walker 1 is 4 km/h, Walker 2 is 5 km/h", "Walker 2 is faster - 5 km/h vs 4 km/h"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short",
    question: "Renting a kayak costs C = 15 + 4h dollars for h hours. Predict the cost of an 8-hour rental.",
    answer: "$47", accept: ["47", "47 dollars"],
    hints: ["", "", ""],
  },
];
