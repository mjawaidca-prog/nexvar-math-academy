// Quiz B - retake form, parallel to Quiz A
// Transcribed from curriculum/content/U09-QUIZ-A-and-B.md (outcome AB-MAT6-P1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const U09_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "The amount of paint needed depends on the number of walls being painted. Which quantity is the independent variable?",
    answer: "The number of walls being painted", accept: ["the number of walls being painted", "The number of walls", "the walls"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "A cyclist's distance depends on the time she rides. The dependent variable is:",
    choices: ["The time", "The distance", "The bicycle", "The road"],
    answer: "The distance",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A table for the rule \"multiply by 8\" shows: input 1 -> 8, 2 -> 16, 3 -> 24, 4 -> ___. What is the missing output?",
    answer: "32",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A table shows: input 0 -> 4, 1 -> 9, 2 -> 14, 3 -> 19. State the function rule in words.",
    answer: "Start at 4 and add 5 each step", accept: ["Start at 4, add 5 each step", "start at 4 and add 5"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A table for a field trip says: 4 vans -> 36 students in total. Write the ordered pair for this row, the way it would be plotted.",
    answer: "(4, 36)", accept: ["(4,36)"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "On a graph of \"kilograms of apples -> cost in dollars\", the point (2, 18) means:",
    choices: [
      "18 kg of apples cost $2",
      "2 kg of apples cost $18",
      "$2 is the cost of 18 apples",
      "18 apples cost $2",
    ],
    answer: "2 kg of apples cost $18",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Use the equation m = 9b. What is m when b = 7?",
    answer: "63", accept: ["m = 63"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - write the equation",
    question: "A table shows: hours 1 -> 25 litres of water used, 2 -> 50, 3 -> 75, 4 -> 100. Write an equation for the total litres L used in h hours.",
    answer: "L = 25h", accept: ["L=25h"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate - solve backwards",
    question: "A worker's pay is given by P = 12h (P in dollars, h in hours). She earned $96. How many hours did she work?",
    answer: "8 hours", accept: ["8", "h = 8"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short",
    question: "A savings jar starts with $6, and $5 is added every week. The total is S = 5w + 6 (S in dollars, w in weeks). a) How much is in the jar after 5 weeks? b) In which week does the jar reach $41?",
    answer: "$31; week 7", accept: ["31; 7", "$31 and week 7", "a) $31 b) week 7", "$31; after 7 weeks"],
    hints: ["", "", ""],
  },
];
