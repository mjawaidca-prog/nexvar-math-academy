// Quiz A - first attempt form
// ON G9 D2.1/D2.2/D2.4/D2.5 mathematical modelling cycle.
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ON9U05_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A model predicts market visitors as visitors = 80 + 12d, where d is days since opening. What does the model predict for d = 5?",
    answer: "140", accept: ["140 visitors"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A model predicted 240 swimmers at a pool in Belleville on Saturday. The actual number was 228. What is the residual (actual - predicted)?",
    answer: "-12", accept: ["-12 swimmers"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Model R has residuals of 2, -1, 3, and 0 on its four data points. Model S has residuals of 14, -16, 11, and -13 on the same data. Which model fits better?",
    choices: [
      "Model S, because its residuals are larger",
      "Model R, because its predictions stay much closer to the actual values",
      "They fit equally well",
    ],
    answer: "Model R, because its predictions stay much closer to the actual values",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "A model of farmers' market sales was built using data from June and July in Stratford. Which is a genuine limitation of the model?",
    choices: [
      "It may not predict December sales well, because it was built only on summer data",
      "It uses an equation to make predictions",
      "It was built from real sales data",
    ],
    answer: "It may not predict December sales well, because it was built only on summer data",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A table shows a sapling's height: week 0 -> 12 cm, week 1 -> 16 cm, week 2 -> 20 cm, week 3 -> 24 cm. The model is height = 12 + mw. What is the value of m?",
    answer: "4", accept: ["4 cm per week"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Which display best shows whether two paired measurements - daily temperature and daily lemonade sales - are related?",
    choices: ["A scatter plot", "A pie chart of cup sizes", "An alphabetical list of customers"],
    answer: "A scatter plot",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Which of these is a question of interest that requires collecting and analysing data?",
    choices: [
      "How many books does the school library lend each week this term?",
      "What year was the school built?",
      "How is the word library spelled?",
    ],
    answer: "How many books does the school library lend each week this term?",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - value",
    question: "A model predicted 95 riders for a ferry trip in Kingston. The actual number of riders was 103. What is the residual (actual - predicted)?",
    answer: "8", accept: ["8 riders"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "After a mismatch, a model for equipment rentals is adjusted: the old model was rentals = 30 + 4w and the new model is rentals = 30 + 7w, where w is weeks. What does the new model predict for week 5?",
    answer: "65", accept: ["65 rentals"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "A model built from data for inputs between 0 and 20 is used to predict the output for an input of 500. A reviewer says: 'This prediction is extrapolation and is unreliable.' Is the reviewer right? Answer right or wrong.",
    choices: ["Right", "Wrong"],
    answer: "Right",
    hints: ["", "", ""],
  },
];
