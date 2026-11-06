// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G1U14-data.md (outcome 1ST1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G1U14_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Max wonders: \"Why is the grass green?\" Can our class answer it by asking and counting? Yes or no.",
    answer: "No", accept: ["no"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A class voted: apples 7, bananas 5, oranges 3. How many kids voted in all?",
    answer: "15",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "A pictograph shows: sun row 3 pictures, rain row 6 pictures. Which is true?",
    choices: ["Sun has more", "Rain has more", "They are equal"], answer: "Rain has more",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A concrete graph has a row of 8 blocks. The row beside it has 8 blocks. Are the rows equal or not equal?",
    answer: "Equal", accept: ["equal"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Twelve kids chose a game: tag 6, hide-and-seek 4, cards 2. How many kids did NOT choose tag?",
    answer: "6",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question: "A pictograph shows 4 votes with 8 pictures — two pictures for each kid, \"to make the row longer.\" What is wrong?",
    choices: ["One picture must stand for one answer — 4 votes need 4 pictures", "Pictures must not make long rows", "Nothing is wrong"], answer: "One picture must stand for one answer — 4 votes need 4 pictures",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Zoe asked 9 kids. Her counts are: yes 5, no 5. What is wrong?",
    choices: ["5 + 5 = 10, but only 9 kids answered — one count is wrong", "Nothing is wrong", "Yes and no must be the same"], answer: "5 + 5 = 10, but only 9 kids answered — one count is wrong",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Class data: cats 4, dogs 7, birds 1. How many kids answered in all, and which pet got the most?",
    answer: "12 kids answered. Dogs got the most (7).",
    accept: ["12; dogs", "12 kids; dogs got the most", "12, dogs", "12 dogs", "12; dogs got the most (7)", "Dogs got the most (7)", "12 kids answered; dogs got the most (7)"],
    hints: ["", "", ""],
  },
];
