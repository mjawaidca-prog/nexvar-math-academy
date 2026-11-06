// Quiz A - first attempt form
// Transcribed from curriculum/content/G9U02-exponent-laws.md (outcomes AB-G9-9N3.1/9N3.2)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G9U02_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Evaluate (-6)² and -6².",
    answer: "(-6)² = 36; -6² = -36", accept: ["36; -36"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Write 4² × 4³ as a single power, then evaluate it.",
    answer: "4⁵ = 1,024", accept: ["4^5 = 1024", "4⁵ = 1024", "4^5 = 1,024"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Simplify b⁹ ÷ b⁴.",
    answer: "b⁵", accept: ["b^5"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Simplify (x²)⁵.",
    answer: "x¹⁰", accept: ["x^10"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Evaluate 5⁻².",
    answer: "1/25", accept: ["1/5²", "0.04"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Write 10⁻⁵ (a) as a decimal and (b) as a fraction.",
    answer: "(a) 0.00001 (b) 1/100,000", accept: ["0.00001; 1/100000", "0.00001 and 1/100,000"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Write 3.6 × 10⁻⁴ in standard form.",
    answer: "0.00036", accept: ["0.00036"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Lee writes 2² × 2³ = 4⁵, saying: \"Multiply the bases and add the exponents.\" Find Lee's mistake and evaluate 2² × 2³ correctly.",
    answer: "32", accept: ["Mistake: the base does NOT change in the product law - only the exponents add: 2² × 2³ = 2⁵ = 32", "2⁵ = 32", "2^5 = 32"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "The mass of a grain of sand is about 0.000015 kg. Write this mass in scientific notation.",
    answer: "1.5 × 10⁻⁵ kg", accept: ["1.5 × 10⁻⁵", "1.5 x 10^-5 kg", "1.5 x 10^-5"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short",
    question: "Simplify (y³)² · y⁻¹ ÷ y².",
    answer: "y³", accept: ["y^3"],
    hints: ["", "", ""],
  },
];
