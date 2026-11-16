// Quiz B - parallel retake form
// MB G6 6.N.2 "Solve problems involving large numbers, using technology."
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const MBG6U01_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Why should you read a calculator display carefully before writing the answer down?",
    choices: [
      "Because the display always rounds answers to the nearest hundred",
      "Because one wrong digit - like an extra or missing zero - changes the answer completely",
      "Because the display only shows answers for a few seconds",
    ],
    answer: "Because one wrong digit - like an extra or missing zero - changes the answer completely",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Use a calculator: a Brandon bus company drives 27,300 km each month. How many kilometres does it drive in 6 months?",
    answer: "163,800", accept: ["163800", "163,800 km", "163800 km"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "A calculator display for 52,400 x 2 shows 1,048,000. An estimate is 52,000 x 2 = 104,000. What is the best conclusion?",
    choices: [
      "The display is correct - doubling always adds a zero",
      "The display is about 10 times too small",
      "The display is about 10 times too big - an extra zero was likely keyed in",
    ],
    answer: "The display is about 10 times too big - an extra zero was likely keyed in",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Use a calculator: a Winnipeg festival sells 61,250 programs in total, and 48,575 are given out on the first weekend. How many programs are left?",
    answer: "12,675", accept: ["12675", "12,675 programs", "12675 programs"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Use a calculator: a Churchill warehouse packs 9,800 supply kits per day for 7 days, then ships out 8,600 kits. How many kits remain?",
    answer: "60,000", accept: ["60000", "60,000 kits", "60000 kits"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "A count is written in words: four hundred seven thousand, two hundred ninety. Which calculator entry is correct?",
    choices: ["407290", "47290", "407029", "470290"],
    answer: "407290",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "A gym orders 180 mats at $15 each and pays a $200 delivery fee on top. Which calculator sequence finds the total cost, in dollars?",
    choices: [
      "180 + 15 + 200",
      "180 x 15 + 200",
      "15 x 200 + 180",
      "180 x 200 - 15",
    ],
    answer: "180 x 15 + 200",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Use a calculator: farms near Brandon harvested 342,150 kg of potatoes one year and 128,400 kg the next year. How many kilograms is that in total?",
    answer: "470,550", accept: ["470550", "470,550 kg", "470550 kg"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "Omar meant to enter 508,200 into a calculator but entered 50,820 instead. How does the entered number compare with the number he meant to enter?",
    choices: [
      "It is 10 times bigger",
      "It is exactly the same number",
      "It is 10 times smaller",
      "It is 100 times smaller",
    ],
    answer: "It is 10 times smaller",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question: "A calculator display for 6,280 x 14 shows 8,792. An estimate is 6,000 x 14 = 84,000. Is the display correct?",
    choices: [
      "No - the correct product is 87,920, so the display is missing a zero",
      "Yes - 8,792 is the correct product",
      "No - the correct product is 879,200",
    ],
    answer: "No - the correct product is 87,920, so the display is missing a zero",
    hints: ["", "", ""],
  },
];
