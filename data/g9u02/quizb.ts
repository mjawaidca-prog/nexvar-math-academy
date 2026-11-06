// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G9U02-exponent-laws.md (outcomes AB-G9-9N3.1/9N3.2)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G9U02_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Evaluate (-4)² and -4².",
    answer: "(-4)² = 16; -4² = -16", accept: ["16; -16"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Write 5² × 5³ as a single power, then evaluate it.",
    answer: "5⁵ = 3,125", accept: ["5^5 = 3125", "5⁵ = 3125", "5^5 = 3,125"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Simplify c⁸ ÷ c³.",
    answer: "c⁵", accept: ["c^5"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Simplify (m³)⁴.",
    answer: "m¹²", accept: ["m^12"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Evaluate 10⁻³ as a decimal.",
    answer: "0.001", accept: ["0.001 (1/1000)", "1/1000"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Write (a) 10⁷ in standard form and (b) 10⁻¹ as a fraction.",
    answer: "(a) 10,000,000 (b) 1/10", accept: ["10,000,000; 1/10", "10000000; 1/10"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Write 8.05 × 10⁴ in standard form.",
    answer: "80,500", accept: ["80500"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ben writes 3² × 3⁴ = 9⁶, saying: \"Multiply the bases and add the exponents.\" Find Ben's mistake and evaluate 3² × 3⁴ correctly.",
    answer: "729", accept: ["Mistake: the base does NOT change in the product law - only the exponents add: 3² × 3⁴ = 3⁶ = 729", "3⁶ = 729", "3^6 = 729"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A red blood cell is about 0.0000078 m across. Write this measurement in scientific notation.",
    answer: "7.8 × 10⁻⁶ m", accept: ["7.8 × 10⁻⁶", "7.8 x 10^-6 m", "7.8 x 10^-6"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short",
    question: "Simplify (k²)³ · k⁻⁴.",
    answer: "k²", accept: ["k^2"],
    hints: ["", "", ""],
  },
];
