// Lesson USG8U03 L1 - CCSS 8.EE.A.4 (multiplying and dividing numbers in
// scientific notation, including normalizing the result)
import type { PracticeItem } from "../u04";
import type { USG8U03LessonData } from "./index";

export const USG8U03L1_GOAL =
  "I can multiply and divide numbers written in scientific notation - multiplying the coefficients, adding or subtracting the exponents - and rewrite the result in proper scientific notation.";

export const USG8U03L1_VOCAB = [
  { term: "Scientific notation", def: "a number written as a x 10^n where a (the coefficient) is at least 1 and less than 10: 3.2 x 10^5." },
  { term: "Coefficient", def: "the decimal part a in a x 10^n. In a product, the coefficients are multiplied together." },
  { term: "Exponent (power of 10)", def: "the n in 10^n, counting the size. When multiplying powers of 10, ADD the exponents; when dividing, SUBTRACT them." },
  { term: "Normalize", def: "fixing a result so the coefficient is again between 1 and 10: 12 x 10^7 becomes 1.2 x 10^8 (coefficient divided by 10, exponent up by 1)." },
];

export const USG8U03L1_TEACHING: USG8U03LessonData["teaching"] = {
  workedExample:
    "Multiply: (3 x 10^4)(2 x 10^3). Work in two lanes. Coefficients: 3 x 2 = 6. Powers of 10: 10^4 x 10^3 = 10^(4+3) = 10^7 (ADD the exponents when multiplying). Result: 6 x 10^7. Divide: (8 x 10^9) / (2 x 10^3). Coefficients: 8 / 2 = 4. Powers: 10^(9-3) = 10^6 (SUBTRACT the exponents when dividing). Result: 4 x 10^6. One more wrinkle - NORMALIZING: (4 x 10^5)(3 x 10^2) gives coefficients 4 x 3 = 12 and exponent 5 + 2 = 7: 12 x 10^7. But 12 is not between 1 and 10, so rewrite: 12 x 10^7 = 1.2 x 10^8. Always check the coefficient at the end.",
  selfExplanation: {
    prompt: "When multiplying (2 x 10^5)(3 x 10^4), the exponents 5 and 4 should be:",
    choices: ["Multiplied to give 20", "Added to give 9", "Subtracted to give 1"],
    answer: "Added to give 9",
  },
  paired:
    "Compute (5 x 10^3)(2 x 10^4). -> Coefficients: 5 x 2 = 10. Exponents: 3 + 4 = 7. So 10 x 10^7, normalized: 1 x 10^8.",
  faded:
    "\"(6 x 10^2)(2 x 10^5): coefficients give ___, exponents give ___, so the product is ___ x 10^___, normalized to ___ x 10^___.\" -> 12; 7; 12; 7; 1.2; 8",
};

