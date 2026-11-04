// F10 — Unit Fractions and Fraction of a Quantity
// Transcribed from curriculum/content/U04-F10-unit-fractions-and-of-a-quantity.md (outcome AB-MAT6-N7)

import type { PracticeItem } from "../u04";

export const F10_GOAL =
  "I can multiply by a unit fraction by dividing. I can find a fraction of a quantity. I can split a quantity into equal groups, then take the groups I need.";

export const F10_VOCAB = [
  { term: "Unit fraction", def: "a fraction with numerator 1, like 1/4 or 1/7. It names one equal part." },
  { term: "Quantity", def: "an amount you can count or measure, like 24 counters or 30 litres." },
  { term: "Fraction of a quantity", def: "a part of that amount, like 3/4 of 24 counters." },
];

export const F10_TEACHING = {
  workedExample:
    "6 × 1/3. Repeated addition: 1/3 + 1/3 + 1/3 + 1/3 + 1/3 + 1/3 = 6/3 = 2. Six jumps of 1/3 land exactly on 2, a whole number. Notice the twin: 6 ÷ 3 = 2. Multiplying by 1/3 gives the same answer as dividing by 3. Rule: multiplying by a unit fraction 1/d is the same as dividing by d. Model both ways: a bar of 6 thirds shaded whole (6/3 = 2 wholes), AND the jumps on the 0–2 number line landing on 2.",
  selfExplanation: {
    prompt: "Why does 6 × 1/3 equal 6 ÷ 3?",
    choices: [
      "Because 1/3 of 6 splits 6 into 3 equal groups, and one group is the share",
      "Because 3 is a factor of 6",
      "Because fractions and division are the same operation",
    ],
    answer: "Because 1/3 of 6 splits 6 into 3 equal groups, and one group is the share",
  },
  paired: "8 × 1/4 → 8/4 = 2, and 8 ÷ 4 = 2. Same answer.",
  faded:
    "9 × 1/3 = 9/3 = ___ , and the matching division is 9 ÷ ___ . Finish both steps. → 3; 3",
};

export const F10_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "4 × 1/7 = ___",
    answer: "4/7",
    hints: [
      "How many sevenths are added in all?",
      "Four jumps of 1/7 on a line in sevenths.",
      "1/7 + 1/7 + 1/7 + 1/7 = 4/7.",
    ],
  },
  {
    n: 2, type: "short",
    question: "10 × 1/5 = ___",
    answer: "2", accept: ["10/5", "10/5 = 2"],
    hints: [
      "Can ten fifths make whole numbers?",
      "Ten jumps of 1/5 on a 0–2 line pass 1 and land on 2.",
      "10 × 1/5 = 10/5 = 2 — the same as 10 ÷ 5.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "12 × 1/4 gives the same answer as which calculation?",
    choices: ["12 ÷ 4", "4 ÷ 12", "12 × 4", "12 − 4"], answer: "12 ÷ 4",
    hints: [
      "What does multiplying by a unit fraction do to the natural number?",
      "One quarter of 12 splits 12 into 4 equal groups.",
      "12 × 1/4 = 12 ÷ 4 = 3.",
    ],
  },
  {
    n: 4, type: "short",
    question: "A class has 28 students. 1/4 of the students ride the bus. How many students ride the bus?",
    answer: "7 students", accept: ["7"],
    hints: [
      "What is the quantity, and into how many equal groups does 1/4 split it?",
      "Draw 28 counters in 4 equal groups and count one group.",
      "28 × 1/4 = 28 ÷ 4 = 7 students.",
    ],
  },
  {
    n: 5, type: "short",
    question: "1/3 of 21 = ___",
    answer: "7",
    hints: [
      "A unit fraction takes one equal group — how many groups does 1/3 make?",
      "Split 21 into 3 equal groups on a bar.",
      "21 ÷ 3 = 7.",
    ],
  },
  {
    n: 6, type: "short",
    question: "3/5 of 20 = ___",
    answer: "12",
    hints: [
      "Divide first or multiply first — which finds one equal group?",
      "Split 20 into 5 groups of 4, then circle 3 groups.",
      "20 ÷ 5 = 4, and 3 × 4 = 12.",
    ],
  },
  {
    n: 7, type: "mc",
    question: "2/3 of 24 =",
    choices: ["8", "16", "36", "12"], answer: "16",
    hints: [
      "How big is one third of 24?",
      "Three groups of 8 make 24; the question asks for two of those groups.",
      "24 ÷ 3 = 8, and 2 × 8 = 16.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate — error analysis",
    question:
      "Sam says: “3/4 of 20 = 60, because 20 × 3 = 60.” Find Sam's mistake and write the correct answer.",
    answer: "15", accept: ["3/4 of 20 = 15"],
    hints: [
      "Did Sam ever find the size of one quarter of 20?",
      "Draw 20 in 4 equal groups — each group is 5, not 20.",
      "One quarter is 5, so three quarters is 3 × 5 = 15.",
    ],
    wrongFeedback:
      "You multiplied by 3 but never made the 4 equal groups. First split the quantity by the denominator. Then take the groups.",
  },
  {
    n: 9, type: "short",
    question: "A tank holds 30 litres of water. The tank is 4/5 full. How many litres of water are in the tank?",
    answer: "24 litres", accept: ["24", "24 L"],
    hints: [
      "Into how many equal groups does the denominator split 30?",
      "Mark a 0-to-30 line in fifths: 6, 12, 18, 24, 30.",
      "30 ÷ 5 = 6, and 4 × 6 = 24 litres.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate — fraction of a quantity",
    question: "A baker has 18 kg of flour. She uses 5/6 of the flour. How many kilograms does she use?",
    answer: "15 kg", accept: ["15", "15 kilograms"],
    hints: [
      "What is one sixth of 18? Find that first.",
      "Split 18 into 6 equal groups of 3 and count 5 groups.",
      "18 ÷ 6 = 3, and 5 × 3 = 15 kg.",
    ],
  },
];
