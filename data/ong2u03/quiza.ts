// Quiz A - first attempt form
// ON G2 B1.7, C1.2, C2.1.
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ONG2U03_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Which fraction shows the same amount as 1/3 of the same whole?",
    choices: ["2/6", "1/6", "3/6"],
    answer: "2/6",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "What is 1/3 of 15 counters?",
    answer: "5", accept: ["5 counters", "five"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Number pattern: 6, 12, 18, 24, ___. What number comes next?",
    choices: ["25", "30", "36"],
    answer: "30",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "What is 1/3 of 21 stickers?",
    answer: "7", accept: ["7 stickers", "seven"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "True or false: a symbol used as a variable must stand for the same number in every problem.",
    choices: ["True", "False"],
    answer: "False",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A box stands for a number of pencils. If the box stands for 6, what is box + 3?",
    answer: "9", accept: ["9 pencils", "nine"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "A pattern goes: sun, moon, moon, sun, moon, moon. Using 1 for sun and 2 for moon, which number pattern shows the same pattern?",
    choices: ["1, 2, 2, 1, 2, 2", "1, 1, 2, 1, 1, 2", "2, 1, 1, 2, 1, 1"],
    answer: "1, 2, 2, 1, 2, 2",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - value",
    question: "What is 2/6 of 30 marbles?",
    answer: "10", accept: ["10 marbles", "ten"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "In the number sentence 'star + 5 = 12', what number does the star stand for?",
    choices: ["7", "17", "5"],
    answer: "7",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "Tom says: '2/6 is less than 1/3, because sixths are smaller pieces.' Is Tom correct?",
    choices: [
      "Yes, he is correct",
      "No - 2/6 and 1/3 of the same whole are equal",
    ],
    answer: "No - 2/6 and 1/3 of the same whole are equal",
    hints: ["", "", ""],
  },
];
