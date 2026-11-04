// Quiz B - retake form, parallel to Quiz A
// Transcribed from curriculum/content/G9U08-spread.md (outcome AB-G9-9ST1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G9U08_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Build the five-number summary of 22, 26, 24, 30, 28, 34, 25.",
    answer: "22, 24, 26, 30, 34", accept: ["Min 22, Q1 24, median 26, Q3 30, max 34"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Find the IQR of 41, 47, 44, 52, 49, 46, 55, 50.",
    answer: "IQR = 6", accept: ["6"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "A five-number summary consists of:",
    choices: ["minimum, Q1, mean, Q3, maximum", "minimum, Q1, median, Q3, maximum", "minimum, median, mode, range, maximum", "Q1, median, Q3, range, IQR"], answer: "minimum, Q1, median, Q3, maximum",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "For the data 20, 24, 22, 26, 25, 28, 23, 52, determine whether 52 is an outlier. Show the limit you test it against.",
    answer: "Yes, 52 is an outlier; the upper limit is 33.75", accept: ["Ordered: 20, 22, 23, 24, 25, 26, 28, 52. Q1 = (22 + 23) / 2 = 22.5; Q3 = (26 + 28) / 2 = 27; IQR = 4.5; upper limit = 27 + 6.75 = 33.75; 52 > 33.75. The lower limit is 15.75, so there is no low outlier."],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Describe the complete box plot for the data 10, 13, 15, 18, 20, 23, 25, 28, 30 (already ordered): box edges, median line, whisker ends, and any separate points.",
    answer: "Box from 14 to 26.5; line at 20; whiskers end at 10 and 30; no separate points", accept: ["Median 20; lower half 10, 13, 15, 18 -> Q1 = (13 + 15) / 2 = 14; upper half 23, 25, 28, 30 -> Q3 = (25 + 28) / 2 = 26.5; IQR = 12.5; limits -4.75 and 45.25 -> no outliers."],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A box plot is described: \"Axis 0-40. The left whisker ends at 6. The box runs from 13 to 22, with the line inside at 17. The right whisker ends at 31. A single point is plotted at 38.\" State Q1, the median, Q3 and the IQR, and explain what the point at 38 is and why the right whisker stops at 31.",
    answer: "Q1 = 13, median = 17, Q3 = 22, IQR = 9. The point at 38 is an outlier (upper limit 35.5), so the whisker stops at 31, the largest non-outlier value", accept: ["Q1 = 13, median = 17, Q3 = 22, IQR = 9. The point at 38 is an outlier plotted separately: the upper limit is 22 + 1.5 x 9 = 35.5, and 38 > 35.5, so the whisker stops at 31, the largest value that is not an outlier."],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Two samples of test scores have five-number summaries. Sample M: 55, 63, 71, 78, 88. Sample N: 48, 66, 72, 77, 95. Compare their spreads.",
    answer: "Mixed: N's middle is tighter (IQR 11 vs 15) but N's overall spread is wider (range 47 vs 33)", accept: ["Sample N's middle 50% is tighter (IQR = 77 - 66 = 11, against M's 78 - 63 = 15), but Sample N's overall spread is wider (range = 95 - 48 = 47, against M's 88 - 55 = 33). The medians (71 and 72) are nearly equal. N is steadier in the middle but has wilder extremes."],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Tom finds the quartiles of 8, 12, 16, 20, 24, 28, 32 (already ordered). Including the median in both halves, he gets Q1 = 14 and Q3 = 26. Find his error and give the correct Q1 and Q3.",
    answer: "He included the median in both halves; correct Q1 = 12, Q3 = 28", accept: ["Tom counted the median 20 in both halves (8, 12, 16, 20 -> median 14; 20, 24, 28, 32 -> median 26). With an odd count, the median belongs to neither half: lower half 8, 12, 16 -> Q1 = 12; upper half 24, 28, 32 -> Q3 = 28."],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "For the data 16, 21, 18, 24, 20, 26, 19, 23, 22, 44: (a) build the five-number summary; (b) identify any outliers, showing the limits.",
    answer: "(a) 16, 19, 21.5, 24, 44. (b) 44 is an outlier; no low outlier", accept: ["Ordered: 16, 18, 19, 20, 21, 22, 23, 24, 26, 44. Median = (21 + 22) / 2 = 21.5. Lower half 16, 18, 19, 20, 21 -> Q1 = 19. Upper half 22, 23, 24, 26, 44 -> Q3 = 24. IQR = 5. Upper limit = 24 + 7.5 = 31.5; 44 > 31.5. Lower limit = 19 - 7.5 = 11.5."],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A farm records the masses of 10 eggs (in grams): 52, 55, 54, 57, 53, 56, 55, 54, 58, 31. The 31 g egg was cracked and had partly dried out before it was weighed. (a) Show that 31 is an outlier. (b) Should the 31 g value be included in the farm's records? Justify your answer, and name the measure of spread that is least affected either way.",
    answer: "(a) 31 is an outlier (lower limit 48.5). (b) Exclude it - it is a measurement error; the IQR is least affected", accept: ["(a) Ordered: 31, 52, 53, 54, 54, 55, 55, 56, 57, 58. Median = (54 + 55) / 2 = 54.5. Lower half 31, 52, 53, 54, 54 -> Q1 = 53. Upper half 55, 55, 56, 57, 58 -> Q3 = 56. IQR = 3. Lower limit = 53 - 4.5 = 48.5; 31 < 48.5, so 31 is an outlier. (b) Exclude it: the recorded mass is a measurement error - the egg had lost moisture, so 31 g is not the mass of the egg as laid. The IQR (3 g) is the least affected measure: it stays 3 whether or not the value is included, while the range would jump from 6 g to 27 g."],
    hints: ["", "", ""],
  },
];
