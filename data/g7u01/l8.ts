// Lesson G7U01 L8 - transcribed from curriculum/content/G7U01-L8-ordering-clinic.md
import type { PracticeItem } from "../u04";

export const G7U01L8_GOAL =
  "I can order long mixed lists of fractions, decimals and whole numbers quickly and accurately - choosing the fastest strategy per item, and catching the standard traps: padding, repeating decimals, and conversions in disguise.";

export const G7U01L8_VOCAB = [
  { term: "Strategy", def: "a chosen plan of attack: benchmarks for rough sorting, conversion for exact order. Picking the strategy is part of the skill." },
  { term: "Trap pair", def: "two numbers designed to fool a shortcut: 0.8 and 5/6 look alike but are not equal." },
  { term: "Disguised number", def: "a value written in an unexpected form, like 6/5 hiding the decimal 1.2." },
];

export const G7U01L8_TEACHING = {
  workedExample:
    "Order from least to greatest: 0.4, 5/8, 1.1, 0.95, 3/5. Step 1 (zones): Benchmarks 1/2 and 1 split the list. Below 1/2: 0.4. Between 1/2 and 1: 5/8, 0.95, 3/5. Above 1: 1.1. Step 2 (convert inside the busy zone): 5/8 = 0.625; 3/5 = 0.6. Zone order: 0.6 (3/5) < 0.625 (5/8) < 0.95. Step 3 (assemble): 0.4 < 3/5 < 5/8 < 0.95 < 1.1. Say it plainly: never convert all five numbers. Zones first - most numbers place themselves - then spend your conversion work only where numbers are crowded.",
  selfExplanation: {
    prompt: "Why not just convert everything to decimals immediately?",
    choices: [
      "Converting is always wrong",
      "Zone-sorting places most numbers for free, so conversion effort goes only to crowded zones - faster and fewer slip-ups",
    ],
    answer: "Zone-sorting places most numbers for free, so conversion effort goes only to crowded zones - faster and fewer slip-ups",
  },
  paired: "Order from least to greatest: 0.3, 2/5, 0.55, 4/5 -> 0.3 < 2/5 < 0.55 < 4/5",
  faded:
    "\"Order: 1.4, 7/5, 1.35. First convert: 7/5 = 1.4 exactly - a tie, two forms of one number. So the order is 1.35 < ___ = ___\" -> 1.4; 7/5 (ties are real answers: equal numbers share a rank)",
};

