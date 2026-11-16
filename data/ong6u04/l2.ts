// Lesson ONG6U04 L2 - ON G6 B2.8 (division of three-digit whole numbers by
// decimal tenths) and B2.10 (divide whole numbers by proper fractions).
import type { PracticeItem } from "../u04";
import type { ONG6U04LessonData } from "./index";

export const ONG6U04L2_GOAL =
  "I can divide a three-digit whole number by a decimal tenth, and divide a whole number by a proper fraction.";

export const ONG6U04L2_VOCAB = [
  { term: "Decimal tenth divisor", def: "a divisor with one decimal place, such as 0.4 or 0.7. Multiply the divisor and the dividend by 10 to make the divisor a whole number - the quotient does not change." },
  { term: "Proper fraction", def: "a fraction whose numerator is smaller than its denominator, such as 1/3 or 2/5. Its value is less than 1." },
  { term: "Dividing by a fraction", def: "dividing by a fraction asks: how many of those fractional parts fit into the whole? Dividing by 1/4 gives 4 times as many parts, so the answer is larger than the whole number you started with." },
  { term: "Quotient", def: "the answer to a division. When the divisor is less than 1, the quotient is greater than the dividend." },
];

export const ONG6U04L2_TEACHING: ONG6U04LessonData["teaching"] = {
  workedExample:
    "Part A - decimal tenths: compute 252 / 0.6. Multiply both numbers by 10 so the divisor becomes whole: 2520 / 6. Now divide: 6 x 400 = 2400, remainder 120, and 6 x 20 = 120, so 2520 / 6 = 420. So 252 / 0.6 = 420. Part B - proper fractions: compute 6 / (1/3). This asks how many thirds fit into 6 wholes. Each whole holds 3 thirds, so 6 wholes hold 6 x 3 = 18 thirds: 6 / (1/3) = 18. Both methods work because scaling a division (or counting equal parts) does not change how many parts fit.",
  selfExplanation: {
    prompt: "In 252 / 0.6, why can you rewrite the question as 2520 / 6 without changing the answer?",
    choices: [
      "Because multiplying both numbers by 10 scales the numerator and denominator by the same amount, so the value stays the same",
      "Because 0.6 and 6 are really the same number, just written in two different ways",
      "Because the answers to every division question are always rounded to the nearest ten before they can be checked or shared",
    ],
    answer: "Because multiplying both numbers by 10 scales the numerator and denominator by the same amount, so the value stays the same",
  },
  paired:
    "Compute 8 / (1/4). -> Each whole holds 4 quarters, so 8 wholes hold 8 x 4 = 32 quarters. 8 / (1/4) = 32.",
  faded:
    "Compute 195 / 0.5. Multiply both numbers by 10: 1950 / 5 = ___. -> 390",
};

