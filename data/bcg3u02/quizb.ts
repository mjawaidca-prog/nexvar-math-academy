// Quiz B - parallel retake form (BC Grade 3, measurement: capacity, mass, area)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const BCG3U02_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "How many millilitres are in 5 L?",
    answer: "5,000 mL", accept: ["5000 mL", "5000"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Write 3,500 g using kilograms and grams.",
    answer: "3 kg 500 g", accept: ["3 kg and 500 g"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which object has a mass of about 1,000 kg?",
    choices: ["A bag of rice", "A bicycle", "A small car", "A loaf of bread"], answer: "A small car",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Write 2 kg 500 g in grams only.",
    answer: "2,500 g", accept: ["2500 g", "2500"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "What is the area of a rectangle 4 squares long and 6 squares wide, in square units?",
    answer: "24 square units", accept: ["24"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "4,000 mL is the same as:",
    choices: ["40 L", "400 L", "4 L", "0.4 L"], answer: "4 L",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A sack of rice has a mass of 3 kg. You use 600 g for dinner. How many grams are left?",
    answer: "2,400 g", accept: ["2400 g", "2400"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Ben says: \"1 kg = 10 g, because kilo means ten.\" Find Ben's mistake and state the correct number of grams in 1 kg.",
    answer: "1,000 g", accept: ["1000 g", "1000", "1 kg = 1,000 g"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A shape covers 5 whole squares and 2 half squares. What is its area in square units?",
    answer: "6 square units", accept: ["6"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "(a) How many grams are in 5 kg? (b) What is the area of an 8 by 4 rectangle, in square units?",
    answer: "(a) 5,000 g (b) 32 square units", accept: ["5000 g; 32", "(a) 5000 (b) 32"],
    hints: ["", "", ""],
  },
];
