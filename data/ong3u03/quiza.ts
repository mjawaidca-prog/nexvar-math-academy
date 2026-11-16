// Quiz A - first attempt form
// ON G3 B2.7, B2.9, C1.2.
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ONG3U03_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "What is 3 x 1/2?",
    answer: "1 1/2", accept: ["1.5", "3/2"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "What is 12 x 1/4?",
    choices: ["3", "4", "48"],
    answer: "3",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Use the ratio 1 to 2 to scale up: what does 5 scale up to?",
    answer: "10", accept: ["ten"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "A baker has 2 whole pies. Each serving is 1/3 of a pie. How many servings can the baker make?",
    choices: ["6", "3", "9"],
    answer: "6",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A movement pattern repeats: clap, stomp, stomp. Translate 6 actions using A for clap and B for stomp. Write the letters in order, like A B B.",
    answer: "A B B A B B", accept: ["ABB ABB", "A, B, B, A, B, B"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "What is 9 x 1/3?",
    choices: ["3", "6", "27"],
    answer: "3",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Use the ratio 1 to 10 to scale up: what does 4 scale up to?",
    answer: "40", accept: ["forty"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - value",
    question: "A rope is 3 m long. It is cut into pieces of 1/3 m. How many pieces are there?",
    answer: "9", accept: ["9 pieces", "nine"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "A table of values shows: 1 -> 2, 2 -> 4, 3 -> 6. Following the same ratio, what is 4 -> ?",
    choices: ["7", "8", "10"],
    answer: "8",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "Mia says: '4 x 1/2 = 8, because 4 x 2 = 8.' Is Mia correct?",
    choices: [
      "Yes, she is correct",
      "No - 4 halves make 2 wholes, so 4 x 1/2 = 2",
    ],
    answer: "No - 4 halves make 2 wholes, so 4 x 1/2 = 2",
    hints: ["", "", ""],
  },
];