export const G7U01L8_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Order from least to greatest: 0.7, 2/3, 0.75.",
    answer: "2/3 < 0.7 < 0.75", accept: ["2/3, 0.7, 0.75"],
    hints: [
      "One fraction to convert - use the thirds family.",
      "2/3 = 0.666...; compare with 0.700 and 0.750.",
      "0.666... < 0.700 < 0.750, so 2/3 is the smallest.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Which is greater: 0.125 or 1/9?",
    answer: "0.125", accept: ["0.125 - since 1/9 = 0.111..., which is less than 0.125"],
    hints: [
      "Convert the fraction - which family is 1/9 in?",
      "Ninths: 1/9 = 0.111... Pad the other: 0.125. Compare hundredths: 1 vs 2.",
      "0.111... < 0.125, so 0.125 is greater - the \"rounder\" number wins this time.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "Which is the SMALLEST?",
    choices: ["0.505", "1/2", "0.55", "5/9"], answer: "1/2",
    hints: [
      "Convert the fractions to decimals: 1/2 and 5/9.",
      "1/2 = 0.500; 5/9 = 0.555... Now four decimals: 0.505, 0.500, 0.550, 0.556.",
      "The smallest is 0.500 - 1/2. (0.505 is the digit-count trap: 505 thousandths > 500 thousandths.)",
    ],
  },
  {
    n: 4, type: "short",
    question: "Order from least to greatest: 3.07, 3.7, 3.007, 3.77.",
    answer: "3.007 < 3.07 < 3.7 < 3.77", accept: ["3.007, 3.07, 3.7, 3.77"],
    hints: [
      "All share the whole part 3 - the fight is in the decimal parts. Pad them all.",
      "As thousandths past the point: 3.007 has 7, 3.07 has 70, 3.7 has 700, 3.77 has 770 - compare carefully by place value.",
      "Thousandths counts: 3.007 (7) < 3.07 (70) < 3.7 (700) < 3.77 (770).",
    ],
  },
  {
    n: 5, type: "short",
    question: "Three long jumpers record 4.85 m, 4 4/5 m and 4.58 m. Rank them 1st, 2nd, 3rd (longest jump wins).",
    answer: "1st: 4.85 m; 2nd: 4 4/5 m (4.8 m); 3rd: 4.58 m", accept: ["4.85 m, 4 4/5 m, 4.58 m", "4.85, 4.8, 4.58"],
    hints: [
      "One jump is disguised as a fraction - convert it.",
      "4 4/5 = 4.8 = 4.80. Now: 4.85, 4.80, 4.58.",
      "Greatest first: 4.85 > 4.80 > 4.58.",
    ],
  },
  {
    n: 6, type: "short",
    question: "Write < or > to make it true: 7/12 ___ 0.6.",
    answer: "<", accept: ["7/12 < 0.6"],
    hints: [
      "Convert 7/12 by division, or benchmark it: is 7/12 above or below 0.6 = 3/5?",
      "Divide: 7 / 12 = 0.5833... Compare with 0.600.",
      "0.5833... < 0.600, so the sign is <.",
    ],
  },
  {
    n: 7, type: "short",
    question: "Name a decimal that lies between 5/8 and 0.7. (Any correct value earns the mark.)",
    answer: "0.65", accept: ["0.63", "0.64", "0.66", "0.67", "0.68", "0.69"],
    hints: [
      "Convert the fraction to find the true left wall.",
      "5/8 = 0.625. You need a number > 0.625 and < 0.7 - thousandths give you room.",
      "0.65 sits inside (0.625, 0.7). Valid.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Lena needs to compare 3/4 and 0.5. She writes: \"3/4 = 0.34, and 0.34 < 0.5, so 3/4 < 0.5.\" Find Lena's mistake and give the correct comparison.",
    answer: "3/4 > 0.5", accept: ["Lena built her decimal from the fraction's digits in order (3 then 4) instead of converting. 3/4 = 75/100 = 0.75, and 0.75 > 0.5 - the correct comparison is 3/4 > 0.5.", "3/4 is greater"],
    hints: [
      "Sanity-check with a benchmark first: is 3/4 above or below 1/2?",
      "3/4 > 1/2 = 0.5 already contradicts Lena. Now find her slip: compare 0.34 with the true conversion 3 / 4.",
      "3/4 = 0.75. Lena stitched the digits 3 and 4 into a decimal - digits are not a conversion. Correct: 3/4 > 0.5.",
    ],
    wrongFeedback:
      "A fraction's digits are not a decimal. Convert properly: scale to hundredths or divide. 3/4 = 0.75 - and a benchmark check (3/4 > 1/2) would have caught the error instantly.",
  },
  {
    n: 9, type: "short",
    question: "Order from least to greatest: 5/6, 0.83, 0.803, 0.8.",
    answer: "0.8 < 0.803 < 0.83 < 5/6", accept: ["0.8, 0.803, 0.83, 5/6"],
    hints: [
      "Convert the fraction - sixths family. Everything will live between 0.80 and 0.84.",
      "5/6 = 0.8333... Pad the rest to thousandths: 0.800, 0.803, 0.830.",
      "0.800 < 0.803 < 0.830 < 0.833... - the repeating decimal takes the top spot.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Order from least to greatest: 0.6, 2/3, 0.67, 7/10.",
    answer: "0.6 < 2/3 < 0.67 < 7/10", accept: ["0.6, 2/3, 0.67, 7/10"],
    hints: [
      "Convert both fractions. One repeats - expand it to thousandths before placing it.",
      "2/3 = 0.666...; 7/10 = 0.7. List: 0.600, 0.666..., 0.670, 0.700.",
      "The repeating 0.666... slips in just below 0.670 - that gap of 0.004 is the whole question. Order: 0.6, 2/3, 0.67, 7/10.",
    ],
    wrongFeedback:
      "0.67 is a rounding of 2/3, not 2/3. 2/3 = 0.666..., which is LESS than 0.67. Expand repeating decimals to thousandths before you rank them.",
  },
];
