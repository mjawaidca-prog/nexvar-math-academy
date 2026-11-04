// Quiz B - retake form
// Transcribed from curriculum/content/G5U02-add-subtract.md (outcome AB-G5-5N2)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G5U02_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "458,297 + 386,514 = ___",
    answer: "844,811", accept: ["844811"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "900,000 - 375,648 = ___",
    answer: "524,352", accept: ["524352"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "4.6 + 3.275 = ___",
    choices: ["7.875", "7.335", "8.875", "7.535"], answer: "7.875",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "25.3 - 11.485 = ___",
    answer: "13.815",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Two suitcases have masses of 23.75 kg and 18.6 kg. What is their total mass?",
    answer: "42.35 kg", accept: ["42.35"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A student answers 128.6 + 59.75 = 178.35. Use estimation to decide whether this answer is reasonable. Show your estimate.",
    answer: "Not reasonable", accept: ["Not reasonable. Estimate: 129 + 60 = 189 (or to tenths: 128.6 + 59.8 is about 188.4). The claimed 178.35 is about 10 too small. (Exact sum: 188.35 - a tens-place slip.)"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Find the missing number: 275,000 + ___ = 812,460.",
    answer: "537,460", accept: ["537460"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Jon adds 8.45 + 6.7 and gets 9.12. He explains: \"I lined up the last digits - the 5 under the 7 - and added.\" Find Jon's mistake and give the correct sum.",
    answer: "15.15", accept: ["Jon aligned the last digits instead of the decimal points, so he actually added 8.45 + 0.67 = 9.12. Aligning the points and annexing (8.45 + 6.70) gives the correct sum, 15.15. His estimate should have caught it: 8.45 + 6.7 must be more than 8.45 + 6 = 14.45, and 9.12 is far less."],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A tank held 640.75 L of water. A farm used 215.5 L on Monday and 188.275 L on Tuesday. How much water is left in the tank?",
    answer: "236.975 L", accept: ["236.975"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A fundraiser's goal is $750,000. It raised $389,475.50 in the spring and $276,840.25 in the fall. How much more must it raise to reach the goal?",
    answer: "$83,684.25", accept: ["83,684.25", "83684.25", "$83684.25"],
    hints: ["", "", ""],
  },
];
