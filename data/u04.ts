// Seed data for Unit U04 Fractions — transcribed from
// curriculum/UNIT-LESSON-MAP-v0.2.md and curriculum/content/U04-F1-sharing-fairly-v2.md
import type { VisualSpec } from "./visuals";

export interface Lesson {
  id: string;
  code: string;
  title: string;
  outcome: string;
}

export const U04_LESSONS: Lesson[] = [
  { id: "f1", code: "F1", title: "Sharing Fairly: Division Becomes a Fraction", outcome: "AB-MAT6-N5" },
  { id: "f2", code: "F2", title: "Fraction, Division, Decimal: Three Names for One Number", outcome: "AB-MAT6-N5" },
  { id: "f3", code: "F3", title: "Equivalent Fractions: Same Quotient, New Name", outcome: "AB-MAT6-N5/N6 prep" },
  { id: "f4", code: "F4", title: "Related Denominators: One Common Name for Two Fractions", outcome: "AB-MAT6-N6 prep" },
  { id: "f5", code: "F5", title: "Adding Fractions: One Common Unit First", outcome: "AB-MAT6-N6" },
  { id: "f6", code: "F6", title: "Subtracting Fractions: Take Away Parts of the Same Size", outcome: "AB-MAT6-N6" },
  { id: "f7", code: "F7", title: "Mixed Numbers: Two Ways to Add and Subtract", outcome: "AB-MAT6-N6" },
  { id: "f8", code: "F8", title: "Problem-Solving Clinic: Estimate First, Then Solve", outcome: "AB-MAT6-N6" },
  { id: "f9", code: "F9", title: "A Natural Number Times a Fraction", outcome: "AB-MAT6-N7" },
  { id: "f10", code: "F10", title: "Unit Fractions and Fraction of a Quantity", outcome: "AB-MAT6-N7" },
  { id: "f11", code: "F11", title: "Fractions Mixed Review: The Whole Unit, Interleaved", outcome: "AB-MAT6-N5–N7" },
];

export const F1_GOAL =
  "I can name a fair share as a fraction, and switch between a sharing story, a division, and a fraction — in both directions.";

export const F1_VOCAB = [
  { term: "Equal share", def: "every person gets exactly the same amount." },
  { term: "Numerator", def: "the number of parts being considered (here: the amount being shared)." },
  { term: "Denominator", def: "the number of equal parts that make one whole (here: the number sharing)." },
  { term: "Quotient", def: "the result of a division. In this lesson the quotient is a fraction." },
];

export interface PracticeItem {
  n: number;
  type: "short" | "mc";
  question: string;
  choices?: string[];
  answer: string; // for MC: the choice letter's text value; for short: the canonical answer text
  accept?: string[]; // extra accepted short-answer spellings
  hints: [string, string, string];
  gate?: boolean;
  gateLabel?: string;
  wrongFeedback?: string;
  visual?: VisualSpec; // practice items only — quiz files must never set this (panel spec §1.3)
}

