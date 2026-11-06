// Lesson F7 — transcribed from curriculum/content/U04-F7-mixed-numbers.md
import type { PracticeItem } from "../u04";
import type { Teaching } from "./index";

export const F7_GOAL =
  "I can add and subtract mixed numbers in two ways — by converting to fractions greater than 1, and by working with wholes and parts separately — and I estimate first so I can tell whether my answer is reasonable.";

export const F7_VOCAB = [
  { term: "Mixed number", def: "a whole number and a fraction written together, like 2 3/5. It names one amount." },
  { term: "Fraction greater than 1", def: "a fraction whose numerator is bigger than its denominator, like 13/5. It names an amount bigger than one whole, and it is the same amount as a mixed number: 13/5 = 2 3/5." },
  { term: "Estimate", def: "a quick, sensible guess for the answer, found by rounding each mixed number to the nearest whole number." },
  { term: "Regroup", def: "trade 1 whole for its fraction parts (for example, 3 1/4 becomes 2 5/4) so a subtraction becomes possible. The amount does not change." },
];

export const F7_TEACHING: Teaching = {
  workedExample:
    "1 3/4 + 2 1/2. Estimate first: 1 3/4 is close to 2, and 2 1/2 is between 2 and 3, so the sum should land between 4 and 5. Method 1 — wholes and parts separately: wholes 1 + 2 = 3; parts 3/4 + 1/2 = 3/4 + 2/4 = 5/4 = 1 1/4; total 3 + 1 1/4 = 4 1/4. Method 2 — convert to fractions greater than 1: 1 3/4 = 7/4 and 2 1/2 = 5/2 = 10/4; 7/4 + 10/4 = 17/4 = 4 1/4. Same answer both ways — they must agree, because both count the same total amount.",
  selfExplanation: {
    prompt: "Why must Method 1 and Method 2 give the same answer?",
    choices: [
      "They are two ways of counting the same total amount",
      "Method 2 is the real method; Method 1 is a trick",
    ],
    answer: "They are two ways of counting the same total amount",
  },
  paired:
    "1 1/3 + 1 1/6. Parts way: wholes 2; parts 1/3 + 1/6 = 2/6 + 1/6 = 3/6 = 1/2 → 2 1/2. Check by converting: 4/3 + 7/6 = 8/6 + 7/6 = 15/6 = 5/2 = 2 1/2 ✓",
  faded:
    "“2 3/5 + 1 1/5: convert first — 2 3/5 = 13/5 and 1 1/5 = 6/5. So 13/5 + 6/5 = 19/5 = ___ as a mixed number” → 3 4/5",
  visuals: {
    workedExample: {
      kind: "fraction",
      bars: [
        { label: "1 3/4 — the whole", parts: 4, shaded: 4 },
        { label: "1 3/4 — the part", parts: 4, shaded: 3 },
        { label: "2 1/2 in quarters — whole", parts: 4, shaded: 4, tone: "b" },
        { label: "whole", parts: 4, shaded: 4, tone: "b" },
        { label: "and 2 quarters", parts: 4, shaded: 2, tone: "b" },
      ],
      line: {
        max: 5,
        divisions: 4,
        points: [
          { at: { n: 7, d: 4 }, label: "1 3/4" },
          { at: { n: 17, d: 4 }, label: "4 1/4", tone: "result" },
        ],
        jumps: [
          { from: { n: 7, d: 4 }, to: { n: 15, d: 4 }, label: "+ 2" },
          { from: { n: 15, d: 4 }, to: { n: 17, d: 4 }, label: "+ 2/4" },
        ],
      },
      caption: "Wholes and parts, or all quarters — both count the same total: 4 1/4.",
    },
    paired: {
      kind: "fraction",
      bars: [
        { label: "1 1/3 — whole", parts: 6, shaded: 6 },
        { label: "1 1/3 — part", parts: 6, shaded: 2 },
        { label: "1 1/6 — whole", parts: 6, shaded: 6, tone: "b" },
        { label: "1 1/6 — part", parts: 6, shaded: 1, tone: "b" },
      ],
      caption: "Parts in sixths: 2/6 + 1/6 = 3/6. Total: 2 1/2.",
    },
  },
};

