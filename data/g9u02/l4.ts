// Lesson G9U02 L4 - transcribed from curriculum/content/G9U02-exponent-laws.md
import type { PracticeItem } from "../u04";

export const G9U02L4_GOAL =
  "I can write very large and very small numbers in scientific notation, convert scientific notation back to standard form, and compare magnitudes - converting only, never doing arithmetic inside scientific notation.";

export const G9U02L4_VOCAB = [
  { term: "Scientific notation", def: "a number written as a × 10^n, where a (the coefficient) obeys 1 ≤ a < 10 and n is an integer. Example: 4.5 × 10⁶." },
  { term: "Coefficient", def: "the first factor in scientific notation. It must be at least 1 and less than 10: 4.5 × 10⁶ is in scientific notation; 45 × 10⁴ is NOT (45 is too big), even though it has the same value." },
  { term: "Standard form", def: "the ordinary decimal writing of the number: 4,500,000." },
  { term: "Magnitude", def: "the power-of-10 scale: positive exponents for large numbers (10⁶), negative exponents for numbers below 1 (10⁻⁴)." },
];

export const G9U02L4_TEACHING = {
  workedExample:
    "Write 4,500,000 in scientific notation. Step 1: Place the decimal point so the coefficient is in [1, 10): 4.5. Step 2: Count the jumps from the original point (after the last 0) to the new position: 6 jumps left. Step 3: Large number -> positive exponent: 4,500,000 = 4.5 × 10⁶. Now a small one: write 0.00032 in scientific notation. Step 1: Coefficient in [1, 10): 3.2. Step 2: The point jumps 4 places RIGHT to get from 0.00032 to 3.2. Step 3: Small number (below 1) -> negative exponent: 0.00032 = 3.2 × 10⁻⁴. Say it plainly: the exponent's SIGN tells the size story (positive = large, negative = small); the coefficient's digits are the number's digits, in order.",
  selfExplanation: {
    prompt: "Why is 45 × 10⁴ not scientific notation, even though it equals 450,000?",
    choices: [
      "Because the coefficient 45 breaks the rule 1 ≤ a < 10; the same value must be written 4.5 × 10⁵",
      "Because the exponent must be negative",
      "Because scientific notation allows any coefficient as long as the power of 10 is right",
    ],
    answer: "Because the coefficient 45 breaks the rule 1 ≤ a < 10; the same value must be written 4.5 × 10⁵",
  },
  paired: "Write 38,000 and 0.0061 in scientific notation -> 3.8 × 10⁴; 6.1 × 10⁻³.",
  faded:
    "\"5,200,000 = ____ × 10^___\" -> 5.2; 6",
};

