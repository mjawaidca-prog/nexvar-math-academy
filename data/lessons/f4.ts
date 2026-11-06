// Lesson F4 — transcribed from curriculum/content/U04-F4-related-denominators.md
import type { PracticeItem } from "../u04";
import type { Teaching } from "./index";

export const F4_GOAL =
  "I can rewrite two fractions so both use the same denominator — first by finding the relating factor when one denominator is a multiple of the other, and with the product of the denominators when they are not related.";

export const F4_VOCAB = [
  { term: "Common denominator", def: "the same denominator used by two fractions, so both count parts of the same size." },
  { term: "Related denominators", def: "denominators where one is a multiple of the other, like 3 and 6." },
  { term: "Relating factor", def: "the number you multiply the smaller denominator by to reach the larger one." },
  { term: "Multiple", def: "the result of multiplying a number by a whole number: multiples of 3 are 3, 6, 9, 12, …" },
];

export const F4_TEACHING: Teaching = {
  workedExample:
    "Rewrite 2/3 and 5/6 with a common denominator. Step 1: Are the denominators related? 6 is a multiple of 3 — yes. Step 2: The relating factor is 6 ÷ 3 = 2. Step 3: Scale 2/3 by 2: 2/3 = 4/6. The other fraction already uses sixths: 5/6 stays 5/6. Result: 4/6 and 5/6. Nothing was added — both fractions now count parts of the same size.",
  selfExplanation: {
    prompt: "Why did only one fraction need a new name?",
    choices: [
      "5/6 already counted sixths, the target size — renaming it would not change its count of sixth-parts",
      "The bigger fraction is never renamed",
      "Only the first fraction in a question is renamed",
    ],
    answer: "5/6 already counted sixths, the target size — renaming it would not change its count of sixth-parts",
  },
  paired: "Rewrite 3/4 and 7/8 with a common denominator. → 6/8 and 7/8 (relating factor 2)",
  faded: "“Rewrite 5/6 and 11/12: 12 is a multiple of 6, the relating factor is 2, so 5/6 = ___/12 and 11/12 stays.” → 10/12",
  visuals: {
    workedExample: {
      kind: "fraction",
      bars: [
        { label: "2/3", parts: 3, shaded: 2 },
        { label: "4/6", parts: 6, shaded: 4 },
        { label: "5/6", parts: 6, shaded: 5, tone: "b" },
      ],
      line: {
        divisions: 6,
        points: [
          { at: { n: 4, d: 6 }, label: "4/6" },
          { at: { n: 5, d: 6 }, label: "5/6", tone: "b" },
        ],
      },
      caption: "Now both fractions count sixths — same-size parts.",
    },
    paired: {
      kind: "fraction",
      bars: [
        { label: "3/4", parts: 4, shaded: 3 },
        { label: "6/8", parts: 8, shaded: 6 },
        { label: "7/8", parts: 8, shaded: 7, tone: "b" },
      ],
      caption: "3/4 renamed in eighths is 6/8 — beside 7/8.",
    },
  },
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
    wrongFeedback:
      "Only the fraction counting thirds needed a new name: scale BOTH numbers of 1/3 by 2 — 2/6. If only the denominator changed (1/6), the amount shrank: 1/6 is a smaller point than 1/3.",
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
    wrongFeedback:
      "10 is a multiple of 5, so only 3/5 moves: scale it by 2 to get 6/10. A renamed fraction keeps its amount — 3/10 would be a smaller amount than 3/5.",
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
    wrongFeedback:
      "Each fraction has its own factor: 6 → 24 is ×4, so 5/6 = 20/24; 8 → 24 is ×3, so 3/8 = 9/24. Using the same factor for both moves one of the points.",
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
    wrongFeedback:
      "7 → 21 is a factor of 3, and the numerator scales by the same 3: 2 × 3 = 6. 2/21 kept the old count with smaller parts — a smaller amount than 2/7.",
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
    wrongFeedback:
      "Watch which fraction gets which factor: 1/2 scales by 3 (→ 3/6) and 1/3 scales by 2 (→ 2/6). Swapping the factors swaps the sizes — 1/2 is the bigger fraction, so its new name must stay bigger.",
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
    wrongFeedback:
      "Quarters become eighths by scaling by 2: 3/4 = 6/8, and 5/8 already counts eighths. If 3/4 kept its numerator (3/8), the ribbon would have shrunk.",
    visual: {
      kind: "fraction",
      bars: [
        { label: "3/4 m = 6/8 m", parts: 8, shaded: 6 },
        { label: "5/8 m", parts: 8, shaded: 5, tone: "b" },
      ],
      caption: "Both ribbons in eighths: 6/8 m and 5/8 m.",
    },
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
    wrongFeedback:
      "Only the thirds needed renaming: 2/3 scaled by 2 is 4/6, and the water already counts sixths. A rename never changes the amount — 2/6 would be less milk than 2/3.",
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
    wrongFeedback:
      "9/8 already counts eighths — being past 1 is fine, it does not need to change. Only 3/4 is renamed: scaled by 2, it is 6/8. If 9/8 moved, its point on the line moved too.",
    visual: {
      kind: "fraction",
      bars: [
        { label: "1 whole", parts: 8, shaded: 8 },
        { label: "9/8", parts: 8, shaded: 1 },
        { label: "3/4 = 6/8", parts: 8, shaded: 6, tone: "b" },
      ],
      caption: "9/8 is a whole bar and 1 more eighth; 3/4 is 6/8.",
    },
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
    wrongFeedback:
      "8 and 5 are not related, so the common denominator is the product, 40. 3/8 scales by 5 (→ 15/40) and 2/5 scales by 8 (→ 16/40) — each fraction takes the OTHER denominator as its factor.",
  },
];
