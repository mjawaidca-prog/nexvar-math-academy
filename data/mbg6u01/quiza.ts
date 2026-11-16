// Quiz A - first attempt form
// MB G6 6.N.2 "Solve problems involving large numbers, using technology."
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const MBG6U01_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Before you enter a multi-step problem into a calculator, what should you do?",
    choices: [
      "Plan the operations and their order",
      "Press equals right away to see what happens",
      "Type the biggest number first, always",
    ],
    answer: "Plan the operations and their order",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Use a calculator: a Churchill tour company carries 18,400 passengers each year. How many passengers is that over 8 years?",
    answer: "147,200", accept: ["147200", "147,200 passengers", "147200 passengers"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "A calculator display for 36,300 x 4 shows 1,452,000. An estimate is 36,000 x 4 = 144,000. What is the best conclusion?",
    choices: [
      "The display is about 10 times too big - an extra zero was likely keyed in",
      "The display is correct and the estimate is useless",
      "The display is about 10 times too small",
    ],
    answer: "The display is about 10 times too big - an extra zero was likely keyed in",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Use a calculator: a Brandon arena holds 45,800 fans over a weekend. If 39,275 fans attend, how many spots stay unused?",
    answer: "6,525", accept: ["6525", "6,525 spots", "6525 spots"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Use a calculator: a Red River warehouse stores 12,400 boxes of books per week for 4 weeks, then sends out 9,600 boxes. How many boxes remain?",
    answer: "40,000", accept: ["40000", "40,000 boxes", "40000 boxes"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "A town population is written in words: one hundred thirty-two thousand, sixty-eight. Which calculator entry is correct?",
    choices: ["13268", "132608", "132068", "130268"],
    answer: "132068",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "A team sells 275 raffle tickets at $8 each and then adds a $150 sponsor donation. Which calculator sequence finds the total amount, in dollars?",
    choices: [
      "275 + 8 + 150",
      "8 x 150 + 275",
      "275 x 8 + 150",
      "275 x 150 - 8",
    ],
    answer: "275 x 8 + 150",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Use a calculator: a Winnipeg plant produced 215,600 parts in the spring and 184,350 parts in the fall. How many parts did it produce in total?",
    answer: "399,950", accept: ["399950", "399,950 parts", "399950 parts"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "Tara meant to enter 720,500 into a calculator but entered 72,050 instead. How does the entered number compare with the number she meant to enter?",
    choices: [
      "It is 100 times bigger",
      "It is 10 times smaller",
      "It is exactly the same number",
      "It is 10 times bigger",
    ],
    answer: "It is 10 times smaller",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question: "A calculator display for 7,640 x 15 shows 11,460. An estimate is 7,600 x 15, which is about 114,000. Is the display correct?",
    choices: [
      "Yes - 11,460 is the correct product",
      "No - the correct product is 1,146,000",
      "No - the correct product is 114,600, so the display is missing a zero",
    ],
    answer: "No - the correct product is 114,600, so the display is missing a zero",
    hints: ["", "", ""],
  },
];
