// Lesson USG6U02 L3 - US G6 6.SP.A.3 and 6.SP.B.5 range, IQR and mean absolute deviation
import type { PracticeItem } from "../u04";
import type { USG6U02LessonData } from "./index";

export const USG6U02L3_GOAL =
  "I can measure the variation in a data set with the range, the interquartile range (using median-of-halves quartiles), and the mean absolute deviation.";

export const USG6U02L3_VOCAB = [
  { term: "Range", def: "the spread from smallest to largest: maximum minus minimum." },
  { term: "Quartiles", def: "values that split ordered data into quarters: Q1 is the median of the lower half and Q3 is the median of the upper half (median-of-halves)." },
  { term: "Interquartile range (IQR)", def: "Q3 minus Q1: the spread of the middle half of the data." },
  { term: "Mean absolute deviation (MAD)", def: "the mean distance of the values from their mean: average how far each value sits from the center." },
];

export const USG6U02L3_TEACHING: USG6U02LessonData["teaching"] = {
  workedExample:
    "Data set: 3, 5, 7, 9, 11, 13 (already in order, 6 values). RANGE: 13 - 3 = 10. MEDIAN: the middle pair is 7 and 9, so the median is 8. QUARTILES by median-of-halves: the lower half is 3, 5, 7, whose median is Q1 = 5; the upper half is 9, 11, 13, whose median is Q3 = 11. IQR: 11 - 5 = 6 - the middle half of the data spans 6. MAD: the mean is (3 + 5 + 7 + 9 + 11 + 13) / 6 = 48 / 6 = 8. Distances from 8: 5, 3, 1, 1, 3, 5, which sum to 18. MAD = 18 / 6 = 3. So a typical value sits about 3 away from the mean. Range uses only the extremes, IQR uses the middle half, and MAD uses every value - three different lenses on spread.",
  selfExplanation: {
    prompt: "The IQR is often preferred to the range because...",
    choices: [
      "It is always larger",
      "It ignores the extreme ends and measures the middle half",
      "It can be calculated without ordering the data, which makes it the fastest measure in every situation",
    ],
    answer: "It ignores the extreme ends and measures the middle half",
  },
  paired:
    "Find the IQR of 2, 4, 6, 8, 10, 12, 14. -> Median is 8. Lower half 2, 4, 6 has median Q1 = 4; upper half 10, 12, 14 has median Q3 = 12. IQR = 12 - 4 = 8.",
  faded:
    "\"For 5, 8, 11, 14, 17: the range is ___ - ___ = ___, and the median is ___.\" -> 17; 5; 12; 11",
};

