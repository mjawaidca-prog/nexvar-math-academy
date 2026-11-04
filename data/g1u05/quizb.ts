// Quiz B - retake form
// Transcribed from curriculum/content/G1U05-adding-within-20.md (outcome AB-G1-1N2)
// No hints in quizzes, by design - hint rungs are empty placeholders.
// Grade 1 form: 8 questions; gates are Q6 and Q8.

import type { PracticeItem } from "../u04";

export const G1U05_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "3 + 6 = ___",
    answer: "9",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "10 + 8 = ___",
    choices: ["17", "18", "19"], answer: "18",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A ten frame is full. 4 more dots are beside it. How many dots in all?",
    answer: "14 dots", accept: ["14"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Rosa has 13 cups. She buys 5 more cups. How many cups does Rosa have now?",
    answer: "18 cups", accept: ["18"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "One side of a balance has 3 + 4 counters. The other side has 7 counters. Is the balance level? (yes / no)",
    answer: "Yes", accept: ["yes", "3 + 4 = 7"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Mia adds 8 + 2. She counts on from 8: \"8, 9.\" She says the sum is 9. What did Mia do wrong?",
    answer: "Mia counted 8 as the first hop; the 2 hops are 9 and 10, so 8 + 2 = 10", accept: ["8 + 2 = 10", "Mia counted 8 as the first hop"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "One part is 5. The other part is 10. What is the whole?",
    answer: "15",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A box has 14 pens. Sam puts in 4 more pens. How many pens are in the box now?",
    answer: "18 pens", accept: ["18"],
    hints: ["", "", ""],
  },
];
