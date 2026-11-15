// Lesson USG7U01 L4 - CCSS 7.SP.B.4 (comparing two populations from random samples)
import type { PracticeItem } from "../u04";
import type { USG7U01LessonData } from "./index";

export const USG7U01L4_GOAL =
  "I can use the means and MADs from random samples to make informal comparative inferences about two populations - and say how strong the evidence is.";

export const USG7U01L4_VOCAB = [
  { term: "Comparative inference", def: "a conclusion comparing two populations, drawn from sample data - for example, 'School A's students typically read more than School B's.'" },
  { term: "Mean", def: "the average of a data set: the sum of the values divided by how many there are. It is the center used in this unit." },
  { term: "Mean absolute deviation (MAD)", def: "the mean of the distances from each value to the mean; it measures a distribution's variability." },
  { term: "Random sample", def: "a sample in which every member of the population has an equal chance of being chosen - the only kind of sample that can support a comparative inference." },
];

// Five-number summaries computed from the worked example's data sets under
// the median-of-halves convention (the renderer never computes quartiles):
// School A: 18, 22, 25, 28, 32 -> min 18, Q1 20, median 25, Q3 30, max 32.
// School B: 12, 16, 19, 22, 26 -> min 12, Q1 14, median 19, Q3 24, max 26.
const READING_BOXPLOT = {
  kind: "boxPlot" as const,
  label: "School A",
  min: 18,
  q1: 20,
  median: 25,
  q3: 30,
  max: 32,
  second: {
    label: "School B",
    min: 12,
    q1: 14,
    median: 19,
    q3: 24,
    max: 26,
  },
  axisLabel: "Reading minutes per day",
  caption: "Box plots of daily reading minutes from random samples at two schools. School A: 18, 22, 25, 28, 32. School B: 12, 16, 19, 22, 26.",
};

export const USG7U01L4_TEACHING: USG7U01LessonData["teaching"] = {
  workedExample:
    "Two schools each survey a random sample of 5 students about daily reading minutes. School A: 18, 22, 25, 28, 32. School B: 12, 16, 19, 22, 26. Step 1 (centers): School A's mean is 125/5 = 25 minutes. School B's mean is 95/5 = 19 minutes. Step 2 (variability): School A's distances from 25 are 7, 3, 0, 3, 7 - MAD = 20/5 = 4. School B's distances from 19 are also 7, 3, 0, 3, 7 - MAD = 4. Step 3 (compare): the difference between centers is 25 - 19 = 6, which is 6/4 = 1.5 times the MAD. Step 4 (the inference): School A's students typically read more than School B's. A difference of 1.5 MADs is noticeable, but the samples still overlap (School A runs 18-32, School B 12-26), so the honest claim is 'typically more', not 'every A student reads more than every B student.' Because both samples were random, this comparative inference about the two whole schools is reasonable.",
  selfExplanation: {
    prompt: "The sample means of two schools differ by 1.5 MADs. The best conclusion is:",
    choices: [
      "Every student at one school reads more than every student at the other",
      "One school's students probably read more typically, but the two populations still overlap",
      "No conclusion is possible unless every student at both schools is measured in a full census of thousands of students",
    ],
    answer: "One school's students probably read more typically, but the two populations still overlap",
  },
  paired:
    "Two orchards' apple counts per tree (samples of 4): Orchard X: 40, 44, 48, 52 (mean 46, MAD 4). Orchard Y: 34, 38, 42, 46 (mean 40, MAD 4). Compare the orchards. -> The difference between centers is 46 - 40 = 6, which is 1.5 times the MAD: Orchard X's trees typically bear more apples than Orchard Y's.",
  faded:
    "\"School A mean 25, School B mean 19, MAD 4 for both: the difference between centers is ___, which is ___ times the MAD.\" -> 6; 1.5",
  visuals: {
    workedExample: READING_BOXPLOT,
  },
};

