// Quiz A - first attempt form
// Transcribed from curriculum/content/G2U03-even-odd.md (outcome AB-G2-2N1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G2U03_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Share 8 counters with a friend, equally. Is 8 even or odd?",
    answer: "even", accept: ["Even"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "17 cubes are shared by 2 children, equally. How many are left over?",
    answer: "1",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which number is odd?",
    choices: ["12", "9", "18"], answer: "9",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Make groups of 2 from 14 cubes. How many groups do you make?",
    answer: "7 groups", accept: ["7"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Noah pairs 19 socks. How many pairs does he make?",
    answer: "9 pairs", accept: ["9"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Is 10 even or odd? Group it in 2s to check.",
    answer: "even", accept: ["Even"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "17 stickers are shared by 2 friends, equally. What happens?",
    choices: [
      "Each gets 8, and 1 is left over",
      "Each gets 8, and none is left over",
      "Each gets 7, and 1 is left over",
    ],
    answer: "Each gets 8, and 1 is left over",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Liam says: \"19 is even. It shares as 9 and 9 with none left over.\" Is Liam right?",
    answer: "No, 19 is odd",
    accept: [
      "No. 9 and 9 make 18, not 19. Sharing 19 gives 9 in each group with 1 left over, so 19 is odd.",
    ],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Two classes share 16 paints equally. How many paints does each class get?",
    answer: "8 paints", accept: ["8"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Group 11 counters in 2s. How many groups, and how many left over?",
    answer: "5 groups, 1 left over", accept: ["5 groups and 1 left over", "5 groups with 1 left over", "5 groups, 1 left"],
    hints: ["", "", ""],
  },
];
