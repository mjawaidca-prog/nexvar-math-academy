// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G2U06-unit-fractions.md (outcome AB-MAT2-2N3)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G2U06_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A rectangle is split into 7 equal parts. 1 part is shaded. What fraction is shaded?",
    answer: "1/7", accept: ["one seventh"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A strip is split into 4 parts. All 4 parts are the same size. Are the parts equal parts?",
    answer: "Yes", accept: ["Yes - equal parts", "equal parts"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "1 part of a whole split into 9 equal parts is:",
    choices: ["1/9", "1/6", "1/3"], answer: "1/9",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "How many eighths make 1 whole?",
    answer: "8 eighths", accept: ["8"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "2 friends share a sandwich fairly. It is cut into 2 parts, the same size. What fraction does each friend get?",
    answer: "1/2", accept: ["one half"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "2 bars are the same size. One is in 3 parts. One is in 6 parts. Which part is bigger: 1/3 or 1/6?",
    answer: "1/3", accept: ["one third"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "8 apples are split into 2 equal groups. 1 group is what fraction of the whole set?",
    choices: ["1/4", "1/8", "1/2"], answer: "1/2",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sue says: \"1/6 is bigger than 1/3, because 6 is bigger than 3. The parts are from same-size wholes.\" Is Sue right?",
    answer: "No - 1/3 is bigger", accept: ["No. More equal parts in the same whole means smaller parts, so 1/3 is bigger than 1/6", "1/3 is bigger", "No, 1/3"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A pie is cut into 8 equal parts. Mum eats 1 part. How many eighths are left?",
    answer: "7 eighths", accept: ["7"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "How many tenths make 1 whole?",
    answer: "10 tenths", accept: ["10"],
    hints: ["", "", ""],
  },
];
