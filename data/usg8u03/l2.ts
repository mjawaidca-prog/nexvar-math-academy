// Lesson USG8U03 L2 - CCSS 8.EE.A.4 (adding and subtracting in scientific
// notation by aligning powers of 10; measurement units; calculator E notation)
import type { PracticeItem } from "../u04";
import type { USG8U03LessonData } from "./index";

export const USG8U03L2_GOAL =
  "I can add and subtract numbers in scientific notation by rewriting them with the same power of 10 first, and move between scientific notation, ordinary numbers, appropriate units, and calculator E notation.";

export const USG8U03L2_VOCAB = [
  { term: "Aligning powers", def: "rewriting one number so both share the same power of 10 before adding or subtracting: 2.5 x 10^5 becomes 0.25 x 10^6 so it can join 3.5 x 10^6." },
  { term: "E notation", def: "the calculator display form: 4.7E8 means 4.7 x 10^8. The E replaces 'x 10^'." },
  { term: "Order of magnitude", def: "the power of 10 a number sits at - used to compare sizes: 10^9 is one order of magnitude (10 times) bigger than 10^8." },
  { term: "Appropriate unit", def: "choosing a unit that fits the size: a cell's mass in grams with a negative exponent, a distance in meters with a large positive one." },
];

export const USG8U03L2_TEACHING: USG8U03LessonData["teaching"] = {
  workedExample:
    "Add: 3.5 x 10^6 + 2.5 x 10^5. You CANNOT just add the coefficients - the powers differ, like trying to add dollars and dimes without converting. First ALIGN the powers: rewrite the smaller number with 10^6: 2.5 x 10^5 = 0.25 x 10^6 (power up by 1, coefficient divided by 10). Now add coefficients: 3.5 + 0.25 = 3.75, keeping 10^6: the sum is 3.75 x 10^6. Subtraction works the same way: 6 x 10^4 - 5 x 10^3: rewrite 5 x 10^3 = 0.5 x 10^4, then 6 - 0.5 = 5.5, giving 5.5 x 10^4. Last, E notation: a calculator showing 4.7E8 means 4.7 x 10^8 - the E stands in for 'x 10^'.",
  selfExplanation: {
    prompt: "Before adding 4 x 10^5 + 3 x 10^4, the necessary first step is to:",
    choices: [
      "Add the exponents 5 and 4",
      "Rewrite 3 x 10^4 as 0.3 x 10^5 so the powers match",
      "Multiply the coefficients 4 and 3",
    ],
    answer: "Rewrite 3 x 10^4 as 0.3 x 10^5 so the powers match",
  },
  paired:
    "Compute 5 x 10^7 + 2 x 10^6. -> Align: 2 x 10^6 = 0.2 x 10^7. Add: 5 + 0.2 = 5.2. Sum: 5.2 x 10^7.",
  faded:
    "\"9 x 10^5 - 4 x 10^4: rewrite 4 x 10^4 as ___ x 10^5; then 9 - ___ = ___; difference ___ x 10^5.\" -> 0.4; 0.4; 8.6; 8.6",
};

