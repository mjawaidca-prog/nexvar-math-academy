// Lesson ONG8U01 L1 - ON G8 C3.1 "solve problems and create computational
// representations of mathematical situations by writing and executing code,
// including code that involves the analysis of data in order to inform and
// communicate decisions"
import type { PracticeItem } from "../u04";
import type { ONG8U01LessonData } from "./index";

export const ONG8U01L1_GOAL =
  "I can write and trace code that analyses a data set - finding sums, means, and counts - and use the result to make a decision.";

export const ONG8U01L1_VOCAB = [
  { term: "Data set", def: "a list of values the code works with, like the daily temperatures [10, 14, 18, 12, 16]." },
  { term: "Mean", def: "the sum of the values divided by how many values there are. It is also called the average." },
  { term: "Count", def: "how many values in a data set meet a condition, like how many are greater than 10." },
  { term: "Threshold", def: "the value a condition compares against, like the 13 in mean >= 13, often used to make a decision." },
];

export const ONG8U01L1_TEACHING: ONG8U01LessonData["teaching"] = {
  workedExample:
    "A gardener in Ottawa recorded 5 daily high temperatures: data = [10, 14, 18, 12, 16]. Code: set sum to 0. For each value in data: add the value to sum. set mean to sum / 5. if mean >= 13 then: display 'Plant the garden'. else: display 'Wait for warmer days'. Trace it. Sum: 10 + 14 + 18 + 12 + 16 = 70. Mean: 70 / 5 = 14. Decision check: is 14 >= 13? Yes, so the code displays 'Plant the garden'. The code analysed the data (sum and mean) and used the result to inform a decision - that is what data-analysis code is for.",
  selfExplanation: {
    prompt: "In the worked example, the code divides the sum by 5. Why 5?",
    choices: [
      "Because 5 is the largest value in the data set, and means divide by the largest value",
      "Because the data set has 5 values, and a mean divides by the number of values",
      "Because the threshold in the if statement is 5, and the divisor copies the threshold",
    ],
    answer: "Because the data set has 5 values, and a mean divides by the number of values",
  },
  paired:
    "Data: quiz marks [80, 90, 70]. Code adds all values, then divides by 3 for the mean, then: if mean >= 75 then: display 'Honours average'. -> Sum: 80 + 90 + 70 = 240. Mean: 240 / 3 = 80. 80 >= 75 is true, so the code displays 'Honours average'.",
  faded:
    "Data: rainfall in millimetres [4, 0, 6, 2]. Code adds all values, then divides by 4 for the mean. The sum is 12, so the mean rainfall is ___ mm. -> 3",
};

