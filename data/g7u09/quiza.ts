// Quiz A - first attempt form
// Transcribed from curriculum/content/G7U09-QUIZ-A-and-B.md (outcomes AB-G7-SP1/SP2/SP3)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G7U09_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find the mean of 4, 8, 6, 10, 7.",
    answer: "7",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Find the median of 12, 5, 9, 15, 7.",
    answer: "9",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "A cafeteria asks 200 students their favourite lunch special. Which measure would tell the cafeteria which special to make the most of?",
    choices: ["Mean", "Median", "Mode", "Range"], answer: "Mode",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Find the range of 21, 14, 30, 18, 25.",
    answer: "16",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "The value 50 is added to the data set 5, 6, 7, 6, 8. Which measure changes the most?",
    choices: ["Mode", "Median", "Mean", "None - they all change equally"], answer: "Mean",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Find the median of 10, 12, 14, 16, 18, 100.",
    answer: "15",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A category is 20% of a circle graph. What is its central angle?",
    answer: "72°", accept: ["72"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - central tendency",
    question: "For the data 6, 9, 6, 12, 7, 8, find the mean, the median and the mode.",
    answer: "Mean 8, median 7.5, mode 6", accept: ["8, 7.5, 6", "Mean 8, median 15/2, mode 6", "8, 15/2, 6"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "In a survey of 40 students, 16 chose soccer as their favourite sport. For a circle graph of this survey, find the percent and the central angle for soccer.",
    answer: "40%, angle 144°", accept: ["40%; 144°", "40%, 144"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - circle graph interpretation",
    question: "A circle graph shows how 60 students spend recess: Reading 25%, Sports 45%, Music 30%. How many students chose Sports?",
    answer: "27 students", accept: ["27"],
    hints: ["", "", ""],
  },
];