export const USG8U03L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Compute 4.2 x 10^5 + 2.8 x 10^5. Give the answer in scientific notation.",
    answer: "7 x 10^5", accept: ["7x10^5", "700000", "700,000"],
    hints: [
      "The powers already match (both 10^5), so no aligning is needed.",
      "Add the coefficients: 4.2 + 2.8.",
      "Keep the power 10^5.",
    ],
    wrongFeedback: "Same power, so add coefficients: 4.2 + 2.8 = 7. Sum: 7 x 10^5. (The exponent does NOT change when adding.)",
  },
  {
    n: 2, type: "short",
    question: "Compute 5.5 x 10^6 - 5 x 10^5. Give the answer in scientific notation.",
    answer: "5 x 10^6", accept: ["5x10^6", "5000000", "5,000,000"],
    hints: [
      "Align the powers: rewrite 5 x 10^5 with 10^6.",
      "5 x 10^5 = 0.5 x 10^6.",
      "Subtract: 5.5 - 0.5.",
    ],
    wrongFeedback: "5 x 10^5 = 0.5 x 10^6, so 5.5 - 0.5 = 5. Difference: 5 x 10^6.",
  },
  {
    n: 3, type: "mc",
    question: "A calculator displays 6.3E4. This means:",
    choices: ["6.3 x 4", "63,000", "6.3 + 10^4", "0.00063"], answer: "63,000",
    hints: [
      "E4 means 'x 10^4'.",
      "6.3 x 10^4 moves the decimal 4 places right.",
      "6.3 -> 63 -> 630 -> ...",
    ],
    wrongFeedback: "6.3E4 = 6.3 x 10^4 = 63,000.",
  },
  {
    n: 4, type: "short",
    question: "Compute 2.4 x 10^8 + 6 x 10^7. Give the answer in scientific notation.",
    answer: "3 x 10^8", accept: ["3x10^8", "300000000", "300,000,000"],
    hints: [
      "Align: rewrite 6 x 10^7 with 10^8.",
      "6 x 10^7 = 0.6 x 10^8.",
      "Add: 2.4 + 0.6.",
    ],
    wrongFeedback: "6 x 10^7 = 0.6 x 10^8, so 2.4 + 0.6 = 3. Sum: 3 x 10^8.",
  },
  {
    n: 5, type: "short",
    question: "Compute 9 x 10^4 - 3 x 10^3. Give the answer in scientific notation.",
    answer: "8.7 x 10^4", accept: ["8.7x10^4", "87000", "87,000"],
    hints: [
      "Align: rewrite 3 x 10^3 with 10^4.",
      "3 x 10^3 = 0.3 x 10^4.",
      "Subtract: 9 - 0.3.",
    ],
    wrongFeedback: "3 x 10^3 = 0.3 x 10^4, so 9 - 0.3 = 8.7. Difference: 8.7 x 10^4.",
  },
  {
    n: 6, type: "mc",
    question: "A speck of dust has mass 1.5 x 10^-3 grams. As an ordinary number, that is:",
    choices: ["0.0015 g", "0.15 g", "1,500 g", "-1,500 g"], answer: "0.0015 g",
    hints: [
      "A negative exponent means a small number: move the decimal LEFT.",
      "10^-3 moves the decimal 3 places left.",
      "1.5 -> 0.15 -> 0.015 -> ...",
    ],
    wrongFeedback: "1.5 x 10^-3 = 0.0015 g - the decimal moves 3 places left. Negative exponents give small numbers, not negative numbers.",
  },
  {
    n: 7, type: "short",
    question: "A blue whale's mass is about 1.8 x 10^5 kg and an elephant's is about 6 x 10^3 kg. How many times heavier is the whale? (Divide the masses.)",
    answer: "30 times heavier", accept: ["30", "30 times", "3 x 10^1"],
    hints: [
      "Divide the masses: (1.8 x 10^5) / (6 x 10^3).",
      "Coefficients: 1.8 / 6 = 0.3. Exponents: 5 - 3 = 2.",
      "0.3 x 10^2 = 30.",
    ],
    wrongFeedback: "(1.8 x 10^5) / (6 x 10^3) = 0.3 x 10^2 = 30. The whale is about 30 times heavier.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Leo computes 4 x 10^5 + 2 x 10^3 by adding coefficients AND exponents: '4 + 2 = 6 and 5 + 3 = 8, so 6 x 10^8.' Find Leo's double mistake: what is the correct sum?",
    answer: "4.02 x 10^5", accept: ["4.02x10^5", "402000", "402,000"],
    hints: [
      "Exponents are never added in an addition problem.",
      "Align the powers: 2 x 10^3 = 0.02 x 10^5.",
      "Now add coefficients: 4 + 0.02.",
    ],
    wrongFeedback:
      "Two mistakes: exponents are not added when adding numbers, and coefficients can only be added after aligning powers. 2 x 10^3 = 0.02 x 10^5, so the sum is (4 + 0.02) x 10^5 = 4.02 x 10^5 (= 402,000). Leo's 6 x 10^8 is about 1,500 times too big.",
  },
  {
    n: 9, type: "short",
    question: "Light travels at 3 x 10^8 meters per second. How far does it travel in 2 seconds? Give the answer in scientific notation.",
    answer: "6 x 10^8 meters", accept: ["6x10^8", "6 x 10^8 m", "600000000", "600,000,000"],
    hints: [
      "Distance = speed x time: (3 x 10^8) x 2.",
      "Multiply the coefficient by 2; the power stays.",
      "3 x 2 = 6, power 10^8.",
    ],
    wrongFeedback: "(3 x 10^8) x 2 = 6 x 10^8 meters in 2 seconds.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Compute 1.5 x 10^7 + 5 x 10^6 in scientific notation. (b) A calculator displays the sum as 2E7. Is that the same number? Answer yes or no.",
    answer: "(a) 2 x 10^7 (b) Yes", accept: ["2 x 10^7; yes", "2x10^7; yes", "(a) 2 x 10^7. (b) Yes."],
    hints: [
      "For (a): align - 5 x 10^6 = 0.5 x 10^7.",
      "Add: 1.5 + 0.5.",
      "For (b): E7 means x 10^7.",
    ],
    wrongFeedback:
      "(a) 5 x 10^6 = 0.5 x 10^7, so the sum is (1.5 + 0.5) x 10^7 = 2 x 10^7. (b) Yes: 2E7 is calculator notation for exactly 2 x 10^7.",
  },
];
