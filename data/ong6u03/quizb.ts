// Quiz B - parallel retake form
// ON G6 D1.1 discrete vs continuous data; D1.2 collecting data and organizing it using intervals; ON G6 D1.3 choosing and justifying graphs including histograms and broken-line graphs; D1.5 range and measures of central tendency used to compare data sets. No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ONG6U03_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Discrete data is...",
    choices: ["Data you count, with separate whole values", "Data you measure on a scale", "Data that is always in intervals of 10"],
    answer: "Data you count, with separate whole values",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "Which of these is continuous data?",
    choices: ["Time to finish a puzzle", "Number of puzzle pieces", "Number of puzzles solved"],
    answer: "Time to finish a puzzle",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Ribbon lengths in centimetres: 45, 52, 48, 61, 55, 49, 58, 63, 51, 47. How many fall in the interval 50-59?",
    answer: "4",
    accept: ["4 ribbons", "four"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Ribbons are grouped as 40-49: 4, 50-59: 4, 60-69: 2. Which interval holds only 2 ribbons?",
    answer: "60-69",
    accept: ["60 to 69"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "To answer 'How much rain fell each day this week?', the best data to collect is...",
    choices: ["Measure the rain each day in millimetres", "Count the rainy days only", "Ask people if they like rain"],
    answer: "Measure the rain each day in millimetres",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Find the median of set S: 4, 7, 9, 10, 10.",
    answer: "9",
    accept: ["nine"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "A plant's height measured each day for two weeks is best shown on a...",
    choices: ["Broken-line graph", "Histogram", "Venn diagram"],
    answer: "Broken-line graph",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Data set M: 4, 7, 7, 9, 13. (a) Find the mean. (b) Find the range.",
    answer: "(a) 8 (b) 9",
    accept: ["8; 9"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "Two classes have the same median, but Class 2 has a larger range. The best conclusion is...",
    choices: ["Class 2's scores vary more than Class 1's", "The classes are identical", "Class 1's scores are all higher"],
    answer: "Class 2's scores vary more than Class 1's",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "(a) Test scores grouped in the intervals 50-59, 60-69 and 70-79 are best shown on a histogram or a broken-line graph? (b) Find the range of set N: 6, 6, 8, 12, 13.",
    answer: "(a) Histogram (b) 7",
    accept: ["Histogram; 7", "histogram, 7"],
    hints: ["", "", ""],
  },
];