export const F7_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Write 2 3/5 as a fraction greater than 1.",
    answer: "13/5",
    hints: [
      "How many fifths are in 2 wholes?",
      "On the bar: 2 × 5 = 10 fifths, plus the 3 extra fifths.",
      "10/5 + 3/5 = 13/5.",
    ],
    wrongFeedback:
      "For 2 3/5, count the fifths: each whole is 5 fifths, so 2 wholes are 10 fifths, plus 3 more makes 13/5 — not 6/5.",
  },
  {
    n: 2, type: "short",
    question: "Write 17/6 as a mixed number.",
    answer: "2 5/6",
    hints: [
      "How many whole sixths-groups of 6 fit into 17?",
      "Count wholes on the line: 6/6 = 1, 12/6 = 2 — what is left over?",
      "17/6 = 12/6 + 5/6 = 2 5/6.",
    ],
    wrongFeedback:
      "Count whole groups of 6: 12/6 makes 2 wholes, and 5 sixths are left over — 2 5/6. The leftover part of a mixed number must be smaller than 6/6; a part like 11/6 still hides another whole.",
  },
  {
    n: 3, type: "mc",
    question: "1 2/3 + 2 1/3 =",
    choices: ["4", "3 2/3", "3", "4 1/3"], answer: "4",
    hints: [
      "Add the wholes, then the parts — do the parts make a whole?",
      "Parts on the bar: 2/3 + 1/3 = 3/3 = 1 whole.",
      "Wholes 1 + 2 = 3, plus 1 more whole from the parts: 4.",
    ],
    wrongFeedback:
      "The parts make a whole: 2/3 + 1/3 = 3/3 = 1. Add it to the wholes: 3 + 1 = 4. An answer of 3 or 3 2/3 drops that carried whole.",
  },
  {
    n: 4, type: "short",
    question: "2 1/4 + 1 1/2 = ___",
    answer: "3 3/4", accept: ["15/4"],
    hints: [
      "Estimate first: about how big should the answer be? (About 2 + 2 = 4 — a bit less.)",
      "Parts in quarters on the line: 1/4 + 2/4.",
      "Wholes 3, parts 3/4 → 3 3/4. (Converting gives 9/4 + 6/4 = 15/4 = 3 3/4 ✓)",
    ],
    wrongFeedback:
      "Use the estimate: the answer should land just under 4. Wholes: 2 + 1 = 3. Parts, in quarters: 1/4 + 2/4 = 3/4. Total 3 3/4 — if a column was skipped, the total lands a whole or a part short.",
  },
  {
    n: 5, type: "short",
    question: "A baker uses 1 1/2 cups of flour for bread and 2 3/4 cups for muffins. How much flour does she use in total?",
    answer: "4 1/4 cups", accept: ["4 1/4", "17/4"],
    hints: [
      "Estimate: about 2 + about 3 — the answer should be near 5, a bit less.",
      "Parts in quarters: 1/2 = 2/4, so parts are 2/4 + 3/4 = 5/4 on the bar.",
      "Wholes 3 + 1 1/4 from the parts = 4 1/4 cups.",
    ],
    wrongFeedback:
      "Estimate: a bit under 5 cups. Parts in quarters: 2/4 + 3/4 = 5/4 = 1 1/4, and wholes 1 + 2 = 3, so 4 1/4 cups. Stopping at 3 5/4 leaves a part bigger than 1 whole un-carried.",
    visual: {
      kind: "fraction",
      bars: [
        { label: "bread 1 1/2 — whole", parts: 4, shaded: 4 },
        { label: "bread — part", parts: 4, shaded: 2 },
        { label: "muffins 2 3/4 — whole", parts: 4, shaded: 4, tone: "b" },
        { label: "muffins — whole", parts: 4, shaded: 4, tone: "b" },
        { label: "muffins — part", parts: 4, shaded: 3, tone: "b" },
      ],
      caption: "Count the quarters: 6/4 + 11/4 = 17/4 = 4 1/4 cups.",
    },
  },
  {
    n: 6, type: "mc",
    question: "5 7/8 − 2 1/4 =",
    choices: ["3 5/8", "7 5/8", "3 6/4", "2 5/8"], answer: "3 5/8",
    hints: [
      "Wholes first: 5 − 2 = ? Parts: rename 1/4 in eighths.",
      "Parts on the bar: 7/8 − 2/8 = 5/8.",
      "3 wholes and 5/8 → 3 5/8.",
    ],
    wrongFeedback:
      "Subtract column by column: wholes 5 − 2 = 3; parts, after renaming 1/4 as 2/8: 7/8 − 2/8 = 5/8. Answer 3 5/8. 7 5/8 added the wholes; 3 6/4 subtracted the parts before renaming them to the same size.",
  },
  {
    n: 7, type: "short",
    question: "3 1/5 − 1 3/5 = ___",
    answer: "1 3/5", accept: ["8/5"],
    hints: [
      "Can you subtract the parts directly? Compare 1/5 and 3/5.",
      "Regroup on the bar: 3 1/5 = 2 6/5. Now the parts are big enough.",
      "Wholes 2 − 1 = 1; parts 6/5 − 3/5 = 3/5 → 1 3/5. (Converting: 16/5 − 8/5 = 8/5 = 1 3/5 ✓)",
    ],
    wrongFeedback:
      "1/5 cannot take away 3/5. Trade one whole for 5 fifths first: 3 1/5 is the same amount as 2 6/5, and now the subtraction works.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate — error analysis",
    question:
      "Omar writes: “1 3/4 + 1 3/4 = 2 6/4, so the answer is 2 6/4.” Find Omar's mistake and write the correct sum.",
    answer: "3 1/2", accept: ["7/2"],
    hints: [
      "Look at 6/4 on the number line — is it bigger than 1?",
      "4 quarters make 1 whole, so 6/4 = 1 whole + 2/4. Carry that whole into the wholes.",
      "2 + 1 1/2 = 3 1/2.",
    ],
    wrongFeedback:
      "Your parts added to 6/4, and 6/4 is more than one whole. Trade 4 quarters for 1 whole and add it to the wholes — the amount stays the same, the name gets simpler.",
  },
  {
    n: 9, type: "short",
    question: "A roll of ribbon is 4 1/6 m long. A piece 2 5/6 m long is cut off. How much ribbon is left?",
    answer: "1 1/3 m", accept: ["4/3", "1 1/3", "8/6"],
    hints: [
      "Parts first: can you take 5/6 away from 1/6? What must happen?",
      "Regroup on the bar: 4 1/6 = 3 7/6. Parts: 7/6 − 5/6.",
      "Wholes 3 − 2 = 1; parts 2/6 = 1/3 → 1 1/3 m. (Converting: 25/6 − 17/6 = 8/6 = 4/3 = 1 1/3 ✓)",
    ],
    wrongFeedback:
      "The part cannot come out directly: 1/6 is smaller than 5/6. Regroup first — 4 1/6 is the same amount as 3 7/6 — then wholes 3 − 2 = 1 and parts 7/6 − 5/6 = 2/6 = 1/3. Ribbon left: 1 1/3 m, less than the roll you started with.",
    visual: {
      kind: "fraction",
      bars: [],
      line: {
        max: 5,
        divisions: 6,
        points: [
          { at: { n: 25, d: 6 }, label: "4 1/6" },
          { at: { n: 8, d: 6 }, label: "1 1/3", tone: "result" },
        ],
        jumps: [{ from: { n: 25, d: 6 }, to: { n: 8, d: 6 }, label: "− 2 5/6" }],
      },
      caption: "4 1/6 cut back by 2 5/6 leaves 1 1/3 m.",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate — estimate, then compute",
    question: "Estimate, then compute exactly: 3 5/8 + 1 7/8. (Give the exact answer; the estimate should be about 6.)",
    answer: "5 1/2", accept: ["Estimate ≈ 6; exact 5 1/2", "estimate 6, exact 5 1/2", "11/2"],
    hints: [
      "Round each mixed number to the nearest whole — what estimate do you get?",
      "Parts on the bar in eighths: 5/8 + 7/8 passes 8/8 = 1 — how much passes it?",
      "4 + 1 1/2 = 5 1/2, close to the estimate of 6 ✓.",
    ],
    wrongFeedback:
      "The estimate tells you where the answer should land. You still have to compute exactly — then compare the two.",
  },
];
