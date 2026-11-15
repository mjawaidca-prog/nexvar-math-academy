// Quiz A - first attempt form
// US G4 multiplicative comparisons (CCSS 4.OA.A.1)

import type { PracticeItem } from "../u04";

export const USG4U01_QUIZA_ITEMS: PracticeItem[] = [
  { n: 1, type: "short", question: "Write the equation for this sentence: 30 is 5 times as many as 6.", answer: "30 = 5 x 6", accept: ["30=5x6", "5 x 6 = 30"], hints: ["", "", ""] },
  {
    n: 2, type: "mc",
    question: "What does the equation 18 = 2 x 9 mean?",
    choices: ["18 is 2 times as many as 9", "18 is 2 more than 9", "18 is 9 more than 2", "9 is 2 times as many as 18"], answer: "18 is 2 times as many as 9",
    hints: ["", "", ""],
  },
  { n: 3, type: "short", question: "A plant is 8 inches tall. A tree is 7 times as tall as the plant. How many inches tall is the tree?", answer: "56", accept: ["56 inches"], hints: ["", "", ""] },
  { n: 4, type: "short", question: "27 is how many times as many as 3? Write the number.", answer: "9", accept: ["9"], hints: ["", "", ""] },
  { n: 5, type: "short", question: "40 is 5 times as many as ___. Write the missing number.", answer: "8", accept: ["8"], hints: ["", "", ""] },
  {
    n: 6, type: "mc",
    question: "Which sentence is a multiplicative comparison?",
    choices: ["Sam has 4 times as many shells as Pat", "Sam has 4 more shells than Pat", "Sam has 4 fewer shells than Pat", "Sam and Pat have 4 shells in all"], answer: "Sam has 4 times as many shells as Pat",
    hints: ["", "", ""],
  },
  { n: 7, type: "short", question: "Nina baked 11 muffins on Monday. On Saturday she baked 4 times as many muffins as on Monday. How many muffins did she bake on Saturday?", answer: "44", accept: ["44 muffins"], hints: ["", "", ""] },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question: "Ria reads the equation 14 = 2 x 7 and says: '14 is 2 more than 7.' Is Ria correct?",
    choices: ["Yes", "No"], answer: "No",
    hints: ["", "", ""],
  },
  { n: 9, type: "short", question: "Omar has 13 marbles. Luis has 6 more marbles than Omar. How many marbles does Luis have?", answer: "19", accept: ["19 marbles"], hints: ["", "", ""] },
  { n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass", question: "A farmer picked 11 baskets of apples in the morning. In the afternoon the farmer picked 7 times as many baskets as in the morning. How many baskets did the farmer pick in the afternoon?", answer: "77", accept: ["77 baskets"], hints: ["", "", ""] },
];