export const USG6U02L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find the range of 4, 9, 15, 7, 12.",
    answer: "11", accept: ["11 points"],
    hints: [
      "Range is maximum minus minimum.",
      "The maximum is 15 and the minimum is 4.",
      "Compute 15 - 4.",
    ],
    wrongFeedback:
      "The range is 15 - 4 = 11. The range measures the full span of the data, not the distance between two values in the middle of the list.",
  },
  {
    n: 2, type: "short",
    question: "Find the interquartile range of 2, 5, 6, 9, 12, 15, 18.",
    answer: "10", accept: ["IQR 10"],
    hints: [
      "First find the median of all 7 values, then split into halves.",
      "The median is 9. The lower half is 2, 5, 6 and the upper half is 12, 15, 18.",
      "Q1 is the median of the lower half and Q3 the median of the upper half; subtract.",
    ],
    wrongFeedback:
      "The median is 9. Lower half 2, 5, 6 gives Q1 = 5; upper half 12, 15, 18 gives Q3 = 15. IQR = 15 - 5 = 10. The range (16) is a different measure - it uses the extremes, not the halves.",
  },
  {
    n: 3, type: "short",
    question: "Find the mean absolute deviation of 4, 6, 10, 12.",
    answer: "3", accept: ["MAD 3"],
    hints: [
      "Step 1: find the mean. Step 2: find each value's distance from the mean. Step 3: average the distances.",
      "The mean is 8. The distances are 4, 2, 2 and 4.",
      "Average the distances: (4 + 2 + 2 + 4) / 4.",
    ],
    wrongFeedback:
      "The mean is (4 + 6 + 10 + 12) / 4 = 8. Distances from 8: 4, 2, 2, 4 - sum 12, and 12 / 4 = 3. The MAD is 3: a typical value sits 3 away from the mean.",
  },
  {
    n: 4, type: "short",
    question: "Find the interquartile range of 1, 3, 4, 6, 8, 10, 11.",
    answer: "7", accept: ["IQR 7"],
    hints: [
      "Find the median first: with 7 values it is the 4th.",
      "The median is 6. Lower half: 1, 3, 4. Upper half: 8, 10, 11.",
      "Q1 = 3 and Q3 = 10 - subtract them.",
    ],
    wrongFeedback:
      "The median is 6. The lower half 1, 3, 4 has median Q1 = 3, and the upper half 8, 10, 11 has median Q3 = 10. IQR = 10 - 3 = 7.",
  },
  {
    n: 5, type: "mc",
    question: "The mean absolute deviation of a data set tells you...",
    choices: ["The largest value in the set", "On average, how far the values are from the mean", "How many values are in the set", "The middle value of the set"], answer: "On average, how far the values are from the mean",
    hints: [
      "Read the name in parts: mean (average), absolute (distance, never negative), deviation (distance from the mean).",
      "It is a measure of spread, not of center or size.",
      "Pick the choice about distance from the mean.",
    ],
    wrongFeedback:
      "MAD averages the distances of all values from their mean - a spread measure. The middle value is the median, and the largest value is the maximum; neither averages any distances.",
  },
  {
    n: 6, type: "short",
    question: "Find the mean absolute deviation of 8, 10, 12, 14.",
    answer: "2", accept: ["MAD 2"],
    hints: [
      "Find the mean first.",
      "The mean is 11. Distances from 11: 3, 1, 1, 3.",
      "Average the distances: (3 + 1 + 1 + 3) / 4.",
    ],
    wrongFeedback:
      "The mean is 44 / 4 = 11. Distances: 3, 1, 1, 3 - sum 8, and 8 / 4 = 2. The MAD is 2, smaller than in the previous spread-out sets, because these values huddle closer to their mean.",
  },
  {
    n: 7, type: "short",
    question: "Find the interquartile range of 5, 7, 9, 11, 13, 15, 17, 19.",
    answer: "8", accept: ["IQR 8"],
    hints: [
      "With 8 values, the median is the mean of the 4th and 5th values - split the data into a lower 4 and an upper 4.",
      "Lower half: 5, 7, 9, 11 - its median is the mean of 7 and 9. Upper half: 13, 15, 17, 19 - its median is the mean of 15 and 17.",
      "Q1 = 8 and Q3 = 16 - subtract.",
    ],
    wrongFeedback:
      "Lower half 5, 7, 9, 11 gives Q1 = (7 + 9) / 2 = 8. Upper half 13, 15, 17, 19 gives Q3 = (15 + 17) / 2 = 16. IQR = 16 - 8 = 8. With an even count, each quartile can itself fall between two values.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "For the data set 2, 4, 6, 8, 10, 12, Kim says: \"The interquartile range is 10, because that is the maximum minus the minimum.\" Find Kim's mistake: what is the correct interquartile range?",
    answer: "6", accept: ["IQR 6"],
    hints: [
      "Kim computed a real measure - but it is the range, not the IQR.",
      "Split at the median: the median is 7, the lower half is 2, 4, 6 and the upper half is 8, 10, 12.",
      "Find Q1 and Q3 as the medians of those halves, then subtract.",
    ],
    wrongFeedback:
      "Maximum minus minimum is the range (10), not the IQR. The median is 7; the lower half 2, 4, 6 gives Q1 = 4 and the upper half 8, 10, 12 gives Q3 = 10, so the IQR is 10 - 4 = 6.",
  },
  {
    n: 9, type: "short",
    question: "Find the mean absolute deviation of 5, 5, 10, 15, 15.",
    answer: "4", accept: ["MAD 4"],
    hints: [
      "Find the mean first: the total is 50 over 5 values.",
      "The mean is 10. Write each value's distance from 10.",
      "Distances: 5, 5, 0, 5, 5. Average them.",
    ],
    wrongFeedback:
      "The mean is 50 / 5 = 10. Distances from 10: 5, 5, 0, 5, 5 - sum 20, and 20 / 5 = 4. The value equal to the mean contributes a distance of 0, and it still counts in the divisor.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "For the data set 4, 6, 10, 14, 16: (a) find the range. (b) find the mean absolute deviation.",
    answer: "(a) 12 (b) 4", accept: ["12; 4", "(a) 12. (b) 4"],
    hints: [
      "(a) Maximum minus minimum. (b) Mean first, then average the distances from it.",
      "(a) 16 - 4. (b) The mean is 10; distances are 6, 4, 0, 4, 6.",
      "(b) Sum the distances and divide by 5.",
    ],
    wrongFeedback:
      "(a) Range = 16 - 4 = 12. (b) The mean is 50 / 5 = 10; distances 6, 4, 0, 4, 6 sum to 20, and 20 / 5 = 4, so the MAD is 4.",
  },
];
