// Quiz A - first attempt form
// Transcribed from curriculum/content/G4U06-percentages.md (outcome AB-G4-4N6)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G4U06_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "On a hundred grid (100 equal small squares), 58 squares are shaded. What percent is shaded?",
    answer: "58%",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Write 0.9 as a percent.",
    answer: "90%",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "25% means:",
    choices: ["25 out of 10", "25 out of 100", "100 out of 25", "2.5 out of 100"], answer: "25 out of 100",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Write 62% as a decimal.",
    answer: "0.62",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Write 1/2 as a percent.",
    answer: "50%",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A phone battery shows 83%. How many parts out of 100 of the charge are left?",
    answer: "83 out of 100",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Which amount is the SMALLEST?",
    choices: ["40%", "0.35", "1/4", "30%"], answer: "1/4",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ana writes: \"0.7 = 7%.\" Find Ana's mistake and write 0.7 correctly as a percent.",
    answer: "70%", accept: ["Ana renamed 0.7 as if it were 7 hundredths. 0.7 is seven TENTHS = 70/100, so 0.7 = 70%. (7% is 0.07.)"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Order from smallest to biggest: 55%, 15%, 95%.",
    answer: "15%, 55%, 95%",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Team A won 60% of its games. Team B won 3/5 of its games. Which team won a bigger part of its games, or did they win the same part?",
    answer: "The same part", accept: ["They won the same part - 3/5 = 60/100 = 60%, exactly Team A's 60%", "Equal", "Same"],
    hints: ["", "", ""],
  },
];
