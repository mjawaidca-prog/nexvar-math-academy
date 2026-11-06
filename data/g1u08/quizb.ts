// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G1U08-one-half.md (outcome AB-G1-1N3)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G1U08_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Put 10 buttons into two equal groups. How many buttons are in one-half?",
    answer: "5",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A photo is cut into two equal pieces. One piece is one-___ of the photo.",
    answer: "One-half", accept: ["one-half", "half", "one half", "1/2"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which shows one-half of 4?",
    choices: ["Groups of 3 and 1", "Groups of 2 and 2", "Groups of 4 and 0"], answer: "Groups of 2 and 2",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Groups of 3 and 3 make 6. Is 3 one-half of 6?",
    answer: "Yes", accept: ["yes"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Two teams share 8 beanbags fairly. Each team gets one-half. How many beanbags does each team get?",
    answer: "4",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question: "A teacher cuts a paper into 2 pieces. One piece is small. One piece is big. She says the big piece is one-half. What went wrong?",
    choices: ["The pieces are not the same size — one-half must be one of 2 equal pieces", "Nothing — the big piece is one-half", "The paper was cut into too many pieces"], answer: "The pieces are not the same size — one-half must be one of 2 equal pieces",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "One-half of a set is 4. How many are in the whole set?",
    answer: "8",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "There are 6 juice boxes. One-half of the juice boxes are for lunch. How many juice boxes is that?",
    answer: "3",
    hints: ["", "", ""],
  },
];
