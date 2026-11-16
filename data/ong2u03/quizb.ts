// Quiz B - parallel form
// ON G2 B1.7, C1.2, C2.1.
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ONG2U03_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Which fraction shows the same amount as 1/3 of the same whole?",
    choices: ["1/6", "2/6", "4/6"],
    answer: "2/6",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "What is 1/3 of 12 counters?",
    answer: "4", accept: ["4 counters", "four"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Number pattern: 7, 14, 21, 28, ___. What number comes next?",
    choices: ["29", "35", "42"],
    answer: "35",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "What is 1/3 of 18 stickers?",
    answer: "6", accept: ["6 stickers", "six"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "True or false: a variable can stand for 4 in one problem and 11 in a different problem.",
    choices: ["True", "False"],
    answer: "True",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A box stands for a number of crayons. If the box stands for 8, what is box - 3?",
    answer: "5", accept: ["5 crayons", "five"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "A pattern goes: leaf, leaf, acorn, leaf, leaf, acorn. Using 1 for leaf and 2 for acorn, which number pattern shows the same pattern?",
    choices: ["1, 1, 2, 1, 1, 2", "1, 2, 1, 2, 1, 2", "2, 2, 1, 2, 2, 1"],
    answer: "1, 1, 2, 1, 1, 2",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - value",
    question: "What is 2/6 of 24 marbles?",
    answer: "8", accept: ["8 marbles", "eight"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "In the number sentence 'star - 4 = 5', what number does the star stand for?",
    choices: ["1", "9", "20"],
    answer: "9",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "Ava says: '1/3 is more than 2/6, because thirds are bigger pieces, so one third must be more.' Is Ava correct?",
    choices: [
      "Yes, she is correct",
      "No - 2 sixths cover exactly the same amount as 1 third of the same whole",
    ],
    answer: "No - 2 sixths cover exactly the same amount as 1 third of the same whole",
    hints: ["", "", ""],
  },
];
