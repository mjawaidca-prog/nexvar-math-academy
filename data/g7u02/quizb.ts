// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G7U02-QUIZ-A-and-B.md (outcomes AB-G7-N2/N3)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G7U02_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question:
      "Tara computes 6.4 + 1.27 = 1.91. She says: \"I lined up the last digits - the 4 and the 7 - and added.\" Find Tara's mistake and give the correct sum.",
    answer: "7.67", accept: ["Tara aligned the last digits instead of the decimal points, so she actually added 0.64 + 1.27. Aligning the points (and padding) gives 6.40 + 1.27 = 7.67.", "6.40 + 1.27 = 7.67"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "16.5 - 9.25 = ___",
    answer: "7.25",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "2.4 x 6 =",
    choices: ["1.44", "14.4", "144", "8.4"], answer: "14.4",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "21.6 / 3 = ___",
    answer: "7.2",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A cyclist rides 4.6 km on Monday, 3.75 km on Wednesday and 2.9 km on Friday. How far does she ride in total?",
    answer: "11.25 km", accept: ["11.25"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Find 30% of 240.",
    answer: "72",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "28 is 40% of what number?",
    answer: "70",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Omar computes 6.9 / 3 = 23. He says: \"6 / 3 = 2 and 9 / 3 = 3, so the answer is 23.\" Find Omar's mistake and give the correct quotient.",
    answer: "2.3", accept: ["Omar's digits are right but the places are wrong: the 2 is 2 ONES and the 3 is 3 TENTHS, so the quotient is 2.3, not 23.", "6.9 / 3 = 2.3"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate - percent of a number",
    question: "Find 85% of 60.",
    answer: "51",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short",
    question: "Six identical bags have a total mass of 45.6 kg. What is the mass of one bag?",
    answer: "7.6 kg", accept: ["7.6"],
    hints: ["", "", ""],
  },
];
