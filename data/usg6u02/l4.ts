// Lesson USG6U02 L4 - US G6 6.SP.B.4 dot plots and histograms
import type { PracticeItem } from "../u04";
import type { USG6U02LessonData } from "./index";

export const USG6U02L4_GOAL =
  "I can display numerical data in dot plots and histograms, choose sensible bins for a histogram, and read frequencies from both displays.";

export const USG6U02L4_VOCAB = [
  { term: "Histogram", def: "a bar display for numerical data grouped into bins (intervals) of equal width; the bar height is the frequency in that bin." },
  { term: "Bin (interval)", def: "one range of values in a histogram, like 7-8. Bins are equal in width and never overlap." },
  { term: "Frequency", def: "how many data values fall in a bin or at a value." },
  { term: "Dot plot", def: "a display with one dot for each data value above a number line - every individual value stays visible." },
];

const QUIZ_SCORES_HIST = {
  kind: "graph" as const,
  xRange: [0, 3] as [number, number],
  yRange: [0, 8] as [number, number],
  yStep: 1,
  bars: [
    { label: "5-6", value: 3 },
    { label: "7-8", value: 7, tone: "a" as const },
    { label: "9-10", value: 5 },
  ],
  axisLabels: { x: "Quiz score", y: "Frequency (students)" },
  caption: "Histogram of 15 quiz scores: bin 5-6 has 3 students, bin 7-8 has 7 students, and bin 9-10 has 5 students. 3 + 7 + 5 = 15 students in all.",
};

const AGES_PLOT = {
  kind: "dotPlot" as const,
  min: 6, max: 11, step: 1,
  stacks: [
    { value: 7, count: 2 },
    { value: 8, count: 4 },
    { value: 9, count: 3 },
    { value: 10, count: 1 },
  ],
  axisLabel: "Age (years)",
  caption: "Ages of 10 campers: two are 7, four are 8, three are 9, and one is 10.",
};

const BOOKS_HIST = {
  kind: "graph" as const,
  xRange: [0, 3] as [number, number],
  yRange: [0, 7] as [number, number],
  yStep: 1,
  bars: [
    { label: "0-2", value: 4 },
    { label: "3-5", value: 6, tone: "a" as const },
    { label: "6-8", value: 2 },
  ],
  axisLabels: { x: "Books read", y: "Frequency (students)" },
  caption: "Histogram of books read: bin 0-2 has 4 students, bin 3-5 has 6 students, and bin 6-8 has 2 students.",
};

export const USG6U02L4_TEACHING: USG6U02LessonData["teaching"] = {
  workedExample:
    "Quiz scores (out of 10) for 15 students: 5, 6, 6, 7, 7, 7, 8, 8, 8, 8, 9, 9, 9, 10, 10. Build a histogram with bins of width 2: 5-6, 7-8, 9-10. Count into each bin: 5-6 holds 5, 6, 6 = 3 students. 7-8 holds 7, 7, 7, 8, 8, 8, 8 = 7 students. 9-10 holds 9, 9, 9, 10, 10 = 5 students. Check: 3 + 7 + 5 = 15, every score counted exactly once. The bars stand for bins, not single values - that is the difference from a dot plot, where each of the 15 scores would get its own dot and stay visible. Bins must be equal in width and must not overlap, or a value could be counted twice.",
  selfExplanation: {
    prompt: "A histogram differs from a dot plot because...",
    choices: [
      "It uses bars instead of dots only",
      "It groups values into bins, so individual values are no longer shown",
      "It is always drawn vertically, while dot plots are always drawn horizontally on a number line",
    ],
    answer: "It groups values into bins, so individual values are no longer shown",
  },
  paired:
    "From the worked histogram, how many students scored 7 or 8, and how do you know? -> The bin 7-8 has frequency 7, so 7 students scored 7 or 8. The histogram cannot say how many scored exactly 7 - the bin groups them.",
  faded:
    "\"Data: 2, 3, 3, 4, 5, 5. With bins 2-3 and 4-5, the frequencies are ___ and ___, and the total is ___.\" -> 3; 3; 6",
  visuals: {
    workedExample: QUIZ_SCORES_HIST,
  },
};

