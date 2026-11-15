// Lesson BCWPMU02 L1 - BC Workplace Mathematics 10 "central tendency"
import type { PracticeItem } from "../u04";
import type { BCWPMU02LessonData } from "./index";

export const BCWPMU02L1_GOAL =
  "I can find the mean, median, mode, and range of a data set and use them to describe workplace data.";

export const BCWPMU02L1_VOCAB = [
  { term: "Mean", def: "the sum of the values divided by how many values there are. It is the fair-share average." },
  { term: "Median", def: "the middle value when the data are ordered. With an even count, it is the mean of the two middle values." },
  { term: "Mode", def: "the value that appears most often. A data set can have one mode, several, or none." },
  { term: "Range", def: "the spread of the data: largest value - smallest value. Range is a measure of spread, NOT of central tendency." },
];

export const BCWPMU02L1_TEACHING: BCWPMU02LessonData["teaching"] = {
  workedExample:
    "A cafe records the hours worked by five staff on Saturday: 6, 8, 8, 9, 9. Describe the data. Step 1 (mean): (6 + 8 + 8 + 9 + 9) / 5 = 40 / 5 = 8 hours. Step 2 (median): the data are already ordered; the middle (3rd) value is 8 hours. Step 3 (mode): 8 and 9 both appear twice — this data set has TWO modes, 8 and 9. Step 4 (range): 9 - 6 = 3 hours. Say it plainly: mean, median, and mode each name a 'typical' value in a different way; the range does not name a typical value at all — it measures how spread out the data are.",
  selfExplanation: {
    prompt: "Why is the range not a measure of central tendency?",
    choices: [
      "Because it is always the smallest number",
      "Because it describes spread (largest - smallest), not a typical or central value",
      "Because it is too hard to calculate",
    ],
    answer: "Because it describes spread (largest - smallest), not a typical or central value",
  },
  paired: "Find the mean and range of 5, 9, 11, 15. -> Mean: 40 / 4 = 10. Range: 15 - 5 = 10",
  faded: "\"For 4, 7, 7, 10, 12: the median is the ___ value when ordered, which is ___; the mode is ___.\" -> middle (3rd); 7; 7",
  visuals: {
    workedExample: {
      kind: "dotPlot",
      min: 5,
      max: 10,
      stacks: [
        { value: 6, count: 1 },
        { value: 8, count: 2 },
        { value: 9, count: 2 },
      ],
      axisLabel: "Hours worked",
      caption: "Saturday hours: one 6, two 8s, two 9s — mean 8, median 8, modes 8 and 9, range 3.",
    },
  },
};

export const BCWPMU02L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find the mean of 4, 6, 9, 5.",
    answer: "6", accept: ["6"],
    hints: [
      "Add all the values, then divide by how many there are.",
      "The sum is 24 and there are 4 values.",
      "24 / 4 = 6.",
    ],
    wrongFeedback: "Mean = sum / count = (4 + 6 + 9 + 5) / 4 = 24 / 4 = 6.",
  },
  {
    n: 2, type: "short",
    question: "Find the median of 3, 7, 9, 11, 15.",
    answer: "9", accept: ["9"],
    hints: [
      "The data are already in order. Find the middle value.",
      "With 5 values, the middle is the 3rd.",
      "The 3rd value is 9.",
    ],
    wrongFeedback: "Ordered, the middle (3rd) of 5 values is 9 — that is the median.",
  },
  {
    n: 3, type: "short",
    question: "Find the mode of 2, 5, 5, 7, 5, 9.",
    answer: "5", accept: ["5"],
    hints: [
      "Count how often each value appears.",
      "5 appears three times — more than any other value.",
      "The mode is 5.",
    ],
    wrongFeedback: "The mode is the most frequent value: 5 appears 3 times, more than 2, 7, or 9.",
  },
  {
    n: 4, type: "short",
    question: "Find the range of 12, 7, 19, 4.",
    answer: "15", accept: ["15"],
    hints: [
      "Range = largest - smallest.",
      "Largest is 19, smallest is 4.",
      "19 - 4 = 15.",
    ],
    wrongFeedback: "Range = largest - smallest = 19 - 4 = 15.",
  },
  {
    n: 5, type: "mc",
    question: "What is the median of 10, 4, 8, 6?",
    choices: ["6", "7", "8", "10"], answer: "7",
    hints: [
      "Order the data first: 4, 6, 8, 10.",
      "There is an even count, so the median is the mean of the two middle values, 6 and 8.",
      "(6 + 8) / 2 = 7.",
    ],
    wrongFeedback: "With an even count there is no single middle value: order the data (4, 6, 8, 10) and average the two middle values: (6 + 8) / 2 = 7.",
  },
  {
    n: 6, type: "short",
    question: "A server records tips of $12, $18, $10, $20, and $15 over five shifts. What is the mean tip?",
    answer: "$15", accept: ["15", "$15.00"],
    hints: [
      "Add the tips, then divide by 5 shifts.",
      "12 + 18 + 10 + 20 + 15 = 75.",
      "75 / 5 = $15.",
    ],
    wrongFeedback: "Mean tip = (12 + 18 + 10 + 20 + 15) / 5 = 75 / 5 = $15.",
  },
  {
    n: 7, type: "mc",
    question: "Which of these is NOT a measure of central tendency?",
    choices: ["Mean", "Median", "Mode", "Range"], answer: "Range",
    hints: [
      "Three of these name a typical, central value. One names something else.",
      "Central tendency is about the centre of the data.",
      "The range measures spread, not centre.",
    ],
    wrongFeedback: "Mean, median, and mode each name a typical value. The range (largest - smallest) measures spread, so it is not a measure of central tendency.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "For the data 5, 5, 6, 10, 14, Pat adds the values, gets 40, and says: \"The mean is 40.\" Find Pat's mistake and give the correct mean.",
    answer: "8", accept: ["8", "40 is the sum; the mean divides by the count: 40 / 5 = 8"],
    hints: [
      "Pat stopped halfway. What is the second step of finding a mean?",
      "The sum must be divided by how many values there are.",
      "40 / 5 = 8.",
    ],
    wrongFeedback: "40 is only the SUM. The mean shares the sum fairly among the 5 values: 40 / 5 = 8.",
  },
  {
    n: 9, type: "short",
    question: "A warehouse worker's daily hours for five days are 7, 8, 8, 6, 8. What is the mode of the hours?",
    answer: "8", accept: ["8", "8 hours"],
    hints: [
      "Count how often each number of hours appears.",
      "8 appears three times; 7 and 6 appear once each.",
      "The mode is 8.",
    ],
    wrongFeedback: "The most frequent value is 8 — it appears 3 times, more than 6 or 7.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A delivery driver makes 14, 18, 18, 22, and 28 deliveries on five days. (a) Find the mean number of deliveries. (b) Find the range.",
    answer: "(a) 20 (b) 14", accept: ["20; 14", "(a) 20 (b) 14"],
    hints: [
      "For (a): sum, then divide by 5. For (b): largest - smallest.",
      "(a) The sum is 100. (b) 28 - 14.",
      "(a) 100 / 5 = 20. (b) 14.",
    ],
    wrongFeedback: "Part (a): mean = (14 + 18 + 18 + 22 + 28) / 5 = 100 / 5 = 20. Part (b): range = 28 - 14 = 14.",
  },
];