export const ONG6U04L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Compute: 120 / 0.4",
    choices: ["30", "300", "48"],
    answer: "300",
    hints: [
      "Multiply both numbers by 10 first.",
      "1200 / 4 = ?",
      "120 / 0.4 = 300. Check: 300 x 0.4 = 120.",
    ],
    wrongFeedback: "Multiply both numbers by 10: 1200 / 4 = 300. Dividing by a number less than 1 gives a quotient larger than 120.",
  },
  {
    n: 2, type: "short",
    question: "Compute: 6 / (1/4)",
    answer: "24", accept: ["24 quarters", "twenty-four"],
    hints: [
      "How many quarters fit in one whole? Then multiply by 6.",
      "Each whole holds 4 quarters.",
      "6 x 4 = 24.",
    ],
    wrongFeedback: "Each whole contains 4 quarters, so 6 wholes contain 6 x 4 = 24 quarters: 6 / (1/4) = 24.",
  },
  {
    n: 3, type: "short",
    question: "A rope in Hamilton is 147 m long and is cut into pieces of 0.7 m. How many pieces are there?",
    answer: "210", accept: ["210 pieces", "two hundred ten"],
    hints: [
      "Compute 147 / 0.7. Multiply both numbers by 10 first.",
      "1470 / 7 = ?",
      "147 / 0.7 = 210 pieces.",
    ],
    wrongFeedback: "Multiply both numbers by 10: 1470 / 7 = 210. So there are 210 pieces. Check: 210 x 0.7 = 147.",
  },
  {
    n: 4, type: "mc",
    question: "Compute: 9 / (1/3)",
    choices: ["3", "27", "12"],
    answer: "27",
    hints: [
      "How many thirds fit in one whole?",
      "Each whole holds 3 thirds, and there are 9 wholes.",
      "9 x 3 = 27.",
    ],
    wrongFeedback: "Each whole holds 3 thirds, so 9 wholes hold 9 x 3 = 27 thirds: 9 / (1/3) = 27.",
  },
  {
    n: 5, type: "short",
    question: "Compute: 8 / (2/3)",
    answer: "12", accept: ["12 servings", "twelve"],
    hints: [
      "First find how many thirds are in 8, then group them in pairs.",
      "8 wholes hold 24 thirds. Groups of 2 thirds: 24 / 2.",
      "8 / (2/3) = 12.",
    ],
    wrongFeedback: "8 wholes hold 8 x 3 = 24 thirds. Grouping the thirds into groups of 2 gives 24 / 2 = 12 groups, so 8 / (2/3) = 12.",
  },
  {
    n: 6, type: "mc",
    question: "Compute: 315 / 0.5",
    choices: ["63", "157.5", "630"],
    answer: "630",
    hints: [
      "Dividing by 0.5 is the same as counting halves - the answer is bigger than 315.",
      "Multiply both numbers by 10: 3150 / 5.",
      "315 / 0.5 = 630.",
    ],
    wrongFeedback: "Multiply both numbers by 10: 3150 / 5 = 630. Check: 630 x 0.5 = 315.",
  },
  {
    n: 7, type: "short",
    question: "Compute: 9 / (3/4)",
    answer: "12", accept: ["12 pieces", "twelve"],
    hints: [
      "9 wholes hold how many quarters? Then group by 3.",
      "9 x 4 = 36 quarters. Groups of 3 quarters: 36 / 3.",
      "9 / (3/4) = 12.",
    ],
    wrongFeedback: "9 wholes hold 9 x 4 = 36 quarters. Grouping into groups of 3 quarters (each group is 3/4) gives 36 / 3 = 12, so 9 / (3/4) = 12.",
  },
  {
    n: 8, type: "short",
    question: "Compute: 186 / 0.3",
    answer: "620", accept: ["620 pieces", "six hundred twenty"],
    gate: true, gateLabel: "Gate - computed value",
    hints: [
      "Multiply both numbers by 10 first.",
      "1860 / 3 = ?",
      "186 / 0.3 = 620.",
    ],
    wrongFeedback: "Multiply both numbers by 10: 1860 / 3 = 620. Check: 620 x 0.3 = 186.",
  },
  {
    n: 9, type: "short",
    question: "A baker in Ottawa has 12 kg of flour and uses 2/5 kg per batch. How many batches can she make? Compute 12 / (2/5).",
    answer: "30", accept: ["30 batches", "thirty"],
    hints: [
      "12 wholes hold how many fifths? Then group by 2.",
      "12 x 5 = 60 fifths. Groups of 2 fifths: 60 / 2.",
      "12 / (2/5) = 30 batches.",
    ],
    wrongFeedback: "12 wholes hold 12 x 5 = 60 fifths. Grouping into groups of 2 fifths gives 60 / 2 = 30, so she can make 30 batches.",
  },
  {
    n: 10, type: "short",
    question: "(a) Compute: 240 / 0.8. (b) Compute: 10 / (1/5).",
    answer: "(a) 300 (b) 50", accept: ["300; 50", "300 and 50", "(a) 300 (b) 50"],
    gate: true, gateLabel: "Gate - must-pass",
    hints: [
      "(a) Multiply both numbers by 10: 2400 / 8. (b) Each whole holds 5 fifths.",
      "(a) 2400 / 8 = 300. (b) 10 x 5 = 50.",
      "(a) 300. (b) 50.",
    ],
    wrongFeedback: "(a) Multiply both numbers by 10: 2400 / 8 = 300. (b) Each whole holds 5 fifths, so 10 wholes hold 10 x 5 = 50 fifths: (a) 300 and (b) 50.",
  },
];
