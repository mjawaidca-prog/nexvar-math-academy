// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G4U01-place-value-decimals.md (outcome AB-G4-4N1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G4U01_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "In 28,173.95, what is the place value of the digit 5?",
    answer: "The hundredths place", accept: ["hundredths place", "hundredths"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Write 4 tenths and 9 hundredths as a decimal number.",
    answer: "0.49",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which shows 53,802 in expanded form?",
    choices: ["50,000 + 3,000 + 800 + 2", "50,000 + 3,000 + 80 + 2", "53,000 + 800 + 20", "50,000 + 800 + 3,000 + 20"], answer: "50,000 + 3,000 + 800 + 2",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "What is the value of the digit 3 in 736,508?",
    answer: "30,000", accept: ["30000"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Write <, > or =: 7.6 ___ 7.59",
    answer: ">", accept: ["greater than"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Write these numbers from smallest to largest: 0.81, 0.18, 0.8, 0.88",
    answer: "0.18, 0.8, 0.81, 0.88", accept: ["0.18,0.8,0.81,0.88"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Round 9.26 to the nearest tenth.",
    answer: "9.3",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Priya says: \"0.9 is less than 0.75, because 9 is less than 75.\" Find Priya's mistake and write the correct comparison.",
    answer: "0.9 > 0.75", accept: ["Priya compared the decimal parts as whole numbers. Padding gives 0.9 = 0.90, and 90 hundredths > 75 hundredths, so the correct comparison is 0.9 > 0.75.", "0.9 is greater than 0.75"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Write 962 cents in dollars.",
    answer: "$9.62", accept: ["9.62"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A number is 418,370. (a) What is the value of the digit 1? (b) Round 418,370 to the nearest thousand.",
    answer: "(a) 10,000 (b) 418,000", accept: ["10,000; 418,000", "10000; 418000", "10,000, 418,000"],
    hints: ["", "", ""],
  },
];