export const ONG8U01L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Code runs on data = [4, 8, 6]. It sets sum to 0, then adds each value in data to sum. What is the final value of sum?",
    choices: ["14", "18", "8", "3"],
    answer: "18",
    hints: ["Add every value in the list, in order.", "4 + 8 = 12, then add the last value.", "4 + 8 + 6 = 18."],
    wrongFeedback: "The code adds every value in the data set: 4 + 8 + 6 = 18. The final sum is 18 - not just the first two values (12) or the middle value (8).",
  },
  {
    n: 2, type: "short",
    question: "Data: [10, 20, 30]. Code adds all values to get sum, then sets mean to sum / 3. What is the mean?",
    answer: "20", accept: ["twenty"],
    hints: ["First find the sum of the three values.", "Sum: 10 + 20 + 30 = 60. Then divide by the number of values.", "60 / 3 = 20."],
    wrongFeedback: "Sum first: 10 + 20 + 30 = 60. A mean divides the sum by the number of values, and there are 3 values: 60 / 3 = 20.",
  },
  {
    n: 3, type: "short",
    question: "Data: [5, 12, 8, 15, 3]. Code counts how many values are greater than 10. What is the count?",
    answer: "2", accept: ["two"],
    hints: ["Check each value against 10, one at a time.", "12 and 15 are greater than 10. 5, 8, and 3 are not.", "Only 2 values are greater than 10."],
    wrongFeedback: "Test each value: 5 no, 12 yes, 8 no, 15 yes, 3 no. That is 2 values greater than 10, so the count is 2.",
  },
  {
    n: 4, type: "mc",
    question: "A coach in Mississauga wants code that counts how many of 4 race times are under 60 seconds. Data: [55, 62, 48, 70]. Which condition should the counting code use for each time?",
    choices: [
      "if time < 60 then: add 1 to count",
      "if time > 60 then: add 1 to count",
      "if time = 60 then: add 1 to count",
      "if time >= 70 then: add 1 to count",
    ],
    answer: "if time < 60 then: add 1 to count",
    hints: ["'Under 60' means less than 60. Which symbol says that?", "The count should grow only for times below 60.", "Under 60 is time < 60."],
    wrongFeedback: "'Under 60 seconds' means the time is less than 60, written time < 60. With that condition the code counts 55 and 48. The > 60 condition would count the slow times instead - the opposite of what the coach wants.",
  },
  {
    n: 5, type: "short",
    question: "Data: daily steps in thousands [6, 9, 4, 11, 5]. Code counts how many values are less than 6. What is the count?",
    answer: "2", accept: ["two"],
    hints: ["Check each value: is it less than 6?", "4 and 5 are less than 6. 6 itself is not less than 6.", "4 and 5 qualify: the count is 2."],
    wrongFeedback: "Test each value: 6 no (equal is not less), 9 no, 4 yes, 11 no, 5 yes. That is 2 values less than 6. Watch the boundary: 'less than 6' does not include 6 itself.",
  },
  {
    n: 6, type: "mc",
    question: "Data: marks [70, 85, 90, 65]. Code adds all values (sum = 310), then sets mean to sum / 5. A student says the mean is 62. What is wrong?",
    choices: [
      "Nothing - 310 / 5 = 62 is the correct mean",
      "The data set has only 4 values, so the code must divide by 4: the mean is 77.5",
      "The sum is wrong and should be 300",
      "Means are never allowed to have decimals",
    ],
    answer: "The data set has only 4 values, so the code must divide by 4: the mean is 77.5",
    hints: ["Count the values in the data set before dividing.", "There are 4 marks: 70, 85, 90, 65. The divisor must match that count.", "310 / 4 = 77.5. Dividing by 5 used the wrong count."],
    wrongFeedback: "A mean divides by the number of values. The data set has 4 values, not 5, so the code must divide 310 by 4, giving 77.5. Dividing by 5 (giving 62) is the error - and means can have decimals.",
  },
  {
    n: 7, type: "short",
    question: "Data: temperatures [2, -1, 5, 0]. Code finds the mean, then: if mean > 0 then: display 'Above freezing on average'. else: display 'Freezing on average'. What does the code display?",
    answer: "Above freezing on average", accept: ["above freezing on average"],
    hints: ["Find the sum first, watching the negative value.", "Sum: 2 + (-1) + 5 + 0 = 6. Mean: 6 / 4 = 1.5.", "1.5 > 0 is true, so the then part runs."],
    wrongFeedback: "Sum: 2 + (-1) + 5 + 0 = 6. Mean: 6 / 4 = 1.5. The condition 1.5 > 0 is true, so the code displays 'Above freezing on average'.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - value check",
    question: "Data: [6, 10, 12, 16]. Code adds all values to get sum, then sets mean to sum / 4. What is the mean?",
    answer: "11", accept: ["eleven"],
    hints: ["Add all four values first.", "6 + 10 + 12 + 16 = 44.", "44 / 4 = 11."],
    wrongFeedback: "Sum: 6 + 10 + 12 + 16 = 44. There are 4 values, so the mean is 44 / 4 = 11.",
  },
  {
    n: 9, type: "mc",
    question: "Data: bus delays in minutes [3, 12, 7, 20, 5, 9]. A transit planner in Toronto wants to know how many buses were delayed by MORE than 10 minutes. What count does the code give?",
    choices: ["1", "2", "3", "4"],
    answer: "2",
    hints: ["Check each delay against 10.", "12 and 20 are more than 10. The rest are not.", "12 and 20: a count of 2."],
    wrongFeedback: "Test each value: 3 no, 12 yes, 7 no, 20 yes, 5 no, 9 no. Only 12 and 20 are more than 10 minutes, so the count is 2.",
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "True or false? Data: [8, 14, 6, 12]. Code counts how many values are greater than or equal to 12. The count is 2.",
    choices: ["True", "False"],
    answer: "True",
    hints: ["Check each value against '>= 12' - remember equal counts.", "14 qualifies, and 12 qualifies because >= includes equal.", "14 and 12: the count is 2."],
    wrongFeedback: "Test each value: 8 no, 14 yes, 6 no, 12 yes - 12 counts because 'greater than or equal to' includes equal. The count is 2, so the statement is true.",
  },
];
