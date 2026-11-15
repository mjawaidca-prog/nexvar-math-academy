// Lesson USG6U02 L5 - US G6 6.SP.B.4 box plots and 6.SP.B.5 summarizing and choosing measures
import type { PracticeItem } from "../u04";
import type { USG6U02LessonData } from "./index";

export const USG6U02L5_GOAL =
  "I can build and read a box plot from a five-number summary, and choose the mean or median and the range or IQR that best fit a distribution's shape and context.";

export const USG6U02L5_VOCAB = [
  { term: "Five-number summary", def: "minimum, Q1, median, Q3 and maximum - the five values a box plot displays." },
  { term: "Box plot", def: "a display of the five-number summary: a box from Q1 to Q3 with a line at the median and whiskers to the minimum and maximum." },
  { term: "Outlier (striking deviation)", def: "a value far from the rest of the data; it pulls the mean toward it but barely moves the median." },
];

const SCORES_BOX = {
  kind: "boxPlot" as const,
  min: 60, q1: 70, median: 80, q3: 90, max: 100,
  axisMin: 50, axisMax: 110, step: 10,
  axisLabel: "Test score",
  caption: "Box plot of test scores: minimum 60, Q1 70, median 80, Q3 90, maximum 100. The box spans the middle half of the scores, from 70 to 90.",
};

export const USG6U02L5_TEACHING: USG6U02LessonData["teaching"] = {
  workedExample:
    "Test scores: 60, 70, 75, 80, 85, 90, 100 (7 values, in order). FIVE-NUMBER SUMMARY: minimum 60; median is the 4th value, 80; lower half 60, 70, 75 has median Q1 = 70; upper half 85, 90, 100 has median Q3 = 90; maximum 100. So the summary is 60, 70, 80, 90, 100, with IQR = 90 - 70 = 20 and range = 100 - 60 = 40. The box plot draws exactly these five numbers. CHOOSING MEASURES: now change the top score - plant heights 10, 11, 12, 12, 13, 30 cm have median 12 but mean 88 / 6, about 14.7. The one tall plant (30) drags the mean up but leaves the median at the middle plant. Rule: for a symmetric distribution, mean and IQR-or-range all describe it well; for a skewed distribution or one with a striking deviation, report the median and IQR, which resist the extreme value.",
  selfExplanation: {
    prompt: "For data with one extreme value, the median is the better center because...",
    choices: [
      "It is always larger",
      "It depends on position, not on how extreme the value is",
      "It uses every value in the data set, including the extreme one, several times over in its calculation",
    ],
    answer: "It depends on position, not on how extreme the value is",
  },
  paired:
    "Read the lesson box plot: what are the median and the IQR of the test scores? -> The line inside the box is at 80, so the median is 80. The box runs from Q1 = 70 to Q3 = 90, so the IQR is 90 - 70 = 20.",
  faded:
    "\"For 10, 20, 30, 40, 50, 60, 70: the five-number summary is min ___, Q1 ___, median ___, Q3 ___, max ___.\" -> 10; 20; 40; 60; 70",
  visuals: {
    workedExample: SCORES_BOX,
    paired: SCORES_BOX,
  },
};

