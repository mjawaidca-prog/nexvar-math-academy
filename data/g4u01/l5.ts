// Lesson G4U01 L5 - transcribed from curriculum/content/G4U01-place-value-decimals.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G4U01L5_GOAL =
  "I can change cents into dollars and dollars into cents using decimal notation, and write money amounts correctly with a dollar sign and two decimal places.";

export const G4U01L5_VOCAB = [
  { term: "Cent", def: "the smallest Canadian coin unit. 100 cents make one dollar." },
  { term: "Dollar ($)", def: "the whole unit of Canadian money. Amounts are written like $3.45." },
  { term: "Decimal notation", def: "writing an amount with a decimal point: the part before the point is whole dollars, the two places after it are cents." },
];

export const G4U01L5_TEACHING = {
  workedExample:
    "Change 345 cents into dollars. Every 100 cents is 1 dollar. 345 cents = 3 full dollars (300 cents) and 45 cents left over. In decimal notation: $3.45. The two places after the point are ALWAYS the cents: tens of cents, then cents. Say it: \"three dollars and forty-five cents\" - the and marks the point, just like in L1.",
  selfExplanation: {
    prompt: "In $3.45, the 45 after the point means 45 cents because...",
    choices: [
      "The two decimal places in money are hundredths of a dollar, and one cent is one hundredth of a dollar",
      "45 is just a small number",
    ],
    answer: "The two decimal places in money are hundredths of a dollar, and one cent is one hundredth of a dollar",
  },
  paired: "Change 572 cents into dollars -> $5.72",
  visuals: {
    workedExample: {
      kind: "doubleLine",
      top: {
        label: "cents",
        max: 400,
        marks: [
          { value: 0, text: "0" },
          { value: 100, text: "100" },
          { value: 200, text: "200" },
          { value: 300, text: "300" },
          { value: 345, text: "345", emphasis: true },
        ],
      },
      bottom: {
        label: "dollars",
        max: 4,
        marks: [
          { value: 0, text: "$0" },
          { value: 1, text: "$1" },
          { value: 2, text: "$2" },
          { value: 3, text: "$3" },
          { value: 3.45, text: "$3.45", emphasis: true },
        ],
      },
      caption:
        "Every 100 cents lines up with $1. Follow 345 cents straight down: it lines up with $3.45 — 3 full dollars and 45 cents.",
    } satisfies VisualSpec,
    paired: {
      kind: "doubleLine",
      top: {
        label: "cents",
        max: 600,
        marks: [
          { value: 0, text: "0" },
          { value: 100, text: "100" },
          { value: 200, text: "200" },
          { value: 300, text: "300" },
          { value: 400, text: "400" },
          { value: 500, text: "500" },
          { value: 572, text: "572", emphasis: true },
        ],
      },
      bottom: {
        label: "dollars",
        max: 6,
        marks: [
          { value: 0, text: "$0" },
          { value: 1, text: "$1" },
          { value: 2, text: "$2" },
          { value: 3, text: "$3" },
          { value: 4, text: "$4" },
          { value: 5, text: "$5" },
          { value: 5.72, text: "$5.72", emphasis: true },
        ],
      },
      caption:
        "572 cents lines up with $5.72: 5 full dollars, and 72 cents past the $5 mark.",
    } satisfies VisualSpec,
  },
  faded:
    "\"830 cents = ___ full dollars and ___ cents left over = $___\" -> 8; 30; $8.30",
};

