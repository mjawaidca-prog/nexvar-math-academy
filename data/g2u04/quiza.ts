// Quiz A - first attempt form
// Transcribed from curriculum/content/G2U04-comparing-ordering.md (outcome AB-G2-2N1)
// No hints in quizzes, by design - hint rungs are empty placeholders.
// Q4 note: the source marking note credits "about 60" and accepts 55-65 when the
// frame-count reasoning is shown; the band is encoded as accept variants below.

import type { PracticeItem } from "../u04";

export const G2U04_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Compare 52 and 25. Which number is greater?",
    answer: "52",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "Which sentence is true?",
    choices: ["77 is less than 77", "77 is equal to 77", "77 is greater than 77"],
    answer: "77 is equal to 77",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Write the missing sign: 38 ___ 83.",
    answer: "<",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A tray shows about 6 full ten frames of counters. About how many counters?",
    answer: "about 60",
    accept: [
      "60",
      "55", "56", "57", "58", "59", "61", "62", "63", "64", "65",
      "about 55", "about 56", "about 57", "about 58", "about 59",
      "about 61", "about 62", "about 63", "about 64", "about 65",
    ],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Class A has 119 stickers. Class B has 129 stickers. Which class has more stickers?",
    answer: "Class B", accept: ["B"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Which balance sits level?",
    choices: ["16 cubes and 19 cubes", "21 cubes and 21 cubes", "14 cubes and 11 cubes"],
    answer: "21 cubes and 21 cubes",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Order from least to greatest: 39, 93, 34.",
    answer: "34, 39, 93", accept: ["34,39,93"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Eva says: \"39 is greater than 41, because 9 is greater than 1.\" Is Eva right?",
    answer: "No, 39 is less than 41",
    accept: [
      "No. Eva compared the ones first. The tens decide: 3 tens is less than 4 tens, so 39 is less than 41.",
      "No",
    ],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Sam's ribbon is 88 cm long. Kim's ribbon is 84 cm long. Whose ribbon is longer?",
    answer: "Sam's ribbon", accept: ["Sam's", "Sam"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Order from least to greatest: 315, 351, 305.",
    answer: "305, 315, 351", accept: ["305,315,351"],
    hints: ["", "", ""],
  },
];
