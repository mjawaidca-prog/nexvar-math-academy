// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G8U02-roots-irrationals.md (outcomes AB-G8-8N1.2/8N3)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G8U02_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Is 0.818181... (the block \"81\" repeats) rational or irrational? Justify in one sentence.",
    answer: "Rational", accept: ["Rational - the decimal repeats the fixed block \"81\" forever (it is 81/99 = 9/11 written out)"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Ana says: \"√17 must be rational, because my calculator shows 4.123105626 - the decimal stops, so it terminates.\" Find her error and give the correct classification of √17.",
    answer: "Irrational - the display is a rounded cut-off; the decimal itself continues without repeating", accept: ["The calculator shows a rounded, cut-off window of the decimal - the display stops, the number doesn't. 17 is a non-perfect square, so √17 = 4.1231056256... continues forever without repeating: √17 is irrational, and 4.123105626 is only an approximate value."],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which number is NOT a perfect square?",
    choices: ["121", "132", "144", "81"], answer: "132",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Express 45 as a product of two identical numbers, and then as a power.",
    answer: "45 = √45 x √45 = (√45)^2",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Solve x^2 = 121, giving the complete solution.",
    answer: "x = ±11", accept: ["11 and -11", "x = 11 or x = -11"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Between which two whole numbers is √105?",
    answer: "10 and 11",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Approximate √105 to the nearest tenth, showing the squared tests you used.",
    answer: "≈ 10.2 (10.2^2 = 104.04, short by 0.96; 10.3^2 = 106.09, over by 1.09)", accept: ["About 10.2 (10.2^2 = 104.04, short by 0.96; 10.3^2 = 106.09, over by 1.09 - 10.2 wins)", "≈ 10.2", "10.2", "About 10.2"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Mina writes \"√36 = ±6, because 6 and -6 both square to 36.\" Find her error and state what √36 actually equals, and what the ± belongs to.",
    answer: "√36 = 6 - the ± belongs to the equation x^2 = 36", accept: ["The symbol √ names only the principal (positive) root: √36 = 6. The ± belongs to the EQUATION x^2 = 36, whose solutions are x = ±6. Mina attached the pair to the symbol."],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate - ordering",
    question: "Order from least to greatest: 2.4, √6, √5, 2.3.",
    answer: "√5 < 2.3 < 2.4 < √6", accept: ["√5, 2.3, 2.4, √6"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A square has area 88 cm2. Write its exact side length, then approximate the side length to the nearest tenth.",
    answer: "Exact: √88 cm; approximate: ≈ 9.4 cm", accept: ["√88 cm; about 9.4 cm"],
    hints: ["", "", ""],
  },
];
