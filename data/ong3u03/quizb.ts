// Quiz B - parallel form
// ON G3 B2.7, B2.9, C1.2.
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ONG3U03_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "What is 5 x 1/3?",
    answer: "1 2/3", accept: ["5/3"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "What is 10 x 1/2?",
    choices: ["5", "20", "2"],
    answer: "5",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Use the ratio 1 to 5 to scale up: what does 4 scale up to?",
    answer: "20", accept: ["twenty"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "A baker has 4 whole pies. Each serving is 1/4 of a pie. How many servings can the baker make?",
    choices: ["16", "8", "12"],
    answer: "16",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A movement pattern repeats: spin, spin, step. Translate 6 actions using A for spin and B for step. Write the letters in order, like A A B.",
    answer: "A A B A A B", accept: ["AAB AAB", "A, A, B, A, A, B"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "What is 8 x 1/4?",
    choices: ["2", "4", "32"],
    answer: "2",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Use the ratio 1 to 2 to scale up: what does 9 scale up to?",
    answer: "18", accept: ["eighteen"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - value",
    question: "Six whole granola bars are cut into thirds. How many third-pieces are there in total?",
    answer: "18", accept: ["18 pieces", "eighteen"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "A table of values shows: 1 -> 10, 2 -> 20, 3 -> 30. Following the same ratio, what is 4 -> ?",
    choices: ["35", "40", "50"],
    answer: "40",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "Jay says: '6 x 1/3 = 18, because 6 x 3 = 18.' Is Jay correct?",
    choices: [
      "Yes, he is correct",
      "No - 6 thirds make 2 wholes, so 6 x 1/3 = 2",
    ],
    answer: "No - 6 thirds make 2 wholes, so 6 x 1/3 = 2",
    hints: ["", "", ""],
  },
];
