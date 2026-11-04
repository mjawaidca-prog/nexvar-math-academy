// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G7U02-QUIZ-A-and-B.md (outcomes AB-G7-N2/N3)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G7U02_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "6.35 + 8.7 = ___",
    answer: "15.05",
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
      "Omar computes 5.6 + 3.48 = 4.04. He says: \"I lined up the last digits - the 6 and the 8 - and added.\" Find Omar's mistake and give the correct sum.",
    answer: "9.08", accept: ["Omar aligned the last digits instead of the decimal points, so he actually added 0.56 + 3.48. Aligning the points (and padding) gives 5.60 + 3.48 = 9.08.", "5.60 + 3.48 = 9.08"],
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
