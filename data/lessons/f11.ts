// F11 — Fractions Mixed Review: The Whole Unit, Interleaved
// Transcribed from curriculum/content/U04-F11-fractions-mixed-review.md (outcomes AB-MAT6-N5 + N6 + N7)

import type { PracticeItem } from "../u04";
import type { Teaching } from "./index";

export const F11_GOAL =
  "I can choose the right fraction skill on my own. I can switch between sharing, adding, subtracting, and multiplying without being told which one to use.";

export const F11_VOCAB = [
  { term: "Quotient", def: "the result of a division. A sharing share is a quotient: 3 ÷ 4 = 3/4." },
  { term: "Related denominators", def: "one denominator is a multiple of the other, like 4 and 8." },
  { term: "Unit fraction", def: "a fraction with numerator 1, like 1/6." },
  { term: "Product", def: "the answer to a multiplication, like 4 × 2/3 = 8/3." },
];

export const F11_TEACHING: Teaching = {
  workedExample:
    "5/6 − 3/4. Name the skill first: this is subtraction, so the parts must match before we subtract. 6 and 4 are not related, so use the product of the denominators: 24. 5/6 = 20/24 and 3/4 = 18/24. Subtract: 20/24 − 18/24 = 2/24 = 1/12.",
  selfExplanation: {
    prompt: "Why must both fractions be rewritten before subtracting?",
    choices: [
      "Because fractions can only be added or subtracted when they name the same size of part",
      "Because 24 is bigger than 6 and 4",
      "Because you must always use the product of the denominators",
    ],
    answer: "Because fractions can only be added or subtracted when they name the same size of part",
  },
  paired: "2/3 + 3/4 → 8/12 + 9/12 = 17/12 = 1 5/12.",
  faded:
    "7/8 − 1/4: the denominators are related, so 7/8 − 2/8 = ___. Finish the subtraction. → 5/8",
  visuals: {
    workedExample: {
      kind: "fraction",
      bars: [
        { label: "5/6 = 20/24", parts: 24, shaded: 20 },
        { label: "3/4 = 18/24", parts: 24, shaded: 18, tone: "b" },
      ],
      line: {
        divisions: 12,
        points: [
          { at: { n: 20, d: 24 }, label: "5/6", sublabel: "20/24" },
          { at: { n: 18, d: 24 }, label: "3/4", sublabel: "18/24", tone: "b" },
        ],
        gap: { from: { n: 18, d: 24 }, to: { n: 20, d: 24 }, label: "gap = 1/12" },
      },
      caption: "In twenty-fourths the two lengths sit 2/24 apart — the gap is the answer: 1/12.",
    },
    paired: {
      kind: "fraction",
      bars: [
        { label: "2/3 = 8/12", parts: 12, shaded: 8 },
        { label: "3/4 = 9/12", parts: 12, shaded: 9, tone: "b" },
      ],
      caption: "8/12 + 9/12 = 17/12 = 1 5/12.",
    },
  },
};

