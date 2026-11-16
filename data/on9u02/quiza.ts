// Quiz A - first attempt form
// ON G9 D1.3 scatter plots, correlation and regression.
// No hints in quizzes, by design.

import type { PracticeItem } from "../u04";

export const ON9U02_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Data - x and y: (2, 10), (4, 20), (6, 30), (8, 40). Which correlation coefficient best matches this scatter plot?",
    choices: ["r = -0.10", "r = 1.00 (or very near 1)", "r = 0.30"],
    answer: "r = 1.00 (or very near 1)",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Data - practice sessions and points scored: (2, 30), (4, 36), (6, 42), (8, 48), (10, 85). The first four points rise steadily by 6 points per 2 sessions. Give the outlier in the form (sessions, points).",
    answer: "(10, 85)", accept: ["10, 85", "(10,85)"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Data were collected for rainfall from 0 to 40 mm, and a model predicts runoff for a day with 25 mm of rain. This prediction is an example of...",
    choices: ["Extrapolation", "Interpolation", "An outlier"],
    answer: "Interpolation",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A model gives ticket sales as y = 4x + 20, where x is the number of ads placed. Predict sales when x = 7.",
    answer: "48", accept: ["48 tickets", "48 sales"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "Data - x and y: (1, 5), (2, 9), (3, 17), (4, 29), (5, 45). The y-steps are 4, 8, 12, 16. Which model judgement is correct?",
    choices: [
      "A linear model fits well because the data rise",
      "A linear model fits poorly - the growing steps show a curve, so a non-linear model should be tested",
      "The data show a strong negative correlation",
    ],
    answer: "A linear model fits poorly - the growing steps show a curve, so a non-linear model should be tested",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A data set has r = -0.92. Give the strength in one word: strong, weak or none.",
    answer: "Strong", accept: ["strong"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "A scatter plot has one point far from the pattern, recorded on a day when the measuring device was faulty. What is the best next step?",
    choices: [
      "Keep the point and say nothing about it",
      "Investigate the point, and report the analysis with the suspicious point flagged or corrected",
      "Delete half of the good points to balance it",
    ],
    answer: "Investigate the point, and report the analysis with the suspicious point flagged or corrected",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - prediction value",
    question:
      "A model gives height in cm as y = 3x + 15, where x is weeks, based on data from 0 to 12 weeks. (a) Predict the height at 9 weeks, in cm. (b) Is this interpolation or extrapolation? Answer like: 42; interpolation.",
    answer: "(a) 42 (b) Interpolation",
    accept: ["42; interpolation", "42 cm, interpolation", "(a) 42 (b) interpolation"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A phone's value is modelled by y = -500x + 8000 (y in dollars, x in years). After how many years does the model predict a value of $3000?",
    answer: "10", accept: ["10 years", "ten years"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - must-pass",
    question: "A model built from data for children aged 6 to 12 predicts that a 40-year-old is 60 cm tall. Which verdict is correct?",
    choices: [
      "The prediction is reliable because it came from a fitted model",
      "The prediction is meaningless - age 40 is far outside the data range, so this is a broken extrapolation",
      "The prediction proves adults shrink to 60 cm",
    ],
    answer: "The prediction is meaningless - age 40 is far outside the data range, so this is a broken extrapolation",
    hints: ["", "", ""],
  },
];
