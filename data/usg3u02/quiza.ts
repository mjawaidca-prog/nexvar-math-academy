// Quiz A - first attempt form
// US G3 multiply by multiples of 10 (CCSS 3.NBT.A.3)

import type { PracticeItem } from "../u04";

export const USG3U02_QUIZA_ITEMS: PracticeItem[] = [
  { n: 1, type: "short", question: "Compute 5 x 40.", answer: "200", accept: ["200"], hints: ["", "", ""] },
  { n: 2, type: "short", question: "Compute 8 x 20.", answer: "160", accept: ["160"], hints: ["", "", ""] },
  {
    n: 3, type: "mc",
    question: "What is 6 x 50?",
    choices: ["300", "30", "65", "650"], answer: "300",
    hints: ["", "", ""],
  },
  { n: 4, type: "short", question: "Each shelf holds 30 books. How many books are on 7 shelves?", answer: "210", accept: ["210 books"], hints: ["", "", ""] },
  { n: 5, type: "short", question: "Fill in the missing factor: ___ x 20 = 140.", answer: "7", accept: ["7"], hints: ["", "", ""] },
  {
    n: 6, type: "mc",
    question: "Which multiplication has a product of 480?",
    choices: ["6 x 80", "4 x 90", "5 x 70", "3 x 60"], answer: "6 x 80",
    hints: ["", "", ""],
  },
  { n: 7, type: "short", question: "Compute 9 x 30.", answer: "270", accept: ["270"], hints: ["", "", ""] },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Sam says 3 x 50 = 15 because 3 x 5 = 15. Find Sam's mistake: what is the correct product of 3 x 50?",
    answer: "150", accept: ["150"],
    hints: ["", "", ""],
  },
  { n: 9, type: "short", question: "One class needs 70 sheets of paper. How many sheets do 5 classes need?", answer: "350", accept: ["350 sheets"], hints: ["", "", ""] },
  { n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass", question: "Compute 4 x 90.", answer: "360", accept: ["360"], hints: ["", "", ""] },
];
