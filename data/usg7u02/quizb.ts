// Quiz B - parallel retake form
// CCSS 7.RP.A.1
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const USG7U02_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A tap fills 2/5 liter in 1/3 minute. How many liters per minute is that?",
    answer: "6/5", accept: ["1.2", "1 1/5", "6/5 liters per minute"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Simplify the complex fraction (4/7)/(2/3).",
    answer: "6/7", accept: ["0.857"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "What is the unit rate for 3/4 kilometer in 2/5 hour?",
    choices: ["3/10 km/h", "15/8 km/h", "8/15 km/h", "6/5 km/h"], answer: "15/8 km/h",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Rope costs $2 for 5/6 meter. What is the unit price per meter?",
    answer: "$2.40 per meter", accept: ["2.4", "12/5", "$2.40", "2.40 dollars"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "The reciprocal of 3/11 is:",
    choices: ["3/11", "1/3", "1/11", "11/3"], answer: "11/3",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Pat runs 5/8 mile in 1/8 hour. Sam runs 4/5 mile in 1/5 hour. Who runs faster?",
    answer: "Pat", accept: ["pat", "Pat is faster"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Simplify the complex fraction (7/10)/(1/5).",
    answer: "7/2", accept: ["3.5", "3 1/2"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "For the complex fraction (5/6)/(1/3), Ana writes (5/6) x (1/3) = 5/18. Find Ana's mistake: what is the correct value?",
    answer: "She multiplied by 1/3 instead of its reciprocal 3 - the value is 5/2",
    accept: ["5/2", "2.5", "2 1/2", "multiply by the reciprocal: 5/2"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A machine wraps 7/8 of a box in 1/2 minute. How many boxes does it wrap per minute?",
    answer: "7/4 boxes per minute", accept: ["7/4", "1.75", "1 3/4"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Simplify the complex fraction (8/9)/(2/3). (b) Juice costs $5 for 3/4 liter. Find the unit price per liter.",
    answer: "(a) 4/3 (b) $20/3 per liter (about $6.67)", accept: ["4/3; 20/3", "4/3; 6.67", "1 1/3; $6.67", "(a) 1 1/3. (b) About $6.67 per liter."],
    hints: ["", "", ""],
  },
];