export const USG7U01L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A random sample reports: 12, 15, 18, 19, 21. Find the sample mean.",
    answer: "17", accept: ["17 points", "mean is 17"],
    hints: [
      "Add the five values, then divide by 5.",
      "The sum is 12 + 15 + 18 + 19 + 21 = 85.",
      "Compute 85 / 5.",
    ],
    wrongFeedback: "The sum is 85, so the mean is 85 / 5 = 17.",
  },
  {
    n: 2, type: "short",
    question: "A random sample reports: 8, 12, 14, 18, with mean 13. Find the MAD.",
    answer: "3", accept: ["3 points", "MAD is 3"],
    hints: [
      "Find each value's distance from the mean 13.",
      "The distances are 5, 1, 1, 5.",
      "Average the distances: (5 + 1 + 1 + 5) / 4.",
    ],
    wrongFeedback: "Distances from 13 are 5, 1, 1, 5, summing to 12. MAD = 12 / 4 = 3.",
  },
  {
    n: 3, type: "mc",
    question: "Two sample means differ by 3 times the MAD. The fairest conclusion is:",
    choices: [
      "The populations are identical",
      "The populations likely have clearly different typical values",
      "The samples must be biased",
      "Nothing can be said",
    ],
    answer: "The populations likely have clearly different typical values",
    hints: [
      "Compare 3 MADs with the rule of thumb: about 2 or more MADs means clearly different.",
      "A difference of 3 MADs is large compared with the spread.",
      "Large compared with the spread means the distributions barely overlap.",
    ],
    wrongFeedback: "A difference of 3 times the MAD is large compared with the variability, so the distributions overlap very little: the populations likely have clearly different typical values.",
  },
  {
    n: 4, type: "short",
    question: "Look at the box plots from the worked example (School A sample: 18, 22, 25, 28, 32; School B sample: 12, 16, 19, 22, 26). Which school has the higher median reading time, and what is that median?",
    answer: "School A, 25 minutes", accept: ["school a, 25", "A, 25 minutes", "School A - 25", "school a (25 minutes)"],
    hints: [
      "The median is the line inside each box.",
      "School A's box has its line at 25; School B's at 19.",
      "The higher line belongs to...?",
    ],
    wrongFeedback: "School A's median is 25 minutes (the middle value of 18, 22, 25, 28, 32), higher than School B's median of 19 minutes.",
    visual: READING_BOXPLOT,
  },
  {
    n: 5, type: "short",
    question: "Samples from Population P give mean 58 and MAD 5. Samples from Population Q give mean 63. Express the difference between centers as a multiple of the MAD.",
    answer: "1 times the MAD", accept: ["1", "1 time the MAD", "1 MAD", "once the MAD"],
    hints: [
      "Difference between centers: 63 - 58.",
      "The difference is 5. Compare it with the MAD of 5.",
      "Compute 5 / 5.",
    ],
    wrongFeedback: "The difference between centers is 63 - 58 = 5, and 5 / 5 = 1, so the centers differ by 1 times the MAD.",
  },
  {
    n: 6, type: "mc",
    question: "To compare two towns' household incomes fairly, a researcher should use:",
    choices: [
      "The richest street in each town",
      "Random samples from each town",
      "Volunteers from each town",
      "One household from each town",
    ],
    answer: "Random samples from each town",
    hints: [
      "A comparative inference needs samples that represent each population.",
      "Only one method gives every household an equal chance in both towns.",
      "Equal chance of being chosen is the key property.",
    ],
    wrongFeedback: "Only random samples represent their populations, so only they can support a fair comparison of the two towns. Rich streets, volunteers, and single households are all one-sided or far too small.",
  },
  {
    n: 7, type: "short",
    question: "Sample A has center 40 and Sample B has center 43, with MAD 6 for both. Express the difference between centers as a multiple of the MAD.",
    answer: "0.5 times the MAD", accept: ["0.5", "half the MAD", "0.5 MADs", "one half times the MAD"],
    hints: [
      "Difference between centers: 43 - 40 = 3.",
      "Now divide the difference by the MAD.",
      "Compute 3 / 6.",
    ],
    wrongFeedback: "The difference is 43 - 40 = 3, and 3 / 6 = 0.5, so the centers differ by 0.5 times the MAD - a small difference compared with the spread.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A report says: \"The girls' sample mean is 52 and the boys' sample mean is 50, so girls are far better.\" The MAD for both samples is 10. Find the report's mistake: how big is the difference between centers compared with the MAD?",
    answer: "The difference is only 0.2 times the MAD, so the populations overlap a lot - 'far better' is not supported",
    accept: ["the difference is only 0.2 times the MAD", "0.2 times the MAD", "the difference is small compared with the MAD", "the populations overlap a lot"],
    hints: [
      "The difference between centers is 52 - 50 = 2. Compare 2 with the MAD of 10.",
      "Compute 2 / 10.",
      "Is 0.2 MADs a big difference or a small one?",
    ],
    wrongFeedback:
      "The difference between centers is 2, which is 2 / 10 = 0.2 times the MAD - tiny compared with the variability. The two distributions overlap a lot, so 'far better' is not supported by the data.",
  },
  {
    n: 9, type: "short",
    question: "Two bus routes have sample delay times: Route 1 has mean 6 minutes and MAD 2; Route 2 has mean 12 minutes and MAD 2. How many MADs apart are the centers?",
    answer: "3", accept: ["3 MADs", "3 times the MAD"],
    hints: [
      "Difference between centers: 12 - 6 = 6 minutes.",
      "Divide the difference by the MAD of 2.",
      "Compute 6 / 2.",
    ],
    wrongFeedback: "The centers differ by 12 - 6 = 6 minutes, and 6 / 2 = 3, so the centers are 3 MADs apart - a clear difference.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Sample X: 5, 9, 10, 11, 15. Find its mean. (b) Sample Y has mean 14, and both samples have MAD 2. Express the difference between centers as a multiple of the MAD.",
    answer: "(a) 10 (b) 2 times the MAD", accept: ["10; 2", "10; 2 times", "(a) 10. (b) 2 times the MAD."],
    hints: [
      "For (a): the sum is 5 + 9 + 10 + 11 + 15 = 50, over 5 values.",
      "For (b): the difference between centers is 14 minus your answer to (a).",
      "Divide that difference by the MAD of 2.",
    ],
    wrongFeedback:
      "(a) The mean is 50 / 5 = 10. (b) The difference between centers is 14 - 10 = 4, and 4 / 2 = 2, so the centers differ by 2 times the MAD.",
  },
];
