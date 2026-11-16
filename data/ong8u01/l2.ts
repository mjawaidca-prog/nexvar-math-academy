// Lesson ONG8U01 L2 - ON G8 C3.2 "read and alter existing code involving the
// analysis of data in order to inform and communicate decisions, and describe
// how changes to the code affect the outcomes and the efficiency of the code"
import type { PracticeItem } from "../u04";
import type { ONG8U01LessonData } from "./index";

export const ONG8U01L2_GOAL =
  "I can read data-analysis code, alter it, and describe how the change affects the outcome, the decision, and the efficiency.";

export const ONG8U01L2_VOCAB = [
  { term: "Alter", def: "to change part of existing code, like changing a threshold, a data value, or the number a mean divides by." },
  { term: "Threshold", def: "the value a condition compares against. Raising it makes a count smaller or a decision harder to reach; lowering it does the opposite." },
  { term: "Decision rule", def: "the if statement that turns an analysis result into a decision, like if mean >= 13 then plant." },
  { term: "Efficiency", def: "how much code it takes to get an outcome: code that analyses the data in one pass is more efficient than code that re-reads the data many times." },
];

export const ONG8U01L2_TEACHING: ONG8U01LessonData["teaching"] = {
  workedExample:
    "Code analyses test marks: data = [70, 85, 90, 65]. It counts how many values are >= 80. Trace the original: 70 no, 85 yes, 90 yes, 65 no - the count is 2. Now alter ONE thing: change the threshold from 80 to 70. Trace again: 70 yes (70 >= 70 is true), 85 yes, 90 yes, 65 no - the count is now 3. Lowering the threshold by 10 let one more value qualify, so the count rose from 2 to 3. To describe a threshold change, re-test every value against the new threshold - values near the old threshold are the ones that flip.",
  selfExplanation: {
    prompt: "In the worked example, only ONE value flipped when the threshold changed from 80 to 70. Which value, and why only that one?",
    choices: [
      "70, because it sits between the old and new thresholds - the others were already above 80 or still below 70",
      "90, because it is the largest value in the data set, and the largest value is always the one that flips first",
      "65, because lowering a threshold makes every value qualify, including the ones far below it",
    ],
    answer: "70, because it sits between the old and new thresholds - the others were already above 80 or still below 70",
  },
  paired:
    "Data: [40, 55, 60, 35]. Code counts values >= 50, giving a count of 2 (55 and 60). The threshold is changed from 50 to 40. -> Re-test: 40 yes, 55 yes, 60 yes, 35 no. The new count is 3.",
  faded:
    "Data: [20, 30, 40]. Code finds the mean, which is 30. One data value is changed: the 20 becomes 50, so the data is [50, 30, 40]. The new mean is ___. -> 40",
};

