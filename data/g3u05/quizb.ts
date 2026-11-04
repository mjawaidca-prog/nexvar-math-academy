// Quiz B - parallel retake form
// Transcribed from curriculum/content/G3U05-multiply-divide-facts.md (outcome AB-G3-3N3)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G3U05_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Recall: 3 × 9 = ___",
    answer: "27",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Recall: 45 ÷ 5 = ___",
    answer: "9",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "5 × 16 is easiest to compute as...",
    choices: ["5 × 10 + 5 × 6", "5 × 16 + 16", "50 × 6", "16 + 5"], answer: "5 × 10 + 5 × 6",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Multiply in parts: 9 × 11 = ___",
    answer: "99",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "There are 6 rows of chairs. Each row has 12 chairs. How many chairs are there?",
    answer: "72 chairs", accept: ["72"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Divide by partitioning: 85 ÷ 5 = ___",
    answer: "17",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "42 ÷ □ = 7. □ = ___",
    answer: "6",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ana computes 96 ÷ 3 by partitioning: \"90 ÷ 3 = 30 and 6 ÷ 3 = 2, so 96 ÷ 3 = 302.\" Find Ana's mistake and give the correct quotient.",
    answer: "32", accept: ["Ana glued her two part-quotients together (30 and 2 became \"302\") instead of ADDING them: 30 + 2 = 32. Correct quotient: 32"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "58 cookies are shared equally by 7 kids. How many cookies does each kid get, and how many cookies are left over?",
    answer: "8 cookies each, 2 left over", accept: ["8 r 2", "8 each, 2 left over"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Is 6 × 8 = 46 correct? Show the check using division, and give the correct product.",
    answer: "No - the correct product is 48", accept: ["48", "No. The check: 46 ÷ 6 is not whole (6 × 7 = 42 and 6 × 8 = 48 - 46 sits between family products), so 46 cannot be 6 × 8. Correct product: 48 (check: 48 ÷ 6 = 8)"],
    hints: ["", "", ""],
  },
];
