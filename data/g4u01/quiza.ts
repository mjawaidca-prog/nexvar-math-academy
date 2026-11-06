// Quiz A - first attempt form
// Transcribed from curriculum/content/G4U01-place-value-decimals.md (outcome AB-G4-4N1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G4U01_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "In 63,905.48, what is the place value of the digit 4?",
    answer: "The tenths place", accept: ["tenths place", "tenths"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Write 8 tenths and 5 hundredths as a decimal number.",
    answer: "0.85",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which shows 27,406 in expanded form?",
    choices: ["20,000 + 7,000 + 400 + 6", "20,000 + 7,000 + 46", "27,000 + 400 + 6", "20,000 + 7,000 + 400 + 60"], answer: "20,000 + 7,000 + 400 + 6",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "What is the value of the digit 9 in 391,274?",
    answer: "90,000", accept: ["90000"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Write <, > or =: 5.08 ___ 5.8",
    answer: "<", accept: ["less than"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Write these numbers from smallest to largest: 0.42, 0.4, 0.24, 0.44",
    answer: "0.24, 0.4, 0.42, 0.44", accept: ["0.24,0.4,0.42,0.44"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Round 16.73 to the nearest tenth.",
    answer: "16.7",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Tom says: \"0.35 is greater than 0.4, because 35 is greater than 4.\" Find Tom's mistake and write the correct comparison.",
    answer: "0.35 < 0.4", accept: ["Tom compared the decimal parts as whole numbers. Padding gives 0.4 = 0.40, and 40 hundredths > 35 hundredths, so the correct comparison is 0.35 < 0.4.", "0.35 is less than 0.4"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Write 1,840 cents in dollars.",
    answer: "$18.40", accept: ["18.40"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A number is 205,916. (a) What is the value of the digit 5? (b) Round 205,916 to the nearest thousand.",
    answer: "(a) 5,000 (b) 206,000", accept: ["5,000; 206,000", "5000; 206000", "5,000, 206,000"],
    hints: ["", "", ""],
  },
];
