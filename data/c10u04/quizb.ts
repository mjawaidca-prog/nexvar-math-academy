// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/C10U04-factors-roots.md (outcome AB-MAT10C-AN1 + AN2)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const C10U04_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find the prime factorization of 252, using exponents.",
    answer: "252 = 2² × 3² × 7", accept: ["2² × 3² × 7", "252 = 2^2 x 3^2 x 7", "2^2 x 3^2 x 7"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Find LCM(21, 28).",
    answer: "84",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which number is a perfect square?",
    choices: ["180", "289", "340", "512"], answer: "289",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Evaluate √361 exactly.",
    answer: "19",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Express √250 as a mixed radical in simplest form.",
    answer: "5√10", accept: ["5sqrt(10)", "5 sqrt(10)"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Approximate ∛85 to the nearest tenth. Show the two cubed bounds you used.",
    answer: "≈ 4.4", accept: ["4.4", "≈ 4.4 (4.4³ = 85.184; 4.3³ = 79.507)"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Order from least to greatest: ∛200, 5.9, √35, 6.",
    answer: "∛200 < 5.9 < √35 < 6", accept: ["∛200, 5.9, √35, 6", "cbrt(200) < 5.9 < sqrt(35) < 6", "cbrt(200), 5.9, sqrt(35), 6"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Nia simplifies √72 and writes: \"72 = 36 × 2, and 36 is a perfect square, so √72 = 36√2.\" Find Nia's mistake and give the correct simplest form.",
    answer: "√72 = 6√2", accept: ["Nia brought the perfect-square factor itself outside the radical instead of its square root. What comes out is √36 = 6, so √72 = 6√2.", "6√2", "sqrt(72) = 6sqrt(2)", "6sqrt(2)"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A caterer has 120 juice boxes and 168 granola bars. She packs identical snack packs with nothing left over. What is the greatest number of packs she can make, and what does each pack contain?",
    answer: "24 packs, each with 5 juice boxes and 7 granola bars", accept: ["24 packs; 5 juice boxes and 7 granola bars per pack", "24"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - explain and decide",
    question: "(a) Solve x² = 324, giving all solutions. (b) Evaluate √324, and explain in one sentence why its answer differs from part (a).",
    answer: "(a) x = 18 and x = −18 (x = ±18) (b) √324 = 18", accept: ["(a) x = 18 and x = −18 (x = ±18). (b) √324 = 18. The radical symbol asks only for the principal (non-negative) root — one number — while the equation x² = 324 asks for every number whose square is 324, and there are two.", "x = ±18; √324 = 18", "x = +/-18; sqrt(324) = 18"],
    hints: ["", "", ""],
  },
];
