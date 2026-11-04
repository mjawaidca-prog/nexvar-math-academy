// Lesson G7U09 L1 - transcribed from curriculum/content/G7U09-L1-mean-median-mode-range.md
import type { PracticeItem } from "../u04";

export const G7U09L1_GOAL =
  "I can find the mean, median, mode and range of a data set - and I always put the values in order before I look for the middle.";

export const G7U09L1_VOCAB = [
  { term: "Mean", def: "the value you get by sharing the total equally: add all the values, then divide by how many values there are." },
  { term: "Median", def: "the middle value when the data is written in order. If there are two middle values, the median is halfway between them." },
  { term: "Mode", def: "the value that appears most often. A data set can have one mode, or no mode." },
  { term: "Range", def: "the spread of the data: the greatest value minus the least value." },
];

export const G7U09L1_TEACHING = {
  workedExample:
    "Jayden's goals in 5 soccer games: 2, 4, 3, 5, 6. Step 1: The mean answers the question \"if the goals were shared equally among the games, how many per game?\" Add the total: 2 + 4 + 3 + 5 + 6 = 20. Step 2: Share the total equally among the 5 games: 20 / 5 = 4. Step 3: Mean = 4 goals per game. The mean does not have to be one of the values - it is the equal share. Model both ways, side by side: five stacks of counters (2, 4, 3, 5, 6) levelled into five stacks of 4, AND the same values plotted on a number line with an arrow at 4 marked \"balance point - the mean.\" Say it plainly: the mean uses EVERY value. Total first, then divide by the count.",
  selfExplanation: {
    prompt: "To find the mean, why do we divide by 5?",
    choices: [
      "Because there are 5 values, and the total is being shared equally among them",
      "Because 5 is the biggest number in the list",
    ],
    answer: "Because there are 5 values, and the total is being shared equally among them",
  },
  paired: "Pages read on 4 days: 12, 8, 10, 10 -> total 40, 40 / 4 = mean 10 pages",
  faded:
    "\"Scores 3, 5, 7, 9: total = 24, and there are 4 values, so the mean is 24 / ___ = ___\" -> 4, so the mean is 6",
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
  },
];