export const USG8U03L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Compute (4 x 10^3)(2 x 10^2). Give the answer in scientific notation, written like 8 x 10^5.",
    answer: "8 x 10^5", accept: ["8x10^5", "8 x 10^5", "800000", "800,000"],
    hints: [
      "Multiply the coefficients: 4 x 2.",
      "Add the exponents: 3 + 2.",
      "Combine: ___ x 10^___.",
    ],
    wrongFeedback: "(4 x 10^3)(2 x 10^2): coefficients 4 x 2 = 8, exponents 3 + 2 = 5. Answer: 8 x 10^5.",
  },
  {
    n: 2, type: "short",
    question: "Compute (8 x 10^7) / (4 x 10^2). Give the answer in scientific notation.",
    answer: "2 x 10^5", accept: ["2x10^5", "200000", "200,000"],
    hints: [
      "Divide the coefficients: 8 / 4.",
      "Subtract the exponents: 7 - 2.",
      "Combine: ___ x 10^___.",
    ],
    wrongFeedback: "(8 x 10^7) / (4 x 10^2): coefficients 8 / 4 = 2, exponents 7 - 2 = 5. Answer: 2 x 10^5.",
  },
  {
    n: 3, type: "mc",
    question: "(5 x 10^4)(3 x 10^3) equals, in scientific notation:",
    choices: ["15 x 10^7", "1.5 x 10^8", "8 x 10^7", "1.5 x 10^7"], answer: "1.5 x 10^8",
    hints: [
      "Coefficients: 5 x 3 = 15. Exponents: 4 + 3 = 7.",
      "That gives 15 x 10^7 - but 15 is too big for a coefficient.",
      "Normalize: move the decimal one place and raise the exponent by 1.",
    ],
    wrongFeedback: "5 x 3 = 15 and 4 + 3 = 7 give 15 x 10^7, which normalizes to 1.5 x 10^8.",
  },
  {
    n: 4, type: "short",
    question: "Compute (4 x 10^6)(2.5 x 10^2). Give the answer in scientific notation.",
    answer: "1 x 10^9", accept: ["1x10^9", "10^9", "1000000000", "1,000,000,000"],
    hints: [
      "Coefficients: 4 x 2.5 = 10.",
      "Exponents: 6 + 2 = 8. So you have 10 x 10^8.",
      "Normalize 10 x 10^8: 10 = 1 x 10^1, so add one more to the exponent.",
    ],
    wrongFeedback: "4 x 2.5 = 10 and 6 + 2 = 8 give 10 x 10^8 = 1 x 10^9 after normalizing.",
  },
  {
    n: 5, type: "short",
    question: "Compute (9 x 10^5) / (3 x 10^5). (The answer is a plain number, not in scientific notation.)",
    answer: "3", accept: ["3.0", "3"],
    hints: [
      "Coefficients: 9 / 3.",
      "Exponents: 5 - 5 = 0, and 10^0 = 1.",
      "So the result is just the coefficient quotient.",
    ],
    wrongFeedback: "(9 x 10^5) / (3 x 10^5) = 3 x 10^0 = 3 x 1 = 3.",
  },
  {
    n: 6, type: "mc",
    question: "Which product needs NORMALIZING before it is in proper scientific notation?",
    choices: ["3 x 10^5", "24 x 10^6", "1.2 x 10^4", "9.9 x 10^2"], answer: "24 x 10^6",
    hints: [
      "Proper scientific notation needs a coefficient at least 1 and less than 10.",
      "Check each coefficient: 3, 24, 1.2, 9.9.",
      "Only one coefficient is 10 or more.",
    ],
    wrongFeedback: "24 x 10^6 has coefficient 24, which is not less than 10 - it must be normalized (to 2.4 x 10^7). The others are already proper.",
  },
  {
    n: 7, type: "short",
    question: "Compute (7 x 10^8)(2 x 10^-3). Give the answer in scientific notation.",
    answer: "1.4 x 10^6", accept: ["1.4x10^6", "1400000", "1,400,000"],
    hints: [
      "Coefficients: 7 x 2 = 14.",
      "Exponents: 8 + (-3) = 5. So 14 x 10^5.",
      "Normalize: 14 x 10^5 = 1.4 x 10^___.",
    ],
    wrongFeedback: "7 x 2 = 14 and 8 + (-3) = 5 give 14 x 10^5, which normalizes to 1.4 x 10^6.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Maya computes (2 x 10^4)(3 x 10^5) and gets 6 x 10^20, saying: 'I multiplied everything - coefficients AND exponents.' Find Maya's mistake: what is the correct product?",
    answer: "6 x 10^9", accept: ["6x10^9", "6000000000", "add the exponents: 6 x 10^9"],
    hints: [
      "The coefficients were handled right (2 x 3 = 6). The exponents were not.",
      "When multiplying powers of 10, exponents are ADDED.",
      "4 + 5 = ?",
    ],
    wrongFeedback:
      "Exponents are added when multiplying powers of 10, not multiplied: 10^4 x 10^5 = 10^(4+5) = 10^9. The correct product is 6 x 10^9. (Maya's 10^20 would be astronomically larger.)",
  },
  {
    n: 9, type: "short",
    question: "Compute (1.2 x 10^7) / (4 x 10^3). Give the answer in scientific notation.",
    answer: "3 x 10^3", accept: ["3x10^3", "3000", "3,000"],
    hints: [
      "Coefficients: 1.2 / 4 = 0.3.",
      "Exponents: 7 - 3 = 4. So 0.3 x 10^4.",
      "Normalize: 0.3 is less than 1 - move the decimal the other way: 0.3 x 10^4 = 3 x 10^___.",
    ],
    wrongFeedback: "1.2 / 4 = 0.3 and 7 - 3 = 4 give 0.3 x 10^4, which normalizes to 3 x 10^3 (= 3,000).",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Compute (5 x 10^6)(4 x 10^-2) in scientific notation. (b) Write the answer from (a) as an ordinary number.",
    answer: "(a) 2 x 10^5 (b) 200,000", accept: ["2 x 10^5; 200000", "2x10^5; 200,000", "(a) 2 x 10^5. (b) 200,000."],
    hints: [
      "For (a): coefficients 5 x 4 = 20; exponents 6 + (-2) = 4.",
      "20 x 10^4 needs normalizing.",
      "For (b): 2 x 10^5 means 2 followed by 5 zeros.",
    ],
    wrongFeedback:
      "(a) 5 x 4 = 20 and 6 + (-2) = 4 give 20 x 10^4, normalized to 2 x 10^5. (b) 2 x 10^5 = 200,000.",
  },
];
