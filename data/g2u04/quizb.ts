// Quiz B - retake form
// Transcribed from curriculum/content/G2U04-comparing-ordering.md (outcome AB-G2-2N1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G2U04_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Compare 61 and 16. Which number is greater?",
    answer: "61",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "Which sentence is true?",
    choices: ["44 is greater than 44", "44 is less than 45", "45 is less than 44"],
    answer: "44 is less than 45",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Write the missing sign: 95 ___ 59.",
    answer: ">",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A tray shows about 3 full ten frames of counters. About how many counters?",
    answer: "about 30", accept: ["30"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Team A scored 107 points. Team B scored 117 points. Which team scored more points?",
    answer: "Team B", accept: ["B"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Left pan: 18 cubes. Right pan: 13 cubes. Which pan is lower?",
    choices: ["The right pan", "The left pan", "Neither - the pans are level"],
    answer: "The left pan",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Order from greatest to least: 72, 27, 77.",
    answer: "77, 72, 27", accept: ["77,72,27"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Max says: \"25 is greater than 34, because 5 is greater than 4.\" Is Max right?",
    answer: "No, 25 is less than 34",
    accept: [
      "No. Max compared the ones first. The tens decide: 2 tens is less than 3 tens, so 25 is less than 34.",
      "25 is less than 34",
      "25 < 34",
    ],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A plant is 66 cm tall. Another plant is 69 cm tall. Which plant is taller?",
    answer: "The 69 cm plant", accept: ["The 69 cm one", "69 cm"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Order from least to greatest: 428, 482, 408.",
    answer: "408, 428, 482", accept: ["408,428,482"],
    hints: ["", "", ""],
  },
];
