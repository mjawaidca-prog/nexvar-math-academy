// Quiz B - retake form
// Transcribed from curriculum/content/G2U03-even-odd.md (outcome AB-G2-2N1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G2U03_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Share 18 counters with a friend, equally. Is 18 even or odd?",
    answer: "even", accept: ["Even"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "15 cubes are shared by 2 children, equally. How many are left over?",
    answer: "1",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which number is even?",
    choices: ["13", "20", "11"], answer: "20",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Make groups of 2 from 10 cubes. How many groups do you make?",
    answer: "5 groups", accept: ["5"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Mia pairs 13 gloves. How many pairs does she make?",
    answer: "6 pairs", accept: ["6"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Is 7 even or odd? Group it in 2s to check.",
    answer: "odd", accept: ["Odd"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "16 cards are shared by 2 friends, equally. What happens?",
    choices: [
      "Each gets 7, and none is left over",
      "Each gets 8, and none is left over",
      "Each gets 8, and 1 is left over",
    ],
    answer: "Each gets 8, and none is left over",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Zoe says: \"14 is odd. When I pair it, 1 is left over.\" Is Zoe right?",
    answer: "No, 14 is even",
    accept: [
      "No. Pairing 14 makes 7 pairs with none left over, so 14 is even.",
    ],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Two teams share 12 balls equally. How many balls does each team get?",
    answer: "6 balls", accept: ["6"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Share 9 counters into 2 equal groups. How many in each group, and how many left over?",
    answer: "4 in each group, 1 left over", accept: ["4 each, 1 left over", "4 in each group and 1 left over", "4 each with 1 left over", "4 and 4 with 1 left over"],
    hints: ["", "", ""],
  },
];