export const USG6U02L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Look at the campers dot plot. How many campers are 9 years old?",
    answer: "3", accept: ["3 campers"],
    hints: [
      "Find 9 on the axis and count the dots above it.",
      "The stack at 9 is three dots tall.",
      "Each dot is one camper.",
    ],
    wrongFeedback:
      "The stack above 9 has 3 dots, so 3 campers are 9 years old. The stack at 8 is taller (4 dots), but that answers a different age.",
    visual: AGES_PLOT,
  },
  {
    n: 2, type: "short",
    question: "Look at the campers dot plot. How many campers are there in all?",
    answer: "10", accept: ["10 campers"],
    hints: [
      "Add the stack counts: every dot is one camper.",
      "The counts are 2, 4, 3 and 1.",
      "Add: 2 + 4 + 3 + 1.",
    ],
    wrongFeedback:
      "Total dots: 2 + 4 + 3 + 1 = 10 campers. Counting only the stacks (4) or only the ages shown misses that each dot is a camper.",
    visual: AGES_PLOT,
  },
  {
    n: 3, type: "short",
    question: "Look at the quiz-score histogram from the lesson (bins 5-6: 3 students, 7-8: 7 students, 9-10: 5 students). How many students scored from 5 to 8?",
    answer: "10", accept: ["10 students"],
    hints: [
      "Scores from 5 to 8 fill two whole bins: 5-6 and 7-8.",
      "A histogram bar's height is the frequency for its whole bin: read both bars' heights.",
      "Add the two frequencies: 3 + 7.",
    ],
    wrongFeedback:
      "Scores from 5 to 8 span the 5-6 bin (3 students) and the 7-8 bin (7 students): 3 + 7 = 10 students. The 9-10 bin is outside the range asked for.",
    visual: QUIZ_SCORES_HIST,
  },
  {
    n: 4, type: "mc",
    question: "Which set of bins is valid for a histogram of data from 0 to 20?",
    choices: ["0-10, 5-15, 10-20", "0-4, 5-9, 10-14, 15-20", "0-5, 6-20", "0-20, 0-20"], answer: "0-4, 5-9, 10-14, 15-20",
    hints: [
      "Valid bins are equal in width and never overlap, so each value lands in exactly one bin.",
      "Check each choice for overlaps and for bins of different widths.",
      "Only one choice has equal, non-overlapping bins covering the whole range.",
    ],
    wrongFeedback:
      "Bins 0-4, 5-9, 10-14, 15-20 are equal in width and never overlap. Overlapping bins (like 0-10 and 5-15) would count some values twice, and unequal bins make bar heights impossible to compare fairly.",
  },
  {
    n: 5, type: "short",
    question: "Data: 12, 13, 13, 14, 15, 15, 15, 16. On a dot plot of this data, how many dots sit above 15?",
    answer: "3", accept: ["3 dots"],
    hints: [
      "Count how many times 15 appears in the data list.",
      "Scan the list: 15 appears in positions 5, 6 and 7.",
      "Each appearance is one dot.",
    ],
    wrongFeedback:
      "The value 15 appears 3 times in the list, so its stack has 3 dots. The value 13 appears only twice - check you are counting the right value.",
  },
  {
    n: 6, type: "short",
    question: "Look at the books histogram. How many students are represented in all?",
    answer: "12", accept: ["12 students"],
    hints: [
      "Add the frequencies of all three bars.",
      "The frequencies are 4, 6 and 2.",
      "Add: 4 + 6 + 2.",
    ],
    wrongFeedback:
      "The total is 4 + 6 + 2 = 12 students. A histogram's total is the sum of its bar heights - every student is counted in exactly one bin.",
    visual: BOOKS_HIST,
  },
  {
    n: 7, type: "mc",
    question: "Which display shows every individual data value?",
    choices: ["A histogram", "A dot plot", "Both show every value", "Neither shows any values"], answer: "A dot plot",
    hints: [
      "Think about what happens to a value of 7 in a histogram bin 7-8.",
      "In a histogram the value is merged into its bin; in a dot plot it gets its own dot.",
      "Pick the display where no grouping happens.",
    ],
    wrongFeedback:
      "A dot plot gives every value its own dot, so each individual value stays visible. A histogram groups values into bins - from the bar alone you cannot recover the exact values inside it.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Data: 2, 3, 3, 6, 7, 7, 7, 9. Kim builds a histogram with bins 2-3, 4-6 and 7-9, and says the 7-9 bin has frequency 3 because there are three 7s. Find Kim's mistake: what is the bin's real frequency?",
    answer: "4", accept: ["frequency 4"],
    hints: [
      "A bin counts every value that falls inside its whole range, not just one value in it.",
      "The bin 7-9 holds the 7s and also the 9.",
      "Count: three 7s plus one 9.",
    ],
    wrongFeedback:
      "The bin 7-9 holds 7, 7, 7 and 9 - four values, so its frequency is 4. Kim counted only the 7s and forgot that the bin covers its entire interval, including 9.",
  },
  {
    n: 9, type: "short",
    question: "A dot plot of practice minutes has stacks: 10 minutes: 1 dot, 15 minutes: 4 dots, 20 minutes: 2 dots, 25 minutes: 1 dot. What is the most common practice time?",
    answer: "15 minutes", accept: ["15", "15 min"],
    hints: [
      "The most common value is the one with the tallest stack.",
      "The tallest stack has 4 dots.",
      "Read the axis value under that stack.",
    ],
    wrongFeedback:
      "The stack at 15 minutes has 4 dots, more than any other stack, so 15 minutes is the most common practice time. The value 25 has only 1 dot - being largest does not make it most common.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Data: 4, 5, 5, 6, 6, 6, 7, 8. (a) On a dot plot, how many dots sit above 6? (b) In a histogram, what is the frequency of the bin 5-6?",
    answer: "(a) 3 (b) 5", accept: ["3; 5", "(a) 3. (b) 5"],
    hints: [
      "(a) Count the 6s in the data. (b) Count every value that is 5 or 6.",
      "(a) There are three 6s. (b) There are two 5s and three 6s.",
      "Add the counts for part (b).",
    ],
    wrongFeedback:
      "(a) The value 6 appears 3 times, so 3 dots. (b) Values from 5 to 6 are 5, 5, 6, 6, 6 - five values, so the frequency is 5. A bin counts its whole interval.",
  },
];