export const G9U02L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Write 52,000 in scientific notation.",
    answer: "5.2 × 10⁴", accept: ["5.2 x 10^4", "5.2 × 10^4"],
    hints: [
      "Where must the decimal point sit so the coefficient is between 1 and 10?",
      "5.2 - now what power of 10 rebuilds 52,000 from 5.2?",
      "5.2 × 10,000 = 5.2 × 10⁴.",
    ],
    wrongFeedback:
      "Coefficient first: 5.2 (in [1, 10)). Then count: 52,000 = 5.2 × 10,000, and 10,000 = 10⁴.",
  },
  {
    n: 2, type: "short",
    question: "Write 0.0006 in scientific notation.",
    answer: "6 × 10⁻⁴", accept: ["6 x 10^-4", "6 × 10^-4"],
    hints: [
      "Jump the point right until you land in [1, 10) - how many jumps?",
      "Four jumps reach 6; numbers below 1 take negative exponents.",
      "6 × 10⁻⁴ - verify by 6 × 0.0001.",
    ],
    wrongFeedback:
      "The coefficient is 6 (from 0.0006, jump the point 4 places right to reach 6). Below 1 -> negative exponent: 6 × 10⁻⁴. Check: 6 × 0.0001 = 0.0006.",
  },
  {
    n: 3, type: "mc",
    question: "Which is 0.00000045 written in scientific notation?",
    choices: ["45 × 10⁻⁷", "4.5 × 10⁻⁷", "4.5 × 10⁷", "0.45 × 10⁻⁶"], answer: "4.5 × 10⁻⁷",
    hints: [
      "Eliminate by the coefficient rule first: which options break 1 ≤ a < 10?",
      "A (45) and D (0.45) break it; C has a positive exponent on a tiny number.",
      "One option survives both tests.",
    ],
    wrongFeedback:
      "B is the only option with a coefficient in [1, 10) AND the right value. A breaks the coefficient rule and also misses the value: 45 × 10⁻⁷ = 4.5 × 10⁻⁶. D has the right value but 0.45 < 1 breaks the rule. C has the wrong sign - this number is far below 1.",
  },
  {
    n: 4, type: "short",
    question: "Write 7.2 × 10⁶ in standard form.",
    answer: "7,200,000", accept: ["7200000"],
    hints: [
      "Positive exponent: which way does the point travel, and how far?",
      "Six places right from 7.2, filling zeros.",
      "7,200,000 - count the digits: 7 followed by 6 digits.",
    ],
    wrongFeedback:
      "Move the point 6 places right from 7.2, filling with zeros: 7.2 -> 7,200,000.",
  },
  {
    n: 5, type: "short",
    question: "The distance from Earth to the Sun is about 149,600,000 km. Write it in scientific notation.",
    answer: "1.496 × 10⁸ km", accept: ["1.496 × 10⁸", "1.496 x 10^8 km", "1.496 x 10^8"],
    hints: [
      "Slide the point until the coefficient sits in [1, 10): 1.496.",
      "Count the jumps from the end of 149,600,000.",
      "Eight jumps: × 10⁸.",
    ],
    wrongFeedback:
      "Keep all the significant digits in the coefficient: 1.496 (not 1.5 - the digits must reproduce the number). The point moved 8 places: × 10⁸.",
  },
  {
    n: 6, type: "short",
    question: "Write 9.03 × 10⁻⁵ in standard form.",
    answer: "0.0000903", accept: ["0.0000903"],
    hints: [
      "Negative exponent: the point travels left - how many places?",
      "Five places from 9.03, padding zeros in front.",
      "0.0000903 - the 903 arrives intact.",
    ],
    wrongFeedback:
      "Negative exponent: move the point 5 places LEFT from 9.03, padding with zeros: 0.0000903. Count the places after the point before the 9: four zeros, then 903.",
  },
  {
    n: 7, type: "mc",
    question: "Which number is the largest?",
    choices: ["3.1 × 10⁵", "2.9 × 10⁶", "9.9 × 10⁴", "1.0 × 10⁶"], answer: "2.9 × 10⁶",
    hints: [
      "Which exponent appears most? Start there.",
      "Two candidates share 10⁶; compare their coefficients.",
      "2.9 > 1.0 at the same magnitude settles it.",
    ],
    wrongFeedback:
      "Compare exponents first: the two 10⁶ numbers beat everything else. Between B (2.9) and D (1.0) with equal exponents, the bigger coefficient wins: 2.9 × 10⁶.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Kai writes 67 × 10³ and labels it \"scientific notation for 67,000.\" Find Kai's mistake and write 67,000 correctly in scientific notation.",
    answer: "6.7 × 10⁴", accept: ["6.7 x 10^4", "6.7 × 10⁴", "Mistake: the coefficient 67 violates 1 ≤ a < 10. The value is right, the form is not. Correct: 6.7 × 10⁴"],
    hints: [
      "State the coefficient rule out loud and test 67 against it.",
      "Slide Kai's point one place left; what must the exponent do to preserve the value?",
      "6.7 with exponent 4: 6.7 × 10⁴ = 67,000.",
    ],
    wrongFeedback:
      "Scientific notation is a FORM with a rule, not just 'digits times a power of 10.' Slide the point one more place: 67 -> 6.7, and the exponent grows by 1 to keep the value: 10³ -> 10⁴.",
  },
  {
    n: 9, type: "short",
    question: "A bacterium is about 0.0000025 m long. Write its length in scientific notation.",
    answer: "2.5 × 10⁻⁶ m", accept: ["2.5 × 10⁻⁶", "2.5 x 10^-6 m", "2.5 x 10^-6"],
    hints: [
      "Coefficient: jump the point right to the first nonzero digit's place - landing on 2.5.",
      "Count the jumps: six.",
      "Below 1 -> negative: 2.5 × 10⁻⁶.",
    ],
    wrongFeedback:
      "Coefficient 2.5; the point jumps 6 places right to get there, and the number is below 1, so the exponent is -6. Check: 2.5 × 0.000001 = 0.0000025.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Order from least to greatest: 5.4 × 10³, 48,000, 6.1 × 10⁴, 0.59 × 10⁵.",
    answer: "5.4 × 10³ (5,400) < 48,000 < 0.59 × 10⁵ (59,000) < 6.1 × 10⁴ (61,000)", accept: ["5.4 × 10³, 48,000, 0.59 × 10⁵, 6.1 × 10⁴", "5,400 < 48,000 < 59,000 < 61,000"],
    hints: [
      "Convert the odd one out first: what is 0.59 × 10⁵ in standard form?",
      "All four in standard form: 5,400; 48,000; 61,000; 59,000.",
      "Sort the standard forms, then write the answer in the original forms.",
    ],
    wrongFeedback:
      "Convert ALL four to standard form first: 5,400; 48,000; 61,000; and 0.59 × 10⁵ = 59,000 - the last one is NOT proper scientific notation, but it still converts, and it lands third, not last.",
  },
];
