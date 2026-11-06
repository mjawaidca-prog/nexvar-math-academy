// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G1U12-patterns-cycles.md (outcome AB-G1-1P1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G1U12_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Pattern: clap, stomp, stomp, clap, stomp, stomp. What is the core?",
    answer: "Clap, stomp, stomp", accept: ["clap, stomp, stomp", "clap stomp stomp"],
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
    question: "A shape pattern goes: circle, circle, square, circle, circle, square. Tom makes the same pattern with letters. He uses X for circle and Y for square. What letters does he write? Letters to use: X, Y.",
    answer: "X, X, Y, X, X, Y", accept: ["x, x, y, x, x, y", "X X Y X X Y", "x x y x x y"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "A butterfly's life goes: egg, caterpillar, chrysalis, butterfly. What comes after the chrysalis?",
    choices: ["Egg", "Butterfly", "Caterpillar"], answer: "Butterfly",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Pattern: clap, clap, stomp, clap, ___. Zoe says the next part is \"stomp,\" because the core starts again. Why is Zoe wrong?",
    choices: ["The second clap comes next — the core is clap, clap, stomp", "The core starts again after one clap", "Zoe is right — stomp comes next"], answer: "The second clap comes next — the core is clap, clap, stomp",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question:
      "Pattern 1: A, B, B, A, B, B. Pattern 2: red, blue, red, blue. Kim says, \"They are the same pattern — both use two kinds of parts.\" Why is Kim wrong?",
    choices: ["The cores are different — A, B, B has 3 parts and red, blue has 2 parts", "Two kinds of parts is always enough", "Kim is right — they are the same"], answer: "The cores are different — A, B, B has 3 parts and red, blue has 2 parts",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Pattern: drum, drum, bell, drum, drum, bell, drum, ___. What comes next?",
    choices: ["Drum", "Bell", "Drum, drum"], answer: "Drum",
    hints: ["", "", ""],
  },
];
