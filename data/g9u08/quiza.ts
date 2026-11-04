// Quiz A - first attempt form
// Transcribed from curriculum/content/G9U08-spread.md (outcome AB-G9-9ST1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G9U08_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Build the five-number summary of 13, 17, 15, 21, 19, 23, 16.",
    answer: "13, 15, 17, 21, 23", accept: ["Min 13, Q1 15, median 17, Q3 21, max 23"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Find the IQR of 28, 34, 31, 39, 36, 33, 42, 37.",
    answer: "IQR = 6", accept: ["6"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "The interquartile range of a distribution is:",
    choices: ["maximum - minimum", "Q3 - Q1", "Q1 - median", "median - minimum"], answer: "Q3 - Q1",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "For the data 12, 15, 14, 17, 16, 18, 15, 34, determine whether 34 is an outlier. Show the limit you test it against.",
    answer: "Yes, 34 is an outlier; the upper limit is 22", accept: ["Ordered: 12, 14, 15, 15, 16, 17, 18, 34. Q1 = (14 + 15) / 2 = 14.5; Q3 = (17 + 18) / 2 = 17.5; IQR = 3; upper limit = 17.5 + 4.5 = 22; 34 > 22. The lower limit is 10, so there is no low outlier."],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Describe the complete box plot for the data 5, 8, 10, 12, 14, 16, 18, 20, 22 (already ordered): box edges, median line, whisker ends, and any separate points.",
    answer: "Box from 9 to 19; line at 14; whiskers end at 5 and 22; no separate points", accept: ["Median 14; lower half 5, 8, 10, 12 -> Q1 = (8 + 10) / 2 = 9; upper half 16, 18, 20, 22 -> Q3 = (18 + 20) / 2 = 19; IQR = 10; limits -6 and 34 -> no outliers."],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A box plot is described: \"Axis 0-60. The left whisker ends at 15. The box runs from 24 to 41, with the line inside at 33. The right whisker ends at 52. No separate points.\" State the five-number summary and the IQR.",
    answer: "15, 24, 33, 41, 52; IQR = 17", accept: ["Five-number summary: 15, 24, 33, 41, 52. IQR = 41 - 24 = 17."],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Two samples of standing long-jump distances (cm) have five-number summaries. Sample J: 88, 96, 102, 108, 115. Sample K: 80, 95, 101, 109, 122. Compare their spreads.",
    answer: "Sample K is more spread out: IQR 14 vs 12; range 42 vs 27", accept: ["Sample K is more spread out. IQRs: J = 108 - 96 = 12; K = 109 - 95 = 14. Ranges: J = 27; K = 42. K's middle half is wider and its extremes stretch much further; the medians (102 and 101) are nearly equal, so this is a pure spread difference."],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "For a data set with Q1 = 30 and Q3 = 46, Rohan writes: \"IQR = 16, so the lower outlier limit is 30 - 16 = 14 and the upper outlier limit is 46 + 16 = 62.\" Find his error and give the correct limits.",
    answer: "He used 1 x IQR instead of 1.5 x IQR; correct limits are 6 and 70", accept: ["Rohan stretched the limits by 1 x IQR instead of 1.5 x IQR. 1.5 x 16 = 24, so the correct limits are 30 - 24 = 6 and 46 + 24 = 70. (His IQR is correct; only the multiplier is wrong.)"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "For the data 7, 11, 9, 14, 12, 16, 10, 13, 15, 29: (a) build the five-number summary; (b) identify any outliers, showing the limits.",
    answer: "(a) 7, 10, 12.5, 15, 29. (b) 29 is an outlier; no low outlier", accept: ["Ordered: 7, 9, 10, 11, 12, 13, 14, 15, 16, 29. Median = (12 + 13) / 2 = 12.5. Lower half 7, 9, 10, 11, 12 -> Q1 = 10. Upper half 13, 14, 15, 16, 29 -> Q3 = 15. IQR = 5. Upper limit = 15 + 7.5 = 22.5; 29 > 22.5. Lower limit = 10 - 7.5 = 2.5."],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A weather station records daily rainfall (mm) over 10 days: 0, 2, 1, 3, 2, 0, 1, 2, 4, 26. The 26 mm day was a thunderstorm. (a) Show that 26 is an outlier. (b) The station's report must describe a \"typical\" day's rainfall. Argue whether the 26 should be included in the data set, and name the measure of spread you would report so the description stays honest.",
    answer: "(a) 26 is an outlier (upper limit 6). (b) Include it - it is genuine weather, not an error - and report the IQR (2 mm), which resists the outlier", accept: ["(a) Ordered: 0, 0, 1, 1, 2, 2, 2, 3, 4, 26. Median 2. Lower half 0, 0, 1, 1, 2 -> Q1 = 1. Upper half 2, 2, 3, 4, 26 -> Q3 = 3. IQR = 2. Upper limit = 3 + 3 = 6; 26 > 6, so 26 is an outlier. (b) Include it: the thunderstorm was real weather, not a measurement error - deleting it would falsify the record. But report the IQR (2 mm) as the spread, because the range (26 mm) would describe the single storm day, not a typical day; the IQR is resistant to the outlier."],
    hints: ["", "", ""],
  },
];
