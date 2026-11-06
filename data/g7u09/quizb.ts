// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G7U09-QUIZ-A-and-B.md (outcomes AB-G7-SP1/SP2/SP3)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G7U09_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find the mean of 9, 5, 11, 7, 8.",
    answer: "8",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Find the median of 14, 6, 10, 18, 8.",
    answer: "10",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "A bus company records how many riders use each of its routes in a week. Which measure would tell the company which route carries the most riders?",
    choices: ["Mean", "Median", "Mode", "Range"], answer: "Mode",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Find the range of 33, 19, 27, 41, 24.",
    answer: "22",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "The value 2 is added to the data set 40, 42, 44, 46, 48. Which measure is pulled down the most?",
    choices: ["Mode", "Median", "Mean", "None - they all change equally"], answer: "Mean",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Find the median of 20, 22, 24, 26, 28, 4.",
    answer: "23",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A category is 30% of a circle graph. What is its central angle?",
    answer: "108°", accept: ["108"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - central tendency",
    question: "For the data 4, 10, 4, 8, 6, 4, find the mean, the median and the mode.",
    answer: "Mean 6, median 5, mode 4", accept: ["6, 5, 4", "Mean = 6, median = 5, mode = 4"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "In a survey of 50 students, 15 chose hockey as their favourite sport. For a circle graph of this survey, find the percent and the central angle for hockey.",
    answer: "30%, angle 108°", accept: ["30%; 108°", "30%, 108"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - circle graph interpretation",
    question: "A circle graph shows the hobbies of 80 students: Games 35%, Books 25%, Art 40%. How many students chose Art?",
    answer: "32 students", accept: ["32"],
    hints: ["", "", ""],
  },
];
