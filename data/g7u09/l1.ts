// Lesson G7U09 L1 - transcribed from curriculum/content/G7U09-L1-mean-median-mode-range.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G7U09L1_GOAL =
  "I can find the mean, median, mode and range of a data set.";

export const G7U09L1_VOCAB = [
  { term: "Mean", def: "the value you get by sharing the total equally: add all the values, then divide by how many values there are." },
  { term: "Median", def: "the middle value when the data is written in order. If there are two middle values, the median is halfway between them." },
  { term: "Mode", def: "the value that appears most often. If two values tie for most often, the data set has two modes. If no value appears more often than the others, the data set has no mode." },
  { term: "Range", def: "the spread of the data: the greatest value minus the least value." },
];

export const G7U09L1_TEACHING = {
  workedExample:
    "Jayden's goals in 5 soccer games: 2, 4, 3, 5, 6. Step 1: The mean answers the question \"if the goals were shared equally among the games, how many per game?\" Add the total: 2 + 4 + 3 + 5 + 6 = 20. Step 2: Share the total equally among the 5 games: 20 / 5 = 4. Step 3: Mean = 4 goals per game. The mean does not have to be one of the values - it is the equal share. Say it plainly: the mean uses EVERY value. Total first, then divide by the count. Worked Example 2 - a second set, to see all four measures work: test scores: 4, 7, 4, 9, 6. Order them first: 4, 4, 6, 7, 9. Mean: total = 30, shared among 5 values: 6. Median: the middle value of the ordered list: 6. Mode: 4 appears twice - every other value appears once - so the mode is 4. Range: 9 - 4 = 5. Note the mode need not sit near the middle: it is a count of appearances, not a position.",
  selfExplanation: {
    prompt: "To find the mean, why do we divide by 5?",
    choices: [
      "Because there are 5 values, and the total is being shared equally among them",
      "Because 5 is the biggest number in the list",
      "Because the mean is the middle value of the list",
    ],
    answer: "Because there are 5 values, and the total is being shared equally among them",
  },
  paired: "Pages read on 4 days: 12, 8, 10, 10 -> total 40, 40 / 4 = mean 10 pages",
  faded:
    "\"Scores 3, 5, 7, 9: total = 24, and there are 4 values, so the mean is 24 / ___ = ___\" -> 4, so the mean is 6",
  visuals: {
    workedExample: {
      kind: "graph",
      xRange: [0, 5],
      yRange: [0, 7],
      axisLabels: { y: "goals" },
      bars: [
        { label: "Game 1", value: 2, tone: "a" },
        { label: "Game 2", value: 4, tone: "a" },
        { label: "Game 3", value: 3, tone: "a" },
        { label: "Game 4", value: 5, tone: "a" },
        { label: "Game 5", value: 6, tone: "a" },
      ],
      levelLine: { value: 4, label: "mean = 4 — levelled" },
      caption: "Level the five stacks to the dashed line and every game holds 4: the mean is the levelled height, 20 ÷ 5 = 4.",
    } satisfies VisualSpec,
  },
};

