// Quiz A - first attempt form
// CCSS 7.RP.A.1
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const USG7U02_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A jug pours 1/3 gallon in 1/2 minute. How many gallons per minute is that?",
    answer: "2/3", accept: ["0.67", "2/3 gallons per minute"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Simplify the complex fraction (3/5)/(2/3).",
    answer: "9/10", accept: ["0.9"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "What is the unit rate for 5/6 mile in 1/3 hour?",
    choices: ["5/18 mph", "5/2 mph", "2/5 mph", "5/3 mph"], answer: "5/2 mph",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Painting: 3/4 gallon of paint covers 1/2 of a room. How many gallons does one whole room need?",
    answer: "3/2 gallons", accept: ["3/2", "1.5", "1 1/2 gallons"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "The reciprocal of 5/9 is:",
    choices: ["5/9", "1/5", "9/5", "1/9"], answer: "9/5",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Kim runs 2/3 mile in 1/6 hour. Lee runs 3/4 mile in 1/4 hour. Who runs faster?",
    answer: "Kim", accept: ["kim", "Kim is faster"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Cheese costs $7 for 2/5 kilogram. What is the unit price per kilogram?",
    answer: "$17.50 per kilogram", accept: ["17.5", "35/2", "$17.50", "17.50 dollars"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "For 4/5 / 1/3, Raj writes 4/5 x 1/3 = 4/15. Find Raj's mistake: what is the correct quotient?",
    answer: "He multiplied by 1/3 instead of its reciprocal 3 - the quotient is 12/5",
    accept: ["12/5", "2 2/5", "2.4", "multiply by the reciprocal: 12/5"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A snail crawls 3/8 meter in 3/4 hour. How many meters per hour is that?",
    answer: "1/2 meter per hour", accept: ["1/2", "0.5"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Simplify the complex fraction (5/8)/(1/4). (b) A hose fills 5/8 of a tank in 1/4 hour (that same rate). How long does it take to fill 1 whole tank?",
    answer: "(a) 5/2 (b) 2/5 hour", accept: ["5/2; 2/5", "2.5; 0.4", "(a) 2.5 tanks per hour. (b) 2/5 hour (24 minutes)."],
    hints: ["", "", ""],
  },
];