export const F1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "1 pizza shared equally by 4 friends. Each friend gets ___.",
    answer: "1/4", accept: ["one quarter", "0.25"],
    hints: [
      "What is shared, and how many share?",
      "One bar cut into 4 equal parts — each friend takes one part.",
      "1 ÷ 4 = 1/4.",
    ],
  },
  {
    n: 2, type: "mc",
    question: "2 pies shared equally by 3 people. Each person gets:",
    choices: ["3/2", "2/3", "1/3", "2/5"], answer: "2/3",
    hints: [
      "Which number is the amount shared?",
      "The numerator is the amount shared (2 pies); the denominator is the number sharing (3).",
      "2 ÷ 3 = 2/3.",
    ],
    wrongFeedback:
      "You put the number of people as the numerator. The numerator is the amount being shared — the pies. Swap them and check with the bar.",
  },
  {
    n: 3, type: "mc",
    question:
      "A tray is cut into 3 pieces that are NOT the same size. Maya takes the biggest piece. Did Maya take 1/3 of the tray?",
    choices: ["Yes", "No"], answer: "No",
    hints: [
      "Are the pieces the same size?",
      "Fractions name equal parts.",
      "No — the parts are unequal, so it is not 1/3.",
    ],
    wrongFeedback: "A denominator only counts parts that are equal.",
  },
  {
    n: 4, type: "short",
    question: "On a 0–2 number line marked in quarters, where does 3/4 go? (e.g. 'the third quarter mark after 0, between 0 and 1')",
    answer: "The third quarter mark after 0, between 0 and 1",
    accept: ["third quarter mark", "third mark", "between 0 and 1", "0.75"],
    hints: [
      "Is 3/4 smaller or bigger than 1?",
      "Count quarter steps from 0.",
      "0, 1/4, 2/4, 3/4 — third mark.",
    ],
  },
  {
    n: 5, type: "mc",
    question: "4 litres of juice poured equally into 5 jugs. Each jug gets:",
    choices: ["5/4 L", "1/5 L", "4/5 L", "4 L"], answer: "4/5 L",
    hints: [
      "Amount shared? Number sharing?",
      "Numerator = 4 litres shared; denominator = 5 jugs.",
      "4 ÷ 5 = 4/5 L.",
    ],
    wrongFeedback:
      "You put the number of jugs as the numerator. The numerator is the amount being shared — the juice. Swap them and check with the bar.",
  },
  {
    n: 6, type: "mc",
    question: "Which story matches 5/6?",
    choices: ["6 shared by 5", "5 shared by 6", "5 each eat 6"], answer: "5 shared by 6",
    hints: [
      "In 5/6, what does 5 name?",
      "5 = amount shared, 6 = number sharing.",
      "5 shared by 6 → 5 ÷ 6 = 5/6.",
    ],
  },
  {
    n: 7, type: "short",
    question: "(a) Write 7 ÷ 9 as a fraction. (b) Write 3/8 as a division. (Answer like: 7/9 and 3 ÷ 8)",
    answer: "7/9 and 3 ÷ 8", accept: ["7/9, 3/8 as 3÷8", "7/9 and 3÷8", "7/9; 3 ÷ 8"],
    hints: [
      "a ÷ b and a/b are the same quotient.",
      "The dividend becomes the numerator.",
      "(a) 7/9; (b) 3 ÷ 8.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate — share bigger than 1",
    question: "9 cookies shared equally among 6 kids. Each kid gets ___.",
    answer: "1 1/2 cookies", accept: ["9/6", "3/2", "1 1/2", "1.5"],
    hints: [
      "Amount shared on the numerator — can it be bigger than the denominator?",
      "9/6 = 6/6 + 3/6.",
      "9 ÷ 6 = 9/6 = 1 1/2.",
    ],
    wrongFeedback:
      "A fraction can be bigger than 1 — find 5/4 on the number line in the lesson, past 1. 9 cookies among 6 kids is more than one cookie each.",
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate — error analysis (the flip)",
    question:
      "Sam says: “3 pizzas shared by 5 friends is 5/3 each, because there are 5 friends.” What is the correct share?",
    answer: "3/5", accept: ["3/5 each", "3 ÷ 5 = 3/5"],
    hints: [
      "What is being shared — pizzas or friends?",
      "The shared amount is always the numerator.",
      "Sam flipped it. Correct share: 3/5.",
    ],
    wrongFeedback:
      "Sam flipped it — and so did that answer. The amount shared (3 pizzas) is the numerator: 3 ÷ 5 = 3/5 each.",
  },
  {
    n: 10, type: "short",
    question: "11 metres of ribbon shared equally among 4 projects. Each project gets ___.",
    answer: "2 3/4 m", accept: ["11/4", "2 3/4", "2.75", "2 3/4 metres"],
    hints: [
      "Amount shared? Number sharing?",
      "11/4 = 8/4 + 3/4.",
      "11 ÷ 4 = 2 3/4 m.",
    ],
  },
];

export const F1_MASTERY = { minScore: 8, total: 10, gateItems: [8, 9] };

export interface UnitInfo {
  id: string;
  title: string;
  outcomes: string;
  lessons: number;
  notes: string;
}

