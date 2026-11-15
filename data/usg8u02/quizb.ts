// Quiz B - parallel retake form
// CCSS 8.SP.A.1, A.2, A.3, A.4
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const USG8U02_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A scatter plot of hours spent watching TV (x) against hours of sleep (y) shows points in a falling, roughly straight band. Describe the association in two words (direction and shape).",
    answer: "Negative and linear", accept: ["negative, linear", "negative linear"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A linear model is y = 20 - 3x. What is the predicted y when x = 4?",
    answer: "8", accept: ["y = 8"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Clustering in a scatter plot means:",
    choices: [
      "The points form a perfect line",
      "The points group closely in one region",
      "There are exactly two outliers",
      "The association is negative",
    ],
    answer: "The points group closely in one region",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "In a two-way table row of 75 students, 45 chose 'art'. What is the row percent for art?",
    answer: "60%", accept: ["60", "60 percent"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A ride cost model is C = 12 + 6n dollars for n rides. What does the slope mean?",
    answer: "$6 per ride", accept: ["6 dollars per ride", "each ride costs $6"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "A line of fit is good when:",
    choices: [
      "It passes through every point",
      "The points lie close to it, on both sides",
      "It has the steepest possible slope",
      "It passes through the origin",
    ],
    answer: "The points lie close to it, on both sides",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "As study time increases, test scores increase. Describe the association: positive or negative?",
    answer: "Positive", accept: ["positive association"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A report says: 'Class A has more students passing (18) than Class B (15), so Class A has the better pass rate.' Class A has 40 students; Class B has 20. Find the mistake: which class actually has the higher pass rate, and what are the two percents?",
    answer: "Class B - B's rate is 75% vs A's 45%",
    accept: ["class b: 75% vs 45%", "b is higher: 75% vs 45%", "B (75%) over A (45%)"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Of 80 surveyed shoppers, 28 prefer shopping online. What percent prefer shopping online?",
    answer: "35%", accept: ["35", "35 percent"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A battery drains according to H = 100 - 4t, where t is hours and H is percent charge left. (a) What is the charge after 10 hours? (b) What does the intercept mean?",
    answer: "(a) 60% (b) The battery starts at 100% charge",
    accept: ["60; it starts fully charged at 100%", "(a) 60 percent. (b) The starting charge is 100%."],
    hints: ["", "", ""],
  },
];
