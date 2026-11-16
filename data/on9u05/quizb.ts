// Quiz B - parallel form
// ON G9 D2.1/D2.2/D2.4/D2.5 mathematical modelling cycle.
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ON9U05_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A model predicts trail users as users = 60 + 9d, where d is days since the trail opened. What does the model predict for d = 6?",
    answer: "114", accept: ["114 users"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A model predicted 150 skaters at a rink in Cornwall on Sunday. The actual number was 162. What is the residual (actual - predicted)?",
    answer: "12", accept: ["12 skaters"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Model T has residuals of 3, -2, 1, and 0 on its four data points. Model U has residuals of 17, -15, 19, and -11 on the same data. Which model fits better?",
    choices: [
      "Model U, because its residuals are larger",
      "Model T, because its predictions stay much closer to the actual values",
      "They fit equally well",
    ],
    answer: "Model T, because its predictions stay much closer to the actual values",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "A model of campground bookings was built using data from July and August in Algonquin Park. Which is a genuine limitation of the model?",
    choices: [
      "It may not predict January bookings well, because it was built only on summer data",
      "It uses an equation to make predictions",
      "It was built from real booking data",
    ],
    answer: "It may not predict January bookings well, because it was built only on summer data",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A table shows a tomato plant's height: week 0 -> 9 cm, week 1 -> 14 cm, week 2 -> 19 cm, week 3 -> 24 cm. The model is height = 9 + mw. What is the value of m?",
    answer: "5", accept: ["5 cm per week"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Which display best shows whether two paired measurements - hours of sunlight and sunflower growth - are related?",
    choices: ["A scatter plot", "A pie chart of seed types", "An alphabetical list of gardeners"],
    answer: "A scatter plot",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Which of these is a question of interest that requires collecting and analysing data?",
    choices: [
      "How many students buy lunch at the cafeteria each day this month?",
      "What year did the cafeteria open?",
      "How is the word cafeteria spelled?",
    ],
    answer: "How many students buy lunch at the cafeteria each day this month?",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - value",
    question: "A model predicted 140 riders for a train trip in London, Ontario. The actual number of riders was 131. What is the residual (actual - predicted)?",
    answer: "-9", accept: ["-9 riders"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "After a mismatch, a model for bike rentals is adjusted: the old model was rentals = 20 + 3w and the new model is rentals = 20 + 6w, where w is weeks. What does the new model predict for week 7?",
    answer: "62", accept: ["62 rentals"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "A model built from data for inputs between 0 and 15 is used to predict the output for an input of 400. A reviewer says: 'This prediction is extrapolation and is unreliable.' Is the reviewer right? Answer right or wrong.",
    choices: ["Right", "Wrong"],
    answer: "Right",
    hints: ["", "", ""],
  },
];