export const G4U01L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Write 275 cents in dollars.",
    answer: "$2.75", accept: ["2.75"],
    visual: {
      kind: "doubleLine",
      top: {
        label: "cents",
        max: 300,
        marks: [
          { value: 0, text: "0" },
          { value: 100, text: "100" },
          { value: 200, text: "200" },
          { value: 275, text: "275", emphasis: true },
        ],
      },
      bottom: {
        label: "dollars",
        max: 3,
        marks: [
          { value: 0, text: "$0" },
          { value: 1, text: "$1" },
          { value: 2, text: "$2" },
          { value: 2.75, text: "$2.75", emphasis: true },
        ],
      },
      caption: "275 cents lines up with $2.75 — 2 full dollars and 75 cents.",
    },
    hints: [
      "How many full groups of 100 cents are inside 275?",
      "275 = 200 + 75. The 200 becomes the part before the point.",
      "Write dollars, point, then the leftover cents in two places.",
    ],
    wrongFeedback:
      "275 cents is 2 full dollars (200 cents) and 75 cents over. The cents go in the two places after the point: $2.75.",
  },
  {
    n: 2, type: "short",
    question: "Write $6.30 in cents.",
    answer: "630 cents", accept: ["630"],
    hints: [
      "How many cents is $6 worth on its own?",
      "6 x 100 = 600 cents; the .30 part is 30 more cents.",
      "Add the two cent amounts together.",
    ],
    wrongFeedback:
      "Each dollar is 100 cents: 6 dollars is 600 cents, plus 30 cents is 630 cents. (Not 63 - the zero in $6.30 still counts.)",
  },
  {
    n: 3, type: "mc",
    question: "Which amount is 509 cents written in dollars?",
    choices: ["$50.90", "$5.90", "$5.09", "$0.59"], answer: "$5.09",
    hints: [
      "How many full dollars are in 509 cents? How many cents are left?",
      "5 dollars, 9 cents left. Nine cents written in two places is...",
      "Dollars first, point, then the two-place cents part.",
    ],
    wrongFeedback:
      "509 cents = 5 dollars and 9 cents. Nine cents must be written 09 to fill both decimal places, giving $5.09. B forgot the zero and turned 9 cents into 90 cents.",
  },
  {
    n: 4, type: "short",
    question: "A toy costs $14.05. Write this amount in cents.",
    answer: "1,405 cents", accept: ["1405 cents", "1,405", "1405"],
    hints: [
      "How many cents is $14 worth?",
      "14 x 100 = 1,400. The part after the point is how many cents?",
      "Add the dollars-in-cents and the cents part.",
    ],
    wrongFeedback:
      "14 dollars = 1,400 cents, and 05 after the point is 5 cents: 1,400 + 5 = 1,405 cents. Watch the zero - it holds a place even though it adds nothing.",
  },
  {
    n: 5, type: "short",
    question: "Liam has 1,060 cents in his piggy bank. How many dollars is that, in decimal notation?",
    answer: "$10.60", accept: ["10.60"],
    visual: {
      kind: "doubleLine",
      top: {
        label: "cents",
        max: 1100,
        marks: [
          { value: 0, text: "0" },
          { value: 500, text: "500" },
          { value: 1000, text: "1,000" },
          { value: 1060, text: "1,060", emphasis: true },
        ],
      },
      bottom: {
        label: "dollars",
        max: 11,
        marks: [
          { value: 0, text: "$0" },
          { value: 5, text: "$5" },
          { value: 10, text: "$10" },
          { value: 10.6, text: "$10.60", emphasis: true },
        ],
      },
      caption:
        "1,060 cents runs 60 cents past the 1,000-cent mark, so it lines up with $10.60.",
    },
    hints: [
      "How many full dollars hide in 1,060 cents?",
      "1,060 = 1,000 + 60. The 60 is the cents part.",
      "Write the dollars, the point, and the two-digit cents.",
    ],
    wrongFeedback:
      "1,060 cents is 10 full dollars (1,000 cents) and 60 cents left over: $10.60. Do not drop the zero in the cents part - $10.6 is the same value, but money is written with two decimal places.",
  },
  {
    n: 6, type: "short",
    question: "Which amount is more: 480 cents or $4.08?",
    answer: "480 cents", accept: ["480 cents is more (480 cents = $4.80, and $4.80 > $4.08)", "480 cents ($4.80)"],
    visual: {
      kind: "doubleLine",
      top: {
        label: "cents",
        max: 500,
        marks: [
          { value: 0, text: "0" },
          { value: 100, text: "100" },
          { value: 200, text: "200" },
          { value: 300, text: "300" },
          { value: 400, text: "400" },
          { value: 480, text: "480", emphasis: true },
        ],
      },
      bottom: {
        label: "dollars",
        max: 5,
        marks: [
          { value: 0, text: "$0" },
          { value: 1, text: "$1" },
          { value: 2, text: "$2" },
          { value: 3, text: "$3" },
          { value: 4, text: "$4" },
          { value: 4.08, text: "$4.08" },
          { value: 4.8, text: "$4.80", emphasis: true },
        ],
      },
      caption:
        "480 cents lines up with $4.80 — and $4.80 sits further along the dollars line than $4.08, so 480 cents is more.",
    },
    hints: [
      "Comparing is easier when both amounts are in the same form. Change 480 cents to dollars.",
      "480 cents = $4.80. Compare tenths: 8 against 0.",
      "The cents amount, once changed, has the bigger tenths digit.",
    ],
    wrongFeedback:
      "Change both to the same form before comparing: 480 cents = $4.80. Now compare $4.80 and $4.08 place by place - 8 tenths beats 0 tenths.",
  },
  {
    n: 7, type: "mc",
    question: "A juice box costs $0.85. How many cents is that?",
    choices: ["8.5 cents", "85 cents", "850 cents", "8,500 cents"], answer: "85 cents",
    hints: [
      "The amount is less than $1. How many cents make a whole dollar?",
      "The two places after the point ARE the cents: read them off.",
      "The cents count is the two digits after the point, read as one number.",
    ],
    wrongFeedback:
      "Less than one dollar: 0 dollars = 0 cents, and 85 hundredths of a dollar is exactly 85 cents. A uses a decimal point in cents - cents are counted in whole numbers here.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ana writes 720 cents as $72.0. Find Ana's mistake and write the amount correctly.",
    answer: "$7.20", accept: ["Ana's mistake: she divided by 10 instead of by 100 (or just moved the point one place). There are 100 cents in a dollar, so 720 cents = 7 dollars and 20 cents = $7.20.", "720 cents = $7.20", "7.20"],
    visual: {
      kind: "doubleLine",
      top: {
        label: "cents",
        max: 800,
        marks: [
          { value: 0, text: "0" },
          { value: 200, text: "200" },
          { value: 400, text: "400" },
          { value: 600, text: "600" },
          { value: 720, text: "720", emphasis: true },
        ],
      },
      bottom: {
        label: "dollars",
        max: 8,
        marks: [
          { value: 0, text: "$0" },
          { value: 2, text: "$2" },
          { value: 4, text: "$4" },
          { value: 6, text: "$6" },
          { value: 7.2, text: "$7.20", emphasis: true },
        ],
      },
      caption:
        "720 cents lines up with $7.20 — 7 dollars and 20 cents. Ana's $72.0 would need 7,200 cents; she slid the decimal point the wrong way.",
    },
    hints: [
      "How many cents make one dollar? How many full dollars should 720 cents make - a number near 7 or near 72?",
      "720 = 700 + 20: seven full groups of 100, and 20 cents left.",
      "Write the full dollars before the point and the leftover cents in two places after it.",
    ],
    wrongFeedback:
      "There are 100 cents in a dollar, not 10. 720 cents = 7 full dollars (700 cents) with 20 cents left: $7.20. Ana divided by 10.",
  },
  {
    n: 9, type: "short",
    question: "A book costs $23.47. (a) Write the cost in cents. (b) Round the dollar amount to the nearest tenth of a dollar.",
    answer: "(a) 2,347 cents (b) $23.5", accept: ["2,347 cents; $23.5", "2347 cents; 23.5"],
    hints: [
      "For (a), split $23.47 into whole dollars and cents.",
      "(a) 23 dollars in cents plus 47 cents. (b) Rounding target is tenths; find the deciding digit.",
      "(a) Add the two cent amounts. (b) The deciding digit is 7 - apply the rule from L4.",
    ],
    wrongFeedback:
      "For (a): 23 x 100 + 47 = 2,347. For (b): the hundredths digit is 7, so the tenths digit rounds up: 23.4 becomes 23.5.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Sara's jar holds: 4 loonies ($1 each), 3 toonies ($2 each), 6 quarters (25 cents each), 5 dimes (10 cents each) and 2 nickels (5 cents each). Write the total amount of money in cents, and in dollars.",
    answer: "1,210 cents = $12.10", accept: ["1210 cents = $12.10", "1,210 cents; $12.10", "1,210 cents, $12.10"],
    hints: [
      "Work out the cents value of each group of coins separately before adding anything.",
      "The groups are worth 400 cents, 600 cents, 150 cents, 50 cents and 10 cents. Add them in pairs.",
      "Once you have the total cents, group them into full dollars (hundreds) plus leftover cents for the dollar form.",
    ],
    wrongFeedback:
      "Count each group first: loonies 4 x 100 = 400 cents; toonies 3 x 200 = 600 cents; quarters 6 x 25 = 150 cents; dimes 5 x 10 = 50 cents; nickels 2 x 5 = 10 cents. Total 400 + 600 + 150 + 50 + 10 = 1,210 cents, which is 12 dollars and 10 cents.",
  },
];
