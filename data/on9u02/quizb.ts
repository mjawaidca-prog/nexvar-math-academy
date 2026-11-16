// Quiz B - second attempt form (parallel to Quiz A)
// ON G9 D1.3 scatter plots, correlation and regression.
// No hints in quizzes, by design.

import type { PracticeItem } from "../u04";

export const ON9U02_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Data - x and y: (1, 50), (2, 42), (3, 34), (4, 26), (5, 18). Which correlation coefficient best matches this scatter plot?",
    choices: ["r = 0.95", "r = -1.00 (or very near -1)", "r = -0.20"],
    answer: "r = -1.00 (or very near -1)",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Data - weeks of rehearsal and lines memorized: (1, 20), (2, 27), (3, 34), (4, 41), (5, 90). The first four points rise steadily by 7 lines per week. Give the outlier in the form (weeks, lines).",
    answer: "(5, 90)", accept: ["5, 90", "(5,90)"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Data were collected for wind speeds from 5 to 30 km/h, and a model predicts power output for a day with 45 km/h winds. This prediction is an example of...",
    choices: ["Interpolation", "Extrapolation", "An outlier"],
    answer: "Extrapolation",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A model gives bus riders as y = 5x + 10, where x is the number of new houses built nearby (in tens). Predict the riders when x = 6.",
    answer: "40", accept: ["40 riders"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "Data - x and y: (1, 8), (2, 13), (3, 18), (4, 23), (5, 28). The y-steps are exactly 5 each time and the points sit on a straight path. Which model judgement is correct?",
    choices: [
      "A linear model fits very well - the steps are equal and steady",
      "A linear model fits poorly - a curve is needed",
      "There is no correlation in the data",
    ],
    answer: "A linear model fits very well - the steps are equal and steady",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A data set has r = -0.25. Give the strength in one word: strong, weak or none.",
    answer: "Weak", accept: ["weak"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "A fitted line is strongly pulled upward by one far-away point, and without that point the remaining points show almost no trend. What does this tell you?",
    choices: [
      "The strong correlation is real and caused by the first variable",
      "The apparent correlation rests on a single outlier and should not be trusted without investigating it",
      "Outliers always make correlations stronger and more honest",
    ],
    answer: "The apparent correlation rests on a single outlier and should not be trusted without investigating it",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - prediction value",
    question:
      "A model gives mass in kg as y = 2x + 30, where x is months, based on data from 2 to 14 months. (a) Predict the mass at 11 months, in kg. (b) Is this interpolation or extrapolation? Answer like: 52; interpolation.",
    answer: "(a) 52 (b) Interpolation",
    accept: ["52; interpolation", "52 kg, interpolation", "(a) 52 (b) interpolation"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A laptop's value is modelled by y = -800x + 15000 (y in dollars, x in years). After how many years does the model predict a value of $7000?",
    answer: "10", accept: ["10 years", "ten years"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - must-pass",
    question: "A score model y = 7x + 40, built from 0 to 8 practice hours, is used to claim a score of 145 on a test marked out of 120 after 15 hours. Which verdict is correct?",
    choices: [
      "The claim is sound - equations do not make mistakes",
      "The claim fails - 15 hours is an extrapolation beyond the data, and 145 exceeds the test's maximum score",
      "The claim is sound - more practice must always raise the score at the same rate",
    ],
    answer: "The claim fails - 15 hours is an extrapolation beyond the data, and 145 exceeds the test's maximum score",
    hints: ["", "", ""],
  },
];
