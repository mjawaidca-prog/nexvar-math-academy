// Quiz B - parallel retake form
// ON G8 C3.1/C3.2 Coding: analysis of data to inform and communicate decisions.
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ONG8U01_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Code runs on data = [5, 11, 4]. It sets sum to 0, then adds each value in data to sum. What is the final value of sum?",
    choices: ["16", "20", "11", "3"],
    answer: "20",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Data: [15, 25, 35]. Code adds all values to get sum, then sets mean to sum / 3. What is the mean?",
    answer: "25", accept: ["twenty-five", "twenty five"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Data: [22, 8, 31, 14, 5]. Code counts how many values are greater than 15. What is the count?",
    answer: "2", accept: ["two"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "Data: times [40, 52, 48]. Code adds all values (sum = 140), then sets mean to sum / 4. What is wrong?",
    choices: [
      "Nothing - dividing by 4 is correct",
      "The sum should be divided by the smallest value, 40",
      "The data set has only 3 values, so the code must divide by 3",
      "The code should not use a mean for times",
    ],
    answer: "The data set has only 3 values, so the code must divide by 3",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Data: [45, 62, 38, 71]. Code counts how many values are >= 50. The threshold is changed from 50 to 40. What is the new count?",
    answer: "3", accept: ["three"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Code A makes one pass over a data set to find both the mean and the count above a threshold. Code B makes a separate pass for each. Both give the same results. Which statement is correct?",
    choices: [
      "Code B is more efficient because each pass is simpler",
      "They are equally efficient because the results match",
      "Code A is more efficient because it does the same work in fewer passes",
      "Efficiency only matters for drawing code, not data code",
    ],
    answer: "Code A is more efficient because it does the same work in fewer passes",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Data: [5, 15, 10, 10]. Code finds the mean, then: if mean >= 12 then: display 'High average'. else: display 'Low average'. What does the code display?",
    answer: "Low average", accept: ["low average"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - value check",
    question: "Data: [7, 13, 9, 19]. Code adds all values to get sum, then sets mean to sum / 4. What is the mean?",
    answer: "12", accept: ["twelve"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "In data-analysis code, what does a count usually tell you?",
    choices: [
      "How many values in the data set meet a condition",
      "The sum of all the values",
      "The average of all the values",
      "The order the values were recorded in",
    ],
    answer: "How many values in the data set meet a condition",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "True or false? Data: [20, 40, 30]. Code finds the mean. If the data value 20 is changed to 50, the mean increases by 10.",
    choices: ["True", "False"],
    answer: "True",
    hints: ["", "", ""],
  },
];