export const ONG8U01L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Data: [70, 85, 90, 65]. Code counts how many values are >= 80. The threshold is changed from 80 to 90. What is the new count?",
    answer: "1", accept: ["one"],
    hints: ["Re-test every value against the new threshold, 90.", "85 no longer qualifies. Only 90 itself qualifies (>= includes equal).", "Only 90 qualifies: the count is 1."],
    wrongFeedback: "Re-test against 90: 70 no, 85 no, 90 yes (equal counts for >=), 65 no. The new count is 1. Raising the threshold from 80 to 90 removed 85 from the count, which fell from 2 to 1.",
  },
  {
    n: 2, type: "mc",
    question: "Data: rainfall [4, 0, 6, 2]. Code finds the mean rainfall: sum 12, mean 12 / 4 = 3 mm. A data value is corrected: the 6 becomes 10, so the data is [4, 0, 10, 2]. What is the new mean?",
    choices: ["3 mm", "4 mm", "5 mm", "16 mm"],
    answer: "4 mm",
    hints: ["Recompute the sum with the corrected value.", "New sum: 4 + 0 + 10 + 2 = 16. Still 4 values.", "16 / 4 = 4 mm."],
    wrongFeedback: "New sum: 4 + 0 + 10 + 2 = 16. The data set still has 4 values, so the new mean is 16 / 4 = 4 mm. The correction raised the sum by 4, which raised the mean by 1.",
  },
  {
    n: 3, type: "short",
    question: "Data: [15, 25, 35, 45]. Code finds the mean, then: if mean >= 30 then: display 'Order more stock'. else: display 'Stock is fine'. A shop in Waterloo runs it. What does the code display?",
    answer: "Order more stock", accept: ["order more stock"],
    hints: ["Find the mean first: add all four values, divide by 4.", "Sum: 15 + 25 + 35 + 45 = 120. Mean: 120 / 4 = 30.", "30 >= 30 is true (>= includes equal), so the then part runs."],
    wrongFeedback: "Sum: 120, and there are 4 values, so the mean is 30. The condition 30 >= 30 is true because >= includes equal, so the code displays 'Order more stock'.",
  },
  {
    n: 4, type: "mc",
    question: "Buggy code: data = [12, 18, 24]. It sets sum to 54, then sets mean to sum / 4, giving 13.5. What is the bug, and what is the correct mean?",
    choices: [
      "There is no bug - 13.5 is correct",
      "The code divides by 4, but there are only 3 values - the correct mean is 18",
      "The sum is wrong - the correct mean is 13.5",
      "The code should divide by the largest value, 24",
    ],
    answer: "The code divides by 4, but there are only 3 values - the correct mean is 18",
    hints: ["Count the values in the data set.", "12, 18, 24 - that is 3 values. A mean divides by the count of values.", "54 / 3 = 18."],
    wrongFeedback: "A mean divides the sum by the NUMBER of values. The data set has 3 values, so the divisor must be 3: 54 / 3 = 18. Dividing by 4 gave the wrong mean, 13.5 - the divisor is the bug.",
  },
  {
    n: 5, type: "short",
    question: "Data: race times [55, 62, 48, 70]. Code counts how many times are < 60, giving a count of 2. The condition is changed from < 60 to < 50. What is the new count?",
    answer: "1", accept: ["one"],
    hints: ["Re-test every time against the new condition, < 50.", "55 no longer qualifies. Only 48 is under 50.", "Only 48 qualifies: the count is 1."],
    wrongFeedback: "Re-test against < 50: 55 no, 62 no, 48 yes, 70 no. The new count is 1. Tightening the condition from < 60 to < 50 removed 55 from the count.",
  },
  {
    n: 6, type: "mc",
    question: "Code A reads a 100-value data set once, adding each value to sum and counting values above a threshold in the same pass. Code B reads the whole data set twice - once for the sum, once for the count. Both give the same results. Which statement is correct?",
    choices: [
      "Code B is more efficient because it reads the data more carefully",
      "Code A is more efficient because it gets the same results in one pass instead of two",
      "They are equally efficient because the results are the same",
      "Efficiency cannot be compared when results are the same",
    ],
    answer: "Code A is more efficient because it gets the same results in one pass instead of two",
    hints: ["Efficiency is about how much work the code does for the same outcome.", "One pass over 100 values vs two passes over 100 values.", "Same results, half the passes: Code A is more efficient."],
    wrongFeedback: "Both codes give the same results, so compare the work: Code A passes over the data once, Code B passes over it twice. Same outcome with less work means Code A is more efficient.",
  },
  {
    n: 7, type: "short",
    question: "Data: temperatures [10, 14, 18, 12, 16]. Code finds the mean (14), then: if mean >= 15 then: display 'Plant the garden'. else: display 'Wait'. The decision threshold is changed from 15 to 13. What does the altered code display?",
    answer: "Plant the garden", accept: ["plant the garden"],
    hints: ["The mean does not change - only the threshold does. The mean is 14.", "Check the new condition: is 14 >= 13?", "14 >= 13 is true, so the then part runs."],
    wrongFeedback: "The mean stays 14 - only the decision threshold changed. The new condition 14 >= 13 is true, so the altered code displays 'Plant the garden'. Lowering the threshold flipped the decision from 'Wait' to 'Plant the garden'.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - value check",
    question: "Data: [9, 13, 7, 19, 12]. Code counts how many values are greater than 10. The threshold is changed from 10 to 12. What is the new count?",
    answer: "2", accept: ["two"],
    hints: ["Re-test every value against 'greater than 12' - strictly greater, not equal.", "13 and 19 are greater than 12. 12 itself is not greater than 12.", "13 and 19: the count is 2."],
    wrongFeedback: "Re-test against > 12: 9 no, 13 yes, 7 no, 19 yes, 12 no (12 is not greater than 12). The new count is 2. The original count against > 10 was 3 - the value 12 dropped out.",
  },
  {
    n: 9, type: "mc",
    question: "Data: marks [60, 75, 80, 95]. Code counts values >= 75, giving 3. The threshold is changed from 75 to 100. A student says the new count is 1. Is the student right?",
    choices: [
      "Yes - 95 is close enough to 100",
      "No - no value is >= 100, so the new count is 0",
      "Yes - the largest value always counts",
      "No - the new count is 4",
    ],
    answer: "No - no value is >= 100, so the new count is 0",
    hints: ["Test the largest value against the new threshold: is 95 >= 100?", "95 < 100, so even the largest value fails.", "If the largest fails, every value fails: count 0."],
    wrongFeedback: "Test each value against >= 100: 60 no, 75 no, 80 no, 95 no - 95 is less than 100, and 'close' does not count. The new count is 0, so the student is wrong.",
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "True or false? Data: [30, 50, 40]. Code finds the mean. If the data value 30 is changed to 60, the mean increases by 10.",
    choices: ["True", "False"],
    answer: "True",
    hints: ["Compute both means and compare.", "Original mean: 120 / 3 = 40. New data [60, 50, 40]: sum 150, mean 50.", "50 - 40 = 10."],
    wrongFeedback: "Original mean: (30 + 50 + 40) / 3 = 120 / 3 = 40. Altered data [60, 50, 40]: sum 150, mean 150 / 3 = 50. The increase is 50 - 40 = 10 (the +30 in one value, spread over 3 values). The statement is true.",
  },
];
