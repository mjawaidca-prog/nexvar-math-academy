// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G1U12-patterns-cycles.md (outcome AB-G1-1P1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G1U12_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Pattern: clap, stomp, stomp, clap, stomp, stomp. What is the core?",
    answer: "Clap, stomp, stomp", accept: ["clap, stomp, stomp"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "Pattern: B, B, A, B, ___, A. What is missing?",
    choices: ["A", "B", "C"], answer: "B",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Pattern: green, red, green, red, green, ___. What comes next?",
    answer: "Red", accept: ["red"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A shape pattern goes: circle, circle, square, circle, circle, square. Tom makes the same pattern with letters. He uses X for circle and Y for square. What letters does he write?",
    answer: "X, X, Y, X, X, Y", accept: ["x, x, y, x, x, y"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "A frog's life goes: egg, tadpole, frog. What comes after the tadpole?",
    choices: ["Egg", "Frog", "Fish"], answer: "Frog",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Pattern 1: A, B, B, A, B, B. Pattern 2: red, blue, red, blue. Kim says, \"They are the same pattern - both patterns use two kinds of parts.\" Why is Kim wrong?",
    answer: "Kim is wrong because the cores are different. Pattern 1 has the core A, B, B (3 parts). Pattern 2 has the core red, blue (2 parts). Using two kinds of parts is not enough - the cores must work the same way.", accept: ["The cores are different: A, B, B vs red, blue", "the cores are different", "The cores are different"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Name the season that comes right before winter.",
    answer: "Fall", accept: ["fall"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Pattern: drum, drum, bell, drum, drum, bell, drum, ___, ___, ___. What three parts come next?",
    answer: "Drum, bell, drum", accept: ["drum, bell, drum"],
    hints: ["", "", ""],
  },
];
