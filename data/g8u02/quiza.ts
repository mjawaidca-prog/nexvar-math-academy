// Quiz A - first attempt form
// Transcribed from curriculum/content/G8U02-roots-irrationals.md (outcomes AB-G8-8N1.2/8N3)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G8U02_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Is 0.4545545554... (the block of 5s grows by one each time) rational or irrational? Justify in one sentence.",
    answer: "Irrational - its blocks keep growing, so no fixed block repeats", accept: ["Irrational - the decimal never terminates and its blocks keep growing, so no fixed block repeats and no fraction produces it"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Sam says: \"√15 must be rational, because my calculator shows 3.872983346 - the decimal stops, so it terminates.\" Find his error and give the correct classification of √15.",
    answer: "Irrational - the display is a rounded cut-off; the decimal itself continues without repeating", accept: ["The calculator shows a rounded, cut-off window of the decimal - the display stops, the number doesn't. 15 is a non-perfect square, so √15 = 3.8729833462... continues forever without repeating: √15 is irrational, and 3.872983346 is only an approximate value."],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which number is a perfect square?",
    choices: ["84", "98", "100", "112"], answer: "100",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Express 28 as a product of two identical numbers, and then as a power.",
    answer: "28 = √28 x √28 = (√28)^2",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Solve x^2 = 64, giving the complete solution.",
    answer: "x = ±8", accept: ["8 and -8", "x = 8 or x = -8"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Between which two whole numbers is √70?",
    answer: "8 and 9",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Approximate √70 to the nearest tenth, showing the squared tests you used.",
    answer: "≈ 8.4 (8.3^2 = 68.89, short by 1.11; 8.4^2 = 70.56, over by 0.56)", accept: ["About 8.4 (8.3^2 = 68.89, short by 1.11; 8.4^2 = 70.56, over by 0.56 - 8.4 wins)", "≈ 8.4", "8.4", "About 8.4"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Nia writes \"√25 = ±5, because 5 and -5 both square to 25.\" Find her error and state what √25 actually equals, and what the ± belongs to.",
    answer: "√25 = 5 - the ± belongs to the equation x^2 = 25", accept: ["The symbol √ names only the principal (positive) root: √25 = 5. The ± belongs to the EQUATION x^2 = 25, whose solutions are x = ±5. Nia attached the pair to the symbol."],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate - ordering",
    question: "Order from least to greatest: √15, 3.9, 4.1, √17.",
    answer: "√15 < 3.9 < 4.1 < √17", accept: ["√15, 3.9, 4.1, √17"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A square has area 56 cm2. Write its exact side length, then approximate the side length to the nearest tenth.",
    answer: "Exact: √56 cm; approximate: ≈ 7.5 cm", accept: ["√56 cm; about 7.5 cm"],
    hints: ["", "", ""],
  },
];