export const USG6U02L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Look at the test-score box plot. What is the median score?",
    answer: "80", accept: ["80 points"],
    hints: [
      "On a box plot, the median is the line drawn inside the box.",
      "Find where that inside line sits on the axis.",
      "The line is at the value halfway between 70 and 90 on this plot - read it exactly.",
    ],
    wrongFeedback:
      "The line inside the box sits at 80, so the median score is 80. The box edges are Q1 (70) and Q3 (90) - neither of those is the median.",
    visual: SCORES_BOX,
  },
  {
    n: 2, type: "short",
    question: "Look at the test-score box plot. What is Q1, the left edge of the box?",
    answer: "70", accept: ["70 points"],
    hints: [
      "Q1 is where the box starts on the left.",
      "The whisker ends at the minimum; the box itself starts one step in.",
      "Read the left edge of the box on the axis.",
    ],
    wrongFeedback:
      "The box starts at 70, so Q1 is 70. The whisker's left end, 60, is the minimum - a different number in the five-number summary.",
    visual: SCORES_BOX,
  },
  {
    n: 3, type: "short",
    question: "Look at the test-score box plot. What is the interquartile range?",
    answer: "20", accept: ["IQR 20"],
    hints: [
      "IQR is Q3 minus Q1 - the width of the box.",
      "The box runs from 70 to 90.",
      "Compute 90 - 70.",
    ],
    wrongFeedback:
      "The IQR is the width of the box: 90 - 70 = 20. The full whisker-to-whisker span, 40, is the range - a wider measure that includes the extremes.",
    visual: SCORES_BOX,
  },
  {
    n: 4, type: "short",
    question: "Find the range of 12, 15, 18, 22, 25, 29, 33.",
    answer: "21", accept: ["range 21"],
    hints: [
      "Range is maximum minus minimum.",
      "The data are in order: smallest 12, largest 33.",
      "Compute 33 - 12.",
    ],
    wrongFeedback:
      "The range is 33 - 12 = 21. It uses only the two extreme values; the five values in between do not change it.",
  },
  {
    n: 5, type: "short",
    question: "Find Q3 for the data set 5, 9, 11, 14, 16, 19, 22, 24.",
    answer: "20.5", accept: ["20 1/2", "41/2"],
    hints: [
      "Split the 8 ordered values into a lower 4 and an upper 4.",
      "The upper half is 16, 19, 22, 24. Q3 is its median.",
      "Take the mean of the two middle values of the upper half: 19 and 22.",
    ],
    wrongFeedback:
      "The upper half is 16, 19, 22, 24, and its median is (19 + 22) / 2 = 41 / 2 = 20.5. A quartile can fall between two values when a half has an even count.",
  },
  {
    n: 6, type: "mc",
    question: "A class's allowance data are mostly $5 to $15, but one student reports $200. Which measure of center best describes a typical allowance?",
    choices: ["The mean", "The median", "The maximum", "The range"], answer: "The median",
    hints: [
      "One extreme value pulls one of these centers strongly toward it.",
      "The median depends on position, so the $200 barely moves it.",
      "Pick the center that resists the extreme value.",
    ],
    wrongFeedback:
      "The $200 value would drag the mean far above what most students get. The median - the middle value when ordered - stays inside the $5-to-$15 cluster, so it describes a typical allowance best. Maximum and range are not centers at all.",
  },
  {
    n: 7, type: "mc",
    question: "For a data set with a striking deviation at one end, which measure of spread is usually the better summary?",
    choices: ["The range", "The interquartile range", "The maximum", "The mean"], answer: "The interquartile range",
    hints: [
      "One spread measure is built entirely from the two extreme values.",
      "The IQR measures the middle half and ignores the ends.",
      "Pick the spread that the extreme value cannot inflate.",
    ],
    wrongFeedback:
      "The range is maximum minus minimum, so one extreme value inflates it directly. The IQR covers only the middle half of the data, so it stays a fair summary when a striking deviation is present.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "On the lesson box plot of test scores (whiskers run from 60 to 100), Kim says: \"The interquartile range is 40.\" Find Kim's mistake: what is the correct interquartile range?",
    answer: "20", accept: ["IQR 20"],
    hints: [
      "Kim measured whisker to whisker. Which measure is that?",
      "The IQR is the width of the box only: Q3 minus Q1.",
      "On this plot Q1 is 70 and Q3 is 90 - subtract.",
    ],
    wrongFeedback:
      "Kim computed the range, 100 - 60 = 40. The IQR is only the box's width: Q3 - Q1 = 90 - 70 = 20. The box, not the whiskers, defines the interquartile range.",
  },
  {
    n: 9, type: "short",
    question: "Plant heights in centimeters: 8, 9, 10, 10, 11, 12, 30. Which value is a striking deviation from the pattern?",
    answer: "30", accept: ["30 cm"],
    hints: [
      "Six of the seven heights huddle in a narrow band.",
      "The huddle runs from 8 to 12.",
      "One height is far above that band - which one?",
    ],
    wrongFeedback:
      "The height 30 cm sits far above the 8-to-12 cluster of the other six plants, so it is the striking deviation. A summary of this data set should name it - and prefer the median and IQR because of it.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "For the data set 14, 16, 18, 20, 22, 24, 26: (a) find the median. (b) find the interquartile range.",
    answer: "(a) 20 (b) 8", accept: ["20; 8", "(a) 20. (b) 8"],
    hints: [
      "(a) With 7 ordered values, the median is the 4th. (b) Split into lower and upper halves around the median.",
      "Lower half: 14, 16, 18. Upper half: 22, 24, 26.",
      "(b) Q1 is the median of the lower half and Q3 of the upper half - subtract them.",
    ],
    wrongFeedback:
      "(a) The middle (4th) value is 20, the median. (b) Lower half 14, 16, 18 gives Q1 = 16; upper half 22, 24, 26 gives Q3 = 24; IQR = 24 - 16 = 8.",
  },
];
