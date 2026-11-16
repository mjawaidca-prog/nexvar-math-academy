// Quiz A - first attempt form
// ON G8 C3.1/C3.2 Coding: analysis of data to inform and communicate decisions.
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ONG8U01_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Code runs on data = [7, 3, 10]. It sets sum to 0, then adds each value in data to sum. What is the final value of sum?",
    choices: ["17", "20", "10", "3"],
    answer: "20",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Data: [12, 18, 24]. Code adds all values to get sum, then sets mean to sum / 3. What is the mean?",
    answer: "18", accept: ["eighteen"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Data: [9, 4, 16, 7, 20]. Code counts how many values are greater than 10. What is the count?",
    answer: "2", accept: ["two"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "Data: marks [55, 68, 92, 74]. Code adds all values (sum = 289), then sets mean to sum / 5. What is wrong?",
    choices: [
      "Nothing - dividing by 5 is correct",
      "The data set has only 4 values, so the code must divide by 4",
      "The sum should be divided by the largest value, 92",
      "Means must always be whole numbers",
    ],
    answer: "The data set has only 4 values, so the code must divide by 4",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Data: [70, 85, 90, 65]. Code counts how many values are >= 80. The threshold is changed from 80 to 70. What is the new count?",
    answer: "3", accept: ["three"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Code A analyses a data set in one pass, finding the sum and the count above a threshold together. Code B makes two full passes, one for the sum and one for the count. Both give the same results. Which is more efficient?",
    choices: [
      "Code B, because two passes are more careful",
      "Code A, because it gets the same results in one pass",
      "They are equally efficient",
      "Neither - efficiency does not apply to data code",
    ],
    answer: "Code A, because it gets the same results in one pass",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Data: [20, 10, 30, 40]. Code finds the mean, then: if mean >= 25 then: display 'High average'. else: display 'Low average'. What does the code display?",
    answer: "High average", accept: ["high average"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - value check",
    question: "Data: [8, 14, 10, 18]. Code adds all values to get sum, then sets mean to sum / 4. What is the mean?",
    answer: "12.5", accept: ["12.5", "25/2"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "What is a mean?",
    choices: [
      "The largest value in a data set",
      "The sum of the values divided by how many values there are",
      "The number of values in a data set",
      "The difference between the largest and smallest values",
    ],
    answer: "The sum of the values divided by how many values there are",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "True or false? Data: [6, 18, 9, 15]. Code counts how many values are greater than or equal to 15. The count is 2.",
    choices: ["True", "False"],
    answer: "True",
    hints: ["", "", ""],
  },
];
