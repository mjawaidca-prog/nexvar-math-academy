// Quiz B - parallel retake form
// US G3 multiply by multiples of 10 (CCSS 3.NBT.A.3)

import type { PracticeItem } from "../u04";

export const USG3U02_QUIZB_ITEMS: PracticeItem[] = [
  { n: 1, type: "short", question: "Compute 4 x 20.", answer: "80", accept: ["80"], hints: ["", "", ""] },
  { n: 2, type: "short", question: "Compute 9 x 10.", answer: "90", accept: ["90"], hints: ["", "", ""] },
  {
    n: 3, type: "mc",
    question: "What is 7 x 40?",
    choices: ["280", "28", "74", "470"], answer: "280",
    hints: ["", "", ""],
  },
  { n: 4, type: "short", question: "Each row has 30 chairs. How many chairs are in 6 rows?", answer: "180", accept: ["180 chairs"], hints: ["", "", ""] },
  { n: 5, type: "short", question: "Fill in the missing factor: ___ x 40 = 240.", answer: "6", accept: ["6"], hints: ["", "", ""] },
  {
    n: 6, type: "mc",
    question: "Which multiplication has a product of 560?",
    choices: ["7 x 80", "5 x 90", "8 x 60", "6 x 70"], answer: "7 x 80",
    hints: ["", "", ""],
  },
  { n: 7, type: "short", question: "Compute 8 x 60.", answer: "480", accept: ["480"], hints: ["", "", ""] },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Mia says 6 x 30 = 18 because 6 x 3 = 18. Find Mia's mistake: what is the correct product of 6 x 30?",
    answer: "180", accept: ["180"],
    hints: ["", "", ""],
  },
  { n: 9, type: "short", question: "One van carries 80 passengers in a day. How many passengers do 2 vans carry?", answer: "160", accept: ["160 passengers"], hints: ["", "", ""] },
  { n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass", question: "Compute 5 x 80.", answer: "400", accept: ["400"], hints: ["", "", ""] },
];
