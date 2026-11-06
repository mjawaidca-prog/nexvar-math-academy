// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G4U02-add-subtract.md (outcome AB-G4-4N2)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G4U02_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "4,587 + 2,946 = ___",
    answer: "7,533", accept: ["7533"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "9,320 - 4,758 = ___",
    answer: "4,562", accept: ["4562"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "7.5 + 1.86 = ___",
    choices: ["8.36", "9.36", "9.63", "2.61"], answer: "9.36",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "12.6 - 5.84 = ___",
    answer: "6.76",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A water tank held 2,350 L. A truck adds 1,875 L more. How much water is in the tank now?",
    answer: "4,225 L", accept: ["4,225", "4225"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Which is the best estimate for 7,482 - 2,957?",
    choices: ["4,000", "4,500", "5,000", "10,000"], answer: "4,500",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "38.47 + 25.6 = ___",
    answer: "64.07",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Tara adds 6.4 + 2.75 and gets 3.39. She says: \"I lined up the last digits - the 4 and the 5 - and added.\" Find Tara's mistake and give the correct sum.",
    answer: "9.15", accept: ["Tara aligned the last digits instead of the decimal points, so the 4 (tenths) was added as hundredths. Aligning the points and padding gives 6.40 + 2.75 = 9.15.", "The correct sum is 9.15"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A book costs $31.75. Ana pays with a $50.00 bill. How much change does she get?",
    answer: "$18.25", accept: ["18.25"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Two teams collected bottles for recycling. Team A collected 2,486 bottles and Team B collected 1,975 bottles. (a) How many bottles did the two teams collect in all? (b) The school's goal is 5,000 bottles. How many more bottles are needed to reach the goal?",
    answer: "(a) 4,461 bottles (b) 539 bottles", accept: ["4,461; 539", "4461; 539"],
    hints: ["", "", ""],
  },
];