export const F11_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "(a) Write 9/10 as a division. (b) Write 4 ÷ 7 as a fraction. (Answer like: 9 ÷ 10 and 4/7)",
    answer: "9 ÷ 10 and 4/7", accept: ["9÷10 and 4/7", "9 ÷ 10; 4/7"],
    hints: [
      "A fraction and a division name the same quotient — which number becomes the numerator?",
      "In F1 the amount shared became the numerator.",
      "(a) 9 ÷ 10; (b) 4/7.",
    ],
    wrongFeedback:
      "The two names swap forms, not numbers: 9/10 is the division 9 ÷ 10, and 4 ÷ 7 is the fraction 4/7. The first number named stays the numerator — flipping either one (10 ÷ 9, or 7/4) names a different quotient.",
  },
  {
    n: 2, type: "short",
    question: "3/4 + 1/8 = ___",
    answer: "7/8",
    hints: [
      "Are the denominators related? Is one a multiple of the other?",
      "Rewrite 3/4 as 6/8 on a bar in eighths.",
      "6/8 + 1/8 = 7/8.",
    ],
    wrongFeedback:
      "Rename 3/4 in eighths first: 6/8. Then 6/8 + 1/8 = 7/8. Adding straight across (4/12) changed the size of the parts.",
  },
  {
    n: 3, type: "mc",
    question: "3 × 5/8 =",
    choices: ["15/24", "8/8", "15/8", "5/24"], answer: "15/8",
    hints: [
      "In a multiplication, does the denominator change?",
      "Three jumps of 5/8 on a line in eighths land on 15/8.",
      "(3 × 5)/8 = 15/8 = 1 7/8.",
    ],
    wrongFeedback:
      "The parts do not get smaller when you add more of them. Only the numerator is multiplied. The denominator stays.",
  },
  {
    n: 4, type: "short",
    question: "Mina had 5/6 of a litre of juice. She drank 1/3 of a litre. How much juice is left?",
    answer: "1/2 litre", accept: ["1/2", "1/2 L", "3/6"],
    hints: [
      "Is juice being joined or taken away?",
      "Rewrite 1/3 as 2/6 on a bar in sixths, then take it away from 5/6.",
      "5/6 − 2/6 = 3/6 = 1/2 litre.",
    ],
    wrongFeedback:
      "Juice was taken away, so subtract — but rename first: 1/3 = 2/6, and 5/6 − 2/6 = 3/6 = 1/2 litre. What is left must be less than the 5/6 she started with.",
  },
  {
    n: 5, type: "short",
    question:
      "Place 7/5 on a 0–2 number line marked in fifths. Describe exactly where it goes. (e.g. 'between 1 and 2 — the second fifth mark after 1')",
    answer: "Between 1 and 2 — the second fifth mark after 1",
    accept: ["second fifth mark after 1", "the seventh mark from 0", "1 2/5"],
    hints: [
      "Is 7/5 less than 1, equal to 1, or greater than 1?",
      "Five fifths make 1, so count 5 marks to reach 1, then keep counting.",
      "7/5 is the seventh mark from 0: two marks past 1.",
    ],
    wrongFeedback:
      "Count the marks: 5 fifths reach 1, so the 7th mark is 2 marks past 1 — between 1 and 2. If your description puts 7/5 before 1, the marks were counted as if 7/5 were less than one whole.",
    visual: {
      kind: "fraction",
      bars: [],
      line: { divisions: 5, points: [{ at: { n: 7, d: 5 }, label: "7/5" }] },
      caption: "Count fifths past 1: 6/5, then 7/5 — the second mark after 1.",
    },
  },
  {
    n: 6, type: "short",
    question: "3/4 of 28 = ___",
    answer: "21",
    hints: [
      "Divide first or multiply first — which finds one equal group?",
      "Split 28 into 4 groups of 7, then take 3 groups.",
      "28 ÷ 4 = 7, and 3 × 7 = 21.",
    ],
    wrongFeedback:
      "Divide first: 28 split into 4 equal groups is 7 in each group — that is 1/4. Take 3 groups: 21. Multiplying first (28 × 3 = 84) skips the divide step that finds one group.",
  },
  {
    n: 7, type: "mc",
    question: "5/8 − 1/4 =",
    choices: ["4/4", "3/8", "6/8", "4/8"], answer: "3/8",
    hints: [
      "Rewrite 1/4 in eighths before you subtract. What is 1/4 as eighths?",
      "On a bar in eighths: start at 5/8 and remove 2/8.",
      "5/8 − 2/8 = 3/8.",
    ],
    wrongFeedback:
      "You cannot subtract parts of different sizes. Rewrite both fractions with the same denominator first.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate — error analysis",
    question:
      "Liam says: “4 × 2/3 = 8/12, because you multiply the top and bottom by 4.” Find Liam's mistake and write the correct product.",
    answer: "2 2/3", accept: ["8/3", "8/3 = 2 2/3"],
    hints: [
      "In repeated addition, does the size of each part change?",
      "Add 2/3 four times on a bar in thirds — the parts stay thirds.",
      "2/3 + 2/3 + 2/3 + 2/3 = 8/3 = 2 2/3.",
    ],
    wrongFeedback:
      "Liam multiplied both numbers. In multiplication the parts do not get smaller — you are adding more of the same parts. Say it precisely: only the numerator (the count of parts) is multiplied; the denominator (the size of the parts) stays. 4 × 2/3 = 8/3 = 2 2/3.",
  },
  {
    n: 9, type: "short",
    question:
      "Sofia ran 3/4 of a kilometre on Monday. She ran 5/8 of a kilometre on Tuesday. How far did she run in all?",
    answer: "1 3/8 km", accept: ["11/8", "11/8 km", "1 3/8"],
    hints: [
      "The two runs are joined — which operation, and must the parts match first?",
      "Rewrite 3/4 as 6/8 on a bar in eighths, beside 5/8.",
      "6/8 + 5/8 = 11/8 = 1 3/8 km.",
    ],
    wrongFeedback:
      "The two runs are joined, so add — after renaming 3/4 as 6/8: 6/8 + 5/8 = 11/8 = 1 3/8 km. The total must pass 1 km, since each run was over half a kilometre.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate — flipped share",
    question:
      "8 pizzas are shared equally by 11 students. Each student gets ___. (A classmate wrote 11/8 — that is the mistake to avoid.)",
    answer: "8/11", accept: ["8/11 of a pizza"],
    hints: [
      "What is being shared, and how many are sharing?",
      "The amount shared is always the numerator — check the bar: 8 wholes split 11 ways.",
      "8 ÷ 11 = 8/11.",
    ],
    wrongFeedback:
      "The numerator is the amount being shared. Count what is shared first, then count who is sharing.",
    visual: {
      kind: "fraction",
      bars: [{ label: "Each student's share: 8/11 of a pizza", parts: 11, shaded: 8 }],
      caption: "8 pizzas shared by 11 students: the share is 8 of the 11 equal parts — 8/11, not 11/8.",
    },
  },
];
