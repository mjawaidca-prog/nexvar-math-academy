// Quiz A - transcribed from curriculum/content/C10U05-exponents.md
import type { PracticeItem } from "../u04";

export const C10U05_QUIZA_ITEMS: PracticeItem[] = [
  { n: 1, type: "short", question: "Simplify 3^4 * 3^2 / 3^3 and give its value.", answer: "27", accept: ["3^3 = 27", "3^4 * 3^2 = 3^6; 3^6 / 3^3 = 3^3 = 27"], hints: ["", "", ""] },
  { n: 2, type: "short", question: "Simplify (x^2)^5 / x^4. Leave the answer as a single power.", answer: "x^6", accept: ["(x^2)^5 = x^10; x^10 / x^4 = x^6"], hints: ["", "", ""] },
  { n: 3, type: "short", question: "Evaluate 6^0 + 6^-1. Give the answer as a single fraction.", answer: "7/6", accept: ["6^0 = 1 and 6^-1 = 1/6; 1 + 1/6 = 7/6"], hints: ["", "", ""] },
  { n: 4, type: "short", question: "Evaluate (2/5)^-2. Give the answer as a fraction in lowest terms.", answer: "25/4", accept: ["(5/2)^2 = 25/4"], hints: ["", "", ""] },
  {
    n: 5, type: "short",
    question: "(a) Express the cube root of 10 as a power. (b) Express 13^(1/2) as a radical.",
    answer: "(a) 10^(1/3) (b) sqrt(13)", accept: ["(a) 10^(1/3) (b) the square root of 13"],
    hints: ["", "", ""],
  },
  { n: 6, type: "short", question: "Simplify (a^(1/3))^3 * a^-2. Give the answer in positive-exponent form.", answer: "1/a", accept: ["(a^(1/3))^3 = a^1; a * a^-2 = a^-1 = 1/a", "a^-1"], hints: ["", "", ""] },
  {
    n: 7, type: "mc",
    question: "(5^2)^3 is equal to:",
    choices: ["5^5", "5^6", "5^8", "10^3"], answer: "5^6",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Tom simplifies (7^(1/2))^2 and writes 7^(1/4), explaining: \"The exponents multiply, and 1/2 x 1/2 = 1/4.\" Identify his error, give the correct simplification, and evaluate it.",
    answer: "7", accept: ["(7^(1/2))^2 = 7^1 = 7; check by roots: (sqrt(7))^2 = 7", "Tom multiplied the exponent 1/2 by itself instead of by the outer power 2 - the power-of-a-power law multiplies the inner exponent by the outer exponent: (7^(1/2))^2 = 7^((1/2) x 2) = 7^1 = 7"],
    hints: ["", "", ""],
  },
  { n: 9, type: "short", question: "A square garden has area 9^3 m^2. Find the length of one side, in metres.", answer: "27 m", accept: ["27", "(9^3)^(1/2) = 9^(3/2) = 27 m"], hints: ["", "", ""] },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Simplify (b^(3/4) / b^(1/4)) * b^-1. Give the answer in positive-exponent form, and state the restriction on b, explaining where it comes from.",
    answer: "1/b^(1/2), with b > 0", accept: ["1/sqrt(b), with b > 0", "Quotient law: b^(3/4) / b^(1/4) = b^(1/2); product law: b^(1/2) * b^-1 = b^(-1/2) = 1/b^(1/2). Restriction b > 0: the exponent 1/2 carries the even index 2, so b >= 0, and b appears in a denominator, so b != 0"],
    hints: ["", "", ""],
  },
];
