// Lesson USG7U01 L3 - CCSS 7.SP.B.3 (comparing two distributions: overlap, centers, MAD)
// MAD is taught inside this lesson (worked example) because 7.SP.B.3 grades it:
// definition taught = definition graded.
import type { PracticeItem } from "../u04";
import type { USG7U01LessonData } from "./index";

export const USG7U01L3_GOAL =
  "I can compare two data distributions by their centers and variability: compute the mean and the mean absolute deviation (MAD), express the difference between centers as a multiple of the MAD, and judge how much the distributions overlap.";

export const USG7U01L3_VOCAB = [
  { term: "Center", def: "a typical value of a distribution - in this lesson, its mean." },
  { term: "Mean absolute deviation (MAD)", def: "the mean of the distances from each value to the mean. It measures how spread out a distribution is: MAD = (sum of |value - mean|) / (number of values)." },
  { term: "Variability", def: "how spread out the values in a distribution are. A larger MAD means more variability." },
  { term: "Overlap", def: "the range of values two distributions share. Centers that differ by many MADs overlap little; centers that differ by less than about 1 MAD overlap a lot." },
];

const CLASS_A_PLOT = {
  kind: "dotPlot" as const,
  min: 3,
  max: 12,
  step: 1,
  stacks: [
    { value: 7, count: 1 },
    { value: 8, count: 2 },
    { value: 9, count: 2 },
    { value: 10, count: 2 },
    { value: 11, count: 1 },
  ],
  axisLabel: "Quiz score",
  caption: "Class A quiz scores: 7, 8, 8, 9, 9, 10, 10, 11.",
};

const CLASS_B_PLOT = {
  kind: "dotPlot" as const,
  min: 3,
  max: 12,
  step: 1,
  stacks: [
    { value: 4, count: 1 },
    { value: 5, count: 2 },
    { value: 6, count: 2 },
    { value: 7, count: 2 },
    { value: 8, count: 1 },
  ],
  axisLabel: "Quiz score",
  caption: "Class B quiz scores: 4, 5, 5, 6, 6, 7, 7, 8.",
};

export const USG7U01L3_TEACHING: USG7U01LessonData["teaching"] = {
  workedExample:
    "Two classes took the same quiz. Class A: 7, 8, 8, 9, 9, 10, 10, 11. Class B: 4, 5, 5, 6, 6, 7, 7, 8. Step 1 (centers): Class A's mean is 72/8 = 9. Class B's mean is 48/8 = 6. Step 2 (variability - the MAD): for Class A, the distances from the mean 9 are 2, 1, 1, 0, 0, 1, 1, 2, which sum to 8, so MAD = 8/8 = 1. For Class B, the distances from 6 are 2, 1, 1, 0, 0, 1, 1, 2 - MAD = 1 as well. Step 3 (compare): the difference between centers is 9 - 6 = 3, and 3 is 3 times the MAD of 1. Rule of thumb: when centers differ by about 2 or more MADs, the distributions are clearly different and overlap little - here Class A runs 7 to 11 and Class B runs 4 to 8, sharing only 7 and 8. When centers differ by less than about 1 MAD, the distributions overlap a lot and the groups look similar.",
  selfExplanation: {
    prompt: "The centers of two distributions differ by 3 MADs. What does that tell you?",
    choices: [
      "The two groups must have the same mean",
      "The groups are clearly different - their values overlap very little",
      "A difference can never be measured in MADs, because a MAD describes only one group at a time and is never compared with anything",
    ],
    answer: "The groups are clearly different - their values overlap very little",
  },
  paired:
    "Two plant groups' heights in cm: Group X: 10, 12, 12, 14 (mean 12, MAD 1). Group Y: 13, 15, 15, 17 (mean 15, MAD 1). Express the difference between centers as a multiple of the MAD. -> Difference = 15 - 12 = 3, which is 3 times the MAD of 1.",
  faded:
    "\"For Class A above (mean 9, MAD 1) and Class B (mean 6, MAD 1): the difference between centers is 9 - 6 = ___, which is ___ times the MAD.\" -> 3; 3",
  visuals: {
    workedExample: CLASS_A_PLOT,
    paired: CLASS_B_PLOT,
  },
};

