// Lesson F4 — transcribed from curriculum/content/U04-F4-related-denominators.md
import type { PracticeItem } from "../u04";

export const F4_GOAL =
  "I can rewrite two fractions so both use the same denominator — first by finding the relating factor when one denominator is a multiple of the other, and with the product of the denominators when they are not related.";

export const F4_VOCAB = [
  { term: "Common denominator", def: "the same denominator used by two fractions, so both count parts of the same size." },
  { term: "Related denominators", def: "denominators where one is a multiple of the other, like 3 and 6." },
  { term: "Relating factor", def: "the number you multiply the smaller denominator by to reach the larger one." },
  { term: "Multiple", def: "the result of multiplying a number by a whole number: multiples of 3 are 3, 6, 9, 12, …" },
];

export const F4_TEACHING = {
  workedExample:
    "Rewrite 2/3 and 5/6 with a common denominator. Step 1: Are the denominators related? 6 is a multiple of 3 — yes. Step 2: The relating factor is 6 ÷ 3 = 2. Step 3: Scale 2/3 by 2: 2/3 = 4/6. The other fraction already uses sixths: 5/6 stays 5/6. Result: 4/6 and 5/6. Nothing was added — both fractions now count parts of the same size. Model: a bar in thirds with 2 shaded, redrawn in sixths with 4 shaded, beside the sixths bar with 5 shaded, and a 0–2 number line in sixths showing both points, 4/6 and 5/6.",
  selfExplanation: {
    prompt: "Why did only one fraction need a new name?",
    choices: [
      "The other fraction already counted sixths, the target size",
      "One fraction is always left alone as a rule",
    ],
    answer: "The other fraction already counted sixths, the target size",
  },
  paired: "Rewrite 3/4 and 7/8 with a common denominator. → 6/8 and 7/8 (relating factor 2)",
  faded: "“Rewrite 5/6 and 11/12: 12 is a multiple of 6, the relating factor is 2, so 5/6 = ___/12 and 11/12 stays.” → 10/12",
};

export const F4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Rewrite 1/3 and 5/6 with a common denominator.",
    answer: "2/6 and 5/6", accept: ["2/6, 5/6"],
    hints: [
      "Are 3 and 6 related? Which one is the multiple?",
      "On the bar, thirds redrawn as sixths: each third becomes 2 sixths. The relating factor is 2.",
      "Scale 1/3 by 2: 2/6. 5/6 already uses sixths.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Rewrite 3/5 and 7/10 with a common denominator.",
    answer: "6/10 and 7/10", accept: ["6/10, 7/10"],
    hints: [
      "Is 10 a multiple of 5? What is the relating factor?",
      "Fifths redrawn as tenths on the bar: 3 fifths become 6 tenths.",
      "Scale 3/5 by 2: 6/10. 7/10 stays.",
    ],
  },
  {
    n: 3, type: "short",
    question: "The common denominator is 24. Rewrite 5/6 and 3/8 with denominator 24.",
    answer: "20/24 and 9/24", accept: ["20/24, 9/24"],
    hints: [
      "What factor turns 6 into 24? What factor turns 8 into 24?",
      "Scale each fraction by its own factor — the point on the line does not move.",
      "5/6 scaled by 4 is 20/24; 3/8 scaled by 3 is 9/24.",
    ],
  },
  {
    n: 4, type: "mc",
    question: "Which is the correct rewrite of 2/7 with denominator 21?",
    choices: ["6/21", "5/21", "2/21", "9/21"], answer: "6/21",
    hints: [
      "What factor turns 7 into 21?",
      "The numerator must be scaled by the same factor, 3.",
      "2 × 3 = 6, so 2/7 = 6/21.",
    ],
  },
  {
    n: 5, type: "mc",
    question: "Which pair correctly rewrites 1/2 and 1/3 with a common denominator?",
    choices: ["1/6 and 1/6", "3/6 and 2/6", "2/6 and 3/6", "3/6 and 3/6"], answer: "3/6 and 2/6",
    hints: [
      "2 and 3 are not related. What does the product method give?",
      "Product 6: scale 1/2 by 3 and 1/3 by 2. Watch which fraction gets which factor.",
      "1/2 = 3/6 and 1/3 = 2/6.",
    ],
  },
  {
    n: 6, type: "short",
    question: "Two ribbon pieces are measured as 3/4 m and 5/8 m. Rewrite both lengths in eighths, ready to work with.",
    answer: "6/8 m and 5/8 m", accept: ["6/8 and 5/8", "6/8, 5/8"],
    hints: [
      "Are 4 and 8 related? What is the relating factor?",
      "On the bar, quarters redrawn as eighths: each quarter becomes 2 eighths.",
      "Scale 3/4 by 2: 6/8. 5/8 already uses eighths.",
    ],
  },
  {
    n: 7, type: "short",
    question: "A recipe uses 2/3 of a litre of milk and 5/6 of a litre of water. Rewrite both amounts in sixths.",
    answer: "4/6 of a litre and 5/6 of a litre", accept: ["4/6 and 5/6", "4/6 L and 5/6 L", "4/6, 5/6"],
    hints: [
      "Which denominator is the multiple?",
      "Thirds redrawn as sixths on the bar: 2 thirds become 4 sixths.",
      "Scale 2/3 by 2: 4/6. 5/6 stays.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate — error analysis",
    question:
      "Ben rewrites 3/4 with denominator 12 and writes 3/4 = 3/12. He says: “I multiplied the denominator by 3, so the job is done.” Find Ben's mistake and write the correct fraction.",
    answer: "9/12", accept: ["3/4 = 9/12", "Ben scaled only the denominator; 3/4 = 9/12"],
    hints: [
      "What did Ben change, and what did he leave alone?",
      "Check the line: 3/12 is a much smaller point than 3/4, so the value changed.",
      "Scale the numerator by 3 as well: 3 × 3 = 9, giving 9/12.",
    ],
    wrongFeedback:
      "You changed only the denominator. The parts got smaller but you kept the same count, so the amount shrank. Both numbers must be scaled together.",
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate — related denominators past 1",
    question: "Rewrite 9/8 and 3/4 with a common denominator.",
    answer: "9/8 and 6/8", accept: ["9/8, 6/8"],
    hints: [
      "Are 8 and 4 related? Which fraction already counts eighths?",
      "On the line, both points are past 1. Quarters redrawn as eighths: 3 quarters become 6 eighths.",
      "Scale 3/4 by 2: 6/8. 9/8 stays.",
    ],
  },
  {
    n: 10, type: "short",
    question: "Rewrite 3/8 and 2/5 using the product of the denominators.",
    answer: "15/40 and 16/40", accept: ["15/40, 16/40"],
    hints: [
      "Are 8 and 5 related? If not, what denominator does the product method give?",
      "Product: 8 × 5 = 40. Scale 3/8 by 5 and 2/5 by 8.",
      "3/8 = 15/40 and 2/5 = 16/40.",
    ],
  },
];