export const GRADE6_UNITS: UnitInfo[] = [
  { id: "u01", title: "Integers & Number Operations", outcomes: "N1, N2", lessons: 9, notes: "Number-line magnitude, inverses, integer sums; add/sub algorithms in money & metric contexts" },
  { id: "u02", title: "Factors, Primes & Exponents", outcomes: "N3", lessons: 6, notes: "Prime factorization → common factors & divisibility; powers (base/exponent)" },
  { id: "u03", title: "Decimal Operations", outcomes: "N4", lessons: 6, notes: "Up to 3-digit ×/÷ 2-digit; estimation checks; remainders as decimals" },
  { id: "u04", title: "Fractions", outcomes: "N5, N6, N7", lessons: 11, notes: "Fractions as quotients; add/subtract with related denominators; natural number × fraction" },
  { id: "u05", title: "Ratios, Rates & Percent", outcomes: "N8", lessons: 6, notes: "Equivalent ratios, proportions, unit rate/price/speed, percent of a number ≤100%" },
  { id: "u06", title: "Algebra: Expressions & Equations", outcomes: "A1", lessons: 6, notes: "Order of operations (parentheses, powers), like terms, properties, solve 1–2 step equations & verify" },
  { id: "u07", title: "Geometry & Coordinates", outcomes: "G1, CG1", lessons: 8, notes: "Symmetry, tessellations, congruence; Cartesian plotting, translations, reflections, rotations" },
  { id: "u08", title: "Measurement: Area & Volume", outcomes: "M1, M2", lessons: 7, notes: "Parallelogram/triangle area + composite area; right-prism volume, cm³, base area × height" },
  { id: "u09", title: "Patterns & Functions", outcomes: "P1", lessons: 5, notes: "Independent/dependent variables, tables, Cartesian points, function equations" },
  { id: "u10", title: "Data & Relative Frequency", outcomes: "S1", lessons: 5, notes: "Relative frequency as fraction/decimal/percent; equally likely experiments; sample size" },
];

// Quiz A — from curriculum/content/U04-QUIZ-A-and-B.md (no hints in quizzes, by design)
export interface QuizItem {
  n: number;
  outcome: string;
  question: string;
  choices?: string[];
  answer: string;
  accept?: string[];
  gate?: boolean;
}

export const QUIZ_A: QuizItem[] = [
  { n: 1, outcome: "N5", question: "7 pizzas are shared equally by 9 friends. How much pizza does each friend get?", answer: "7/9", accept: ["7/9 of a pizza"] },
  { n: 2, outcome: "N5", question: "Which fraction is the same as 5 ÷ 12?", choices: ["12/5", "5/12", "12 ÷ 5", "1/12"], answer: "5/12" },
  { n: 3, outcome: "N6", question: "Add: 2/5 + 1/3 = ___", answer: "11/15" },
  { n: 4, outcome: "N5", question: "Write 3/5 as a decimal.", answer: "0.6" },
  { n: 5, outcome: "N6", question: "A water tank was 11/12 full. Then 1/4 of the tank of water was used. How full is the tank now?", answer: "2/3", accept: ["8/12", "2/3 full"] },
  { n: 6, outcome: "N7", question: "Multiply: 4 × 3/7 = ___. Then write 12/16 in lowest terms. (Answer like: 1 5/7 and 3/4)", answer: "12/7 and 3/4", accept: ["1 5/7 and 3/4", "12/7, 3/4", "1 5/7, 3/4"] },
  { n: 7, outcome: "N7", question: "2/3 of 18 =", choices: ["6", "12", "27", "9"], answer: "12" },
  { n: 8, outcome: "N6", gate: true, question: "Add the mixed numbers: 1 2/3 + 2 3/4 = ___", answer: "4 5/12", accept: ["53/12"] },
  { n: 9, outcome: "N5", gate: true, question: "6 students share 5 metres of rope equally. How many metres of rope does each student get?", answer: "5/6", accept: ["5/6 of a metre"] },
  { n: 10, outcome: "N7", question: "Each box holds 4/5 of a kilogram. How many kilograms do 5 boxes hold altogether?", answer: "4", accept: ["4 kg", "4 kilograms"] },
];

export const QUIZ_MASTERY = { minScore: 8, total: 10, gateItems: [8, 9], badge: "Fractions" };
