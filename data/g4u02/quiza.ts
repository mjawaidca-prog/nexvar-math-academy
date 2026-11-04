// Quiz A - first attempt form
// Transcribed from curriculum/content/G4U02-add-subtract.md (outcome AB-G4-4N2)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G4U02_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "3,476 + 2,859 = ___",
    answer: "6,335", accept: ["6335"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "8,105 - 3,672 = ___",
    answer: "4,433", accept: ["4433"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "4.6 + 2.85 = ___",
    choices: ["6.45", "7.45", "7.54", "3.31"], answer: "7.45",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "15.4 - 7.68 = ___",
    answer: "7.72",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A farmer picks 1,268 apples on Monday and 1,475 apples on Tuesday. How many apples did the farmer pick in all?",
    answer: "2,743 apples", accept: ["2,743", "2743"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Which is the best estimate for 5,923 + 2,186?",
    choices: ["7,000", "8,000", "8,100", "9,000"], answer: "8,100",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "26.35 + 19.7 = ___",
    answer: "46.05",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Nora adds 5.3 + 1.64 and gets 3.27. She says: \"I lined up the last digits - the 3 and the 4 - and added.\" Find Nora's mistake and give the correct sum.",
    answer: "6.94", accept: ["Nora aligned the last digits instead of the decimal points, so the 3 (tenths) was added as hundredths. Aligning the points and padding gives 5.30 + 1.64 = 6.94.", "The correct sum is 6.94"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A game costs $24.99. Jon pays with a $40.00 bill. How much change does he get?",
    answer: "$15.01", accept: ["15.01"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A school fair raised $1,482.75 on Saturday and $1,309.50 on Sunday. (a) What was the total amount raised? (b) The fair's goal was $3,000. How much more money is needed to reach the goal?",
    answer: "(a) $2,792.25 (b) $207.75", accept: ["$2,792.25; $207.75", "2792.25; 207.75"],
    hints: ["", "", ""],
  },
];
