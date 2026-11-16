// Quiz A - first attempt form
// ON G6 D1.1 discrete vs continuous data; D1.2 collecting data and organizing it using intervals; ON G6 D1.3 choosing and justifying graphs including histograms and broken-line graphs; D1.5 range and measures of central tendency used to compare data sets. No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ONG6U03_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Continuous data is...",
    choices: ["Data you measure - it can take any value in a range", "Data you count in whole numbers", "Data with exactly 10 values"],
    answer: "Data you measure - it can take any value in a range",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "Which of these is discrete data?",
    choices: ["Height of a sunflower", "Number of chairs in a room", "Temperature at noon"],
    answer: "Number of chairs in a room",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Heights in centimetres: 121, 124, 128, 131, 133, 126, 129, 135, 122, 130. How many fall in the interval 120-129?",
    answer: "6",
    accept: ["6 students", "six"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Heights are grouped as 120-129: 6 students, 130-139: 4 students. Which interval holds 4 heights?",
    answer: "130-139",
    accept: ["130 to 139"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "To answer 'How much do seedlings grow in a week?', the best data to collect is...",
    choices: ["Measure each seedling's growth", "Count the seedlings", "Ask about favourite plants"],
    answer: "Measure each seedling's growth",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Find the median of set Q: 2, 5, 7, 8, 8.",
    answer: "7",
    accept: ["seven"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Heights of students grouped in intervals of 10 cm are best shown on a...",
    choices: ["Histogram", "Broken-line graph", "Venn diagram"],
    answer: "Histogram",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Data set Z: 6, 8, 10, 10, 11. (a) Find the mean. (b) Find the range.",
    answer: "(a) 9 (b) 5",
    accept: ["9; 5"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "Two sets have the same mean, but Set 2 has a much larger range. The best conclusion is...",
    choices: ["Set 2's values vary more than Set 1's", "The two sets are identical", "Set 1 has no values"],
    answer: "Set 2's values vary more than Set 1's",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "(a) A puppy's mass measured each week for 8 weeks is best shown on a histogram or a broken-line graph? (b) Find the range of set W: 3, 5, 5, 9, 13.",
    answer: "(a) Broken-line graph (b) 10",
    accept: ["Broken-line graph; 10", "broken-line, 10"],
    hints: ["", "", ""],
  },
];
