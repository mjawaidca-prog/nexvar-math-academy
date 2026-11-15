// Quiz A - first attempt form
// CCSS 8.SP.A.1, A.2, A.3, A.4
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const USG8U02_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A scatter plot of hours of sunlight (x) against plant height (y) shows points in a rising, roughly straight band. Describe the association in two words (direction and shape).",
    answer: "Positive and linear", accept: ["positive, linear", "positive linear"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A linear model is S = 30 + 4w dollars saved after w weeks. How much is saved after 10 weeks?",
    answer: "$70", accept: ["70", "70 dollars"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "An outlier in a scatter plot is:",
    choices: [
      "The point with the largest x value",
      "A point far from the pattern of the other points",
      "The point closest to the line of fit",
      "Any point below the line of fit",
    ],
    answer: "A point far from the pattern of the other points",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "In a two-way table row of 50 students, 30 chose 'soccer'. What is the row percent for soccer?",
    answer: "60%", accept: ["60", "60 percent"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A delivery fee model is f = 2 + 0.5m dollars for m miles. What is the intercept, and what does it mean?",
    answer: "2 - a $2 starting fee before any miles",
    accept: ["2", "$2 starting fee", "the intercept is 2: the base fee"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Which line is a GOOD line of fit for a scatter plot?",
    choices: [
      "One passing through the two highest points",
      "One running through the middle of the points, with points on both sides",
      "One with every point below it",
      "One connecting the first point to the last point",
    ],
    answer: "One running through the middle of the points, with points on both sides",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "As rainfall increases, umbrella sales increase. Describe the association: positive or negative?",
    answer: "Positive", accept: ["positive association"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Jo draws a line of fit through the FIRST and LAST data points of a scatter plot and ignores the pattern the other points make in between. Find Jo's mistake: (a) Is Jo's line a good fit for the data? Answer yes or no. (b) A line of fit must follow the overall pattern of how many of the points - just the two endpoints, or all of the points?",
    answer: "(a) No (b) All of the points",
    accept: ["no; all of the points", "(a) no. (b) all the points", "no; all points"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Of 240 surveyed voters, 96 prefer Candidate A. What percent prefer Candidate A?",
    answer: "40%", accept: ["40", "40 percent"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A savings model is S = 30 + 4w (from Question 2's form). (a) How much is saved after 10 weeks? (b) What does the slope mean in this situation?",
    answer: "(a) $70 (b) $4 saved per week",
    accept: ["70; $4 per week", "(a) $70. (b) The saver adds $4 each week."],
    hints: ["", "", ""],
  },
];