export const G7U09L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find the mean of 5, 7, 8, 4, 6.",
    answer: "6",
    hints: [
      "What two steps does the mean always need?",
      "On the number line, the total is shared equally - first build the total: 5 + 7 + 8 + 4 + 6.",
      "Total = 30, count = 5, 30 / 5 = 6.",
    ],
    wrongFeedback:
      "The mean shares the total equally: total = 5 + 7 + 8 + 4 + 6 = 30, and 30 / 5 = 6. Two steps - add everything, then divide by the count of values (5).",
  },
  {
    n: 2, type: "short",
    question: "Find the median of 9, 3, 7, 5, 11.",
    answer: "7",
    hints: [
      "What must you do to the list before looking for the middle?",
      "Ordered on the line: 3, 5, 7, 9, 11 - count in from both ends.",
      "The middle value is 7.",
    ],
    wrongFeedback:
      "Order the values before looking for the middle: 3, 5, 7, 9, 11. The middle value is 7. A 'median' read straight off the unordered list is just the middle as written - not the median.",
  },
  {
    n: 3, type: "mc",
    question: "The mode of 4, 6, 4, 9, 4, 7 is:",
    choices: ["6", "4", "9", "7"], answer: "4",
    hints: [
      "The mode is about counting appearances - tally each value.",
      "Tally: 4 appears 3 times; 6, 9 and 7 appear once each.",
      "The most frequent value is 4.",
    ],
    wrongFeedback:
      "The mode is a count of appearances: 4 appears 3 times, more than any other value, so the mode is 4.",
  },
  {
    n: 4, type: "short",
    question: "Find the range of 15, 8, 22, 10, 19.",
    answer: "14",
    hints: [
      "The range uses only two values - which two?",
      "Mark the least (8) and greatest (22) on the line and measure the distance.",
      "22 - 8 = 14.",
    ],
    wrongFeedback:
      "The range is the distance between the ends of the data: greatest minus least, nothing else.",
  },
  {
    n: 5, type: "short",
    question: "A basketball player scores 8, 12, 10, 14 and 6 points in 5 games. What is the mean number of points per game?",
    answer: "10", accept: ["10 points"],
    hints: [
      "\"Per game\" means an equal share - which measure is that?",
      "Build the total first: 8 + 12 + 10 + 14 + 6 = 50.",
      "50 points shared over 5 games: 50 / 5 = 10.",
    ],
    wrongFeedback:
      "'Per game' means the equal share - the mean: the total is 50 points over 5 games, so 50 / 5 = 10 points per game.",
    visual: {
      kind: "graph",
      xRange: [0, 5],
      yRange: [0, 16],
      bars: [
        { label: "Game 1", value: 8, tone: "a" },
        { label: "Game 2", value: 12, tone: "a" },
        { label: "Game 3", value: 10, tone: "a" },
        { label: "Game 4", value: 14, tone: "a" },
        { label: "Game 5", value: 6, tone: "a" },
      ],
      levelLine: { value: 10, label: "mean = 10" },
      caption: "Levelled, the five games sit at 10 points each.",
    } satisfies VisualSpec,
  },
  {
    n: 6, type: "mc",
    question: "Which data set has a median of 5?",
    choices: ["2, 4, 5, 8, 9", "1, 2, 4, 6, 7", "3, 5, 6, 7, 8", "4, 4, 4, 9, 9"], answer: "2, 4, 5, 8, 9",
    hints: [
      "Each list is already in order - find the middle value of each.",
      "Middles: A) 5, B) 4, C) 6, D) 4.",
      "Only A has middle value 5.",
    ],
    wrongFeedback:
      "Each list is already in order, so read the middle value of each: 5, 4, 6, 4. Only the first list (2, 4, 5, 8, 9) has median 5.",
  },
  {
    n: 7, type: "short",
    question: "Find the median of the quiz scores 6, 9, 7, 10.",
    answer: "8",
    hints: [
      "There are 4 values - will there be one middle value or two?",
      "Ordered: 6, 7, 9, 10. The two middle values are 7 and 9.",
      "The median is halfway between 7 and 9: (7 + 9) / 2 = 8.",
    ],
    wrongFeedback:
      "With an even number of values there are two middle values. The median is halfway between them - add them and divide by 2.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Priya says: \"The median of 8, 2, 10, 4, 6 is 10, because 10 is in the middle of the list.\" Find Priya's mistake and write the correct median.",
    answer: "6", accept: ["The median is 6", "Ordered: 2, 4, 6, 8, 10, so the median is 6"],
    hints: [
      "What step must come before looking for the middle?",
      "Rewrite the values in order on the line, then count in from both ends.",
      "Ordered list is 2, 4, 6, 8, 10; the middle value is 6.",
    ],
    wrongFeedback:
      "That is the middle of the list as written, not the median. Write the values in order first - the median is the middle of the ordered list.",
    visual: {
      kind: "numberLine",
      min: 0,
      max: 12,
      step: 2,
      points: [
        { value: 2, label: "2", tone: "ink" },
        { value: 4, label: "4", tone: "ink" },
        { value: 6, label: "median 6", tone: "result" },
        { value: 8, label: "8", tone: "ink" },
        { value: 10, label: "10", tone: "ink" },
      ],
      caption: "First put the values in order: 2, 4, 6, 8, 10. The middle of the ordered line is 6 — Priya read the middle of the list as printed.",
    } satisfies VisualSpec,
  },
  {
    n: 9, type: "short",
    question: "The high temperatures for five days were 4°C, 7°C, 5°C, 8°C and 6°C. What was the mean high temperature?",
    answer: "6°C", accept: ["6", "6C"],
    hints: [
      "A mean temperature is an equal share of the total across the days.",
      "Total = 4 + 7 + 5 + 8 + 6 = 30.",
      "30 / 5 days = 6°C.",
    ],
    wrongFeedback:
      "A mean temperature is the total shared equally across the days: total = 30, and 30 / 5 = 6°C.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - all four measures",
    question:
      "Seven students reported how many books they read last month: 3, 5, 5, 7, 2, 5, 8. Find the mean, median, mode and range.",
    answer: "Mean 5, median 5, mode 5, range 6", accept: ["5, 5, 5, 6", "Mean = 5, median = 5, mode = 5, range = 6"],
    hints: [
      "Which measure needs the total, and which three need the ordered list?",
      "Mean: total 35 shared among 7 students. Ordered list: 2, 3, 5, 5, 5, 7, 8 - middle, most frequent, and ends are all visible.",
      "Mean = 35 / 7 = 5; median = 5; mode = 5; range = 8 - 2 = 6.",
    ],
    wrongFeedback:
      "All four measures come off the same set: order it first (2, 3, 5, 5, 5, 7, 8). Mean: the total shared equally, 35 / 7 = 5. Median: the middle value, 5. Mode: the most frequent value, 5. Range: 8 - 2 = 6. Four different jobs - check each one separately.",
  },
];
