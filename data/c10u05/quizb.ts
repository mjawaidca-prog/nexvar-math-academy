// Quiz B - retake form, parallel to Quiz A
// Transcribed from curriculum/content/C10U05-exponents.md
import type { PracticeItem } from "../u04";

export const C10U05_QUIZB_ITEMS: PracticeItem[] = [
  { n: 1, type: "short", question: "Simplify 2^5 * 2 / 2^4 and give its value.", answer: "4", accept: ["2^2 = 4", "2^5 * 2^1 = 2^6; 2^6 / 2^4 = 2^2 = 4"], hints: ["", "", ""] },
  { n: 2, type: "short", question: "Simplify (y^3)^3 / y^5. Leave the answer as a single power.", answer: "y^4", accept: ["(y^3)^3 = y^9; y^9 / y^5 = y^4"], hints: ["", "", ""] },
  { n: 3, type: "short", question: "Evaluate 10^0 + 10^-2. Give the answer as a decimal.", answer: "1.01", accept: ["10^0 = 1 and 10^-2 = 0.01; 1 + 0.01 = 1.01"], hints: ["", "", ""] },
  { n: 4, type: "short", question: "Evaluate (3/2)^-2. Give the answer as a fraction in lowest terms.", answer: "4/9", accept: ["(2/3)^2 = 4/9"], hints: ["", "", ""] },
  {
    n: 5, type: "short",
    question: "(a) Express the fifth root of 9 as a power. (b) Express 6^(1/3) as a radical.",
    answer: "(a) 9^(1/5) (b) the cube root of 6", accept: ["(a) 9^(1/5) (b) cube root of 6"],
    hints: ["", "", ""],
  },
  { n: 6, type: "short", question: "Simplify (c^(1/2))^2 * c^-3. Give the answer in positive-exponent form.", answer: "1/c^2", accept: ["(c^(1/2))^2 = c^1; c * c^-3 = c^-2 = 1/c^2", "c^-2"], hints: ["", "", ""] },
  {
    n: 7, type: "mc",
    question: "64^(2/3) is equal to:",
    choices: ["128/3", "16", "8", "4096"], answer: "16",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Ruth simplifies (16^(1/2))^2 and writes 16^(1/4) = 2, explaining: \"I multiplied the exponent 1/2 by the exponent 1/2.\" Identify her error and give the correct value.",
    answer: "16", accept: ["Ruth multiplied the inner exponent by itself instead of by the outer power 2 - the power-of-a-power law multiplies the inner exponent by the outer exponent: (16^(1/2))^2 = 16^((1/2) x 2) = 16^1 = 16", "(16^(1/2))^2 = 16^1 = 16; check by roots: (sqrt(16))^2 = 4^2 = 16"],
    hints: ["", "", ""],
  },
  { n: 9, type: "short", question: "A cube-shaped tank has volume 125 m^3. Express the length of one edge using a rational exponent, then evaluate it.", answer: "125^(1/3) = 5 m", accept: ["125^(1/3) = 5"], hints: ["", "", ""] },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Simplify (d^(5/6) / d^(1/6)) * d^-1. Give the answer in positive-exponent form, and state the restriction on d, explaining where it comes from.",
    answer: "1/d^(1/3), with d != 0", accept: ["1 over the cube root of d, with d != 0", "Quotient law: d^(5/6) / d^(1/6) = d^(2/3); product law: d^(2/3) * d^-1 = d^(-1/3) = 1/d^(1/3). Restriction d != 0 only: d appears in denominators, and the only root has odd index 3, so no positivity restriction applies"],
    hints: ["", "", ""],
  },
];
