// Quiz A - first attempt form (BC Grade 3, measurement: capacity, mass, area)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const BCG3U02_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "How many millilitres are in 3 L?",
    answer: "3,000 mL", accept: ["3000 mL", "3000"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "How many grams are in 4 kg?",
    answer: "4,000 g", accept: ["4000 g", "4000"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which container holds about 250 mL?",
    choices: ["A juice box", "A bucket", "A swimming pool", "A water tank on a truck"], answer: "A juice box",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Write 1 L 250 mL in millilitres only.",
    answer: "1,250 mL", accept: ["1250 mL", "1250"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "What is the area of a rectangle 5 squares long and 3 squares wide, in square units?",
    answer: "15 square units", accept: ["15"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Which is more: 1,200 mL or 1 L? Write the greater amount.",
    answer: "1,200 mL", accept: ["1200 mL", "1200"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "6,000 g is the same as:",
    choices: ["600 kg", "60 kg", "6 kg", "0.6 kg"], answer: "6 kg",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Priya says: \"2 L = 200 mL, because you add two zeros.\" Find Priya's mistake and give the correct number of millilitres in 2 L.",
    answer: "2,000 mL", accept: ["2000 mL", "2000", "1 L = 1,000 mL, so you add three zeros: 2 L = 2,000 mL"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A floor is tiled with 8 rows of 3 square tiles. What is its area in square units?",
    answer: "24 square units", accept: ["24"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "(a) How many millilitres are in 7 L? (b) Is 450 mL more or less than half a litre?",
    answer: "(a) 7,000 mL (b) Less", accept: ["7000 mL; less", "(a) 7000 (b) less than half a litre"],
    hints: ["", "", ""],
  },
];
