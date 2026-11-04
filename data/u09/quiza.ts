// Quiz A - first attempt form
// Transcribed from curriculum/content/U09-QUIZ-A-and-B.md (outcome AB-MAT6-P1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const U09_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A sunflower's height depends on the number of weeks since it was planted. Which quantity is the independent variable?",
    answer: "The number of weeks since it was planted", accept: ["the number of weeks since it was planted", "Weeks since planting", "the weeks since planting"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "A baker's pay depends on the hours she works. The dependent variable is:",
    choices: ["The hours worked", "The pay", "The bakery", "The oven"],
    answer: "The pay",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A table for the rule \"multiply by 5\" shows: input 1 -> 5, 2 -> 10, 3 -> 15, 4 -> ___. What is the missing output?",
    answer: "20",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A table shows: input 0 -> 7, 1 -> 10, 2 -> 13, 3 -> 16. State the function rule in words.",
    answer: "Start at 7 and add 3 each step", accept: ["Start at 7, add 3 each step", "start at 7 and add 3"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A table for a reading log says: 3 books -> 240 pages in total. Write the ordered pair for this row, the way it would be plotted.",
    answer: "(3, 240)", accept: ["(3,240)"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "On a graph of \"hours worked -> pay in dollars\", the point (5, 25) means:",
    choices: [
      "25 hours of work for $5",
      "5 hours of work for $25",
      "$5 per hour for 25 hours",
      "Nothing - points do not have meanings",
    ],
    answer: "5 hours of work for $25",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Use the equation C = 8n. What is C when n = 6?",
    answer: "48", accept: ["C = 48", "48"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - write the equation",
    question: "A table shows: trays 1 -> 18 cookies, 2 -> 36, 3 -> 54, 4 -> 72. Write an equation for the total number of cookies C made with t trays.",
    answer: "C = 18t", accept: ["C=18t"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate - solve backwards",
    question: "A car's distance is given by d = 15t (d in kilometres, t in hours). How many hours does a 105 km trip take?",
    answer: "7 hours", accept: ["7", "t = 7"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short",
    question: "A plant starts at 3 cm and grows 4 cm each week. Its height is h = 4w + 3 (h in centimetres, w in weeks). a) How tall is the plant after 6 weeks? b) In which week does it reach 19 cm?",
    answer: "27 cm; week 4", accept: ["27; 4", "a) 27 cm b) week 4", "27 cm and week 4", "27 cm; after 4 weeks"],
    hints: ["", "", ""],
  },
];