export const USG7U01L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find the mean of: 4, 6, 6, 8, 11.",
    answer: "7", accept: ["7 points", "mean is 7"],
    hints: [
      "Add all five values, then divide by 5.",
      "The sum is 4 + 6 + 6 + 8 + 11 = 35.",
      "Compute 35 / 5.",
    ],
    wrongFeedback: "The sum is 35 and there are 5 values, so the mean is 35 / 5 = 7.",
  },
  {
    n: 2, type: "short",
    question: "Data: 2, 4, 4, 6, 9, with mean 5. Find the mean absolute deviation (MAD).",
    answer: "2", accept: ["2 points", "MAD is 2"],
    hints: [
      "First find each value's distance from the mean 5.",
      "The distances are 3, 1, 1, 1, 4.",
      "Average the distances: (3 + 1 + 1 + 1 + 4) / 5.",
    ],
    wrongFeedback: "Distances from the mean 5 are 3, 1, 1, 1, 4, summing to 10. MAD = 10 / 5 = 2.",
  },
  {
    n: 3, type: "mc",
    question: "Two distributions have centers that differ by 0.5 times the MAD. The distributions:",
    choices: ["Do not overlap at all", "Overlap a great deal", "Have identical values", "Cannot be compared"], answer: "Overlap a great deal",
    hints: [
      "Compare 0.5 MAD with the rule of thumb from the worked example.",
      "Less than about 1 MAD of difference means the centers are close compared with the spread.",
      "Close centers with wide spreads means the values mix together a lot.",
    ],
    wrongFeedback: "A difference of only 0.5 MAD is small compared with the spread, so the two distributions overlap a great deal - the groups look similar, even though their values are not identical.",
  },
  {
    n: 4, type: "short",
    question: "The dot plot shows Class A's quiz scores. How many students scored exactly 9?",
    answer: "2", accept: ["2 students"],
    hints: [
      "Find the value 9 on the axis and count the dots stacked above it.",
      "Each dot is one student's score.",
      "Count the stack above 9.",
    ],
    wrongFeedback: "The stack above 9 has 2 dots, so 2 students scored exactly 9. (The full data set is 7, 8, 8, 9, 9, 10, 10, 11.)",
    visual: CLASS_A_PLOT,
  },
  {
    n: 5, type: "short",
    question: "Distribution P has mean 42 and MAD 3. Distribution Q has mean 48. Express the difference between centers as a multiple of the MAD.",
    answer: "2 times the MAD", accept: ["2", "2 times", "2 MADs", "twice the MAD"],
    hints: [
      "First find the difference between centers: 48 - 42.",
      "The difference is 6. Now compare 6 with the MAD of 3.",
      "Compute 6 / 3.",
    ],
    wrongFeedback: "The difference between centers is 48 - 42 = 6, and 6 / 3 = 2, so the centers differ by 2 times the MAD.",
  },
  {
    n: 6, type: "mc",
    question: "A data set has a MAD of 0. What does that mean?",
    choices: ["The mean is 0", "All values are equal", "The data set is empty", "All values are negative"], answer: "All values are equal",
    hints: [
      "MAD is the average distance from the values to the mean.",
      "An average distance of 0 means every distance is 0.",
      "Distance 0 from the mean means each value equals the mean.",
    ],
    wrongFeedback: "MAD = 0 means every value is exactly at the mean - the average distance is 0 only when all values are equal. The mean itself could be any number.",
  },
  {
    n: 7, type: "short",
    question: "Group M has center 25 and Group N has center 27, with MAD 3 for both. The difference between centers is less than 1 MAD. Do the two distributions overlap a little or a lot?",
    answer: "A lot", accept: ["a lot", "they overlap a lot", "overlap a lot"],
    hints: [
      "Use the rule of thumb: difference under about 1 MAD means...?",
      "The centers are close compared with how spread out each group is.",
      "Close centers + wide spreads = heavy mixing of values.",
    ],
    wrongFeedback: "The centers differ by 2, which is less than the MAD of 3 - less than 1 MAD apart. The distributions overlap a lot.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sam says: \"The centers differ by 4, so the two groups are very different.\" The MAD of the distributions is 5. Find Sam's mistake: express the difference between centers correctly as a multiple of the MAD.",
    answer: "0.8 times the MAD", accept: ["0.8", "0.8 MADs", "the difference is 0.8 times the MAD", "four fifths of the MAD"],
    hints: [
      "A difference means nothing until it is compared with the spread.",
      "Divide the difference (4) by the MAD (5).",
      "4 / 5 = ? Compare that with 1 MAD.",
    ],
    wrongFeedback:
      "The difference is 4 / 5 = 0.8 times the MAD - less than 1 MAD. Compared with the spread, the centers are close, so the distributions overlap a lot. Sam compared the difference with nothing; a difference is only big or small relative to the MAD.",
  },
  {
    n: 9, type: "short",
    question: "Group A: 3, 5, 7, 9. Group B: 6, 8, 10, 12. How much higher is Group B's center (mean) than Group A's?",
    answer: "3", accept: ["3 higher", "by 3", "3 points"],
    hints: [
      "Find each group's mean first.",
      "Group A: (3 + 5 + 7 + 9) / 4 = 6. Group B: (6 + 8 + 10 + 12) / 4 = 9.",
      "Subtract the two means.",
    ],
    wrongFeedback: "Group A's mean is 24 / 4 = 6 and Group B's mean is 36 / 4 = 9. Group B's center is 9 - 6 = 3 higher.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Find the MAD of: 6, 8, 8, 10, which has mean 8. (b) A second group has mean 11 and the same MAD. Express the difference between centers as a multiple of the MAD.",
    answer: "(a) 1 (b) 3 times the MAD", accept: ["1; 3", "1; 3 times", "(a) 1. (b) 3 times the MAD."],
    hints: [
      "For (a): distances from 8 are 2, 0, 0, 2 - average them.",
      "For (b): the difference between centers is 11 - 8 = 3.",
      "Compare 3 with the MAD you found in (a).",
    ],
    wrongFeedback:
      "(a) The distances from the mean 8 are 2, 0, 0, 2, so MAD = 4 / 4 = 1. (b) The difference between centers is 11 - 8 = 3, which is 3 times the MAD of 1.",
  },
];
