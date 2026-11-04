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
    question: "Write 3³ × 3² as a single power, then evaluate it.",
    answer: "3⁵ = 243", accept: ["3^5 = 243"],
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
      "Ben writes 6⁰ = 0, saying: \"A zero exponent makes the answer zero.\" Find Ben's mistake and give the correct value of 6⁰.",
    answer: "6⁰ = 1", accept: ["1", "Mistake: a zero exponent makes the value 1, not 0: 6³ ÷ 6³ = 6⁰ = 216/216 = 1"],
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
