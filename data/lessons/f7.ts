// Lesson F7 — transcribed from curriculum/content/U04-F7-mixed-numbers.md
import type { PracticeItem } from "../u04";

export const F7_GOAL =
  "I can add and subtract mixed numbers in two ways — by converting to fractions greater than 1, and by working with wholes and parts separately — and I estimate first so I can tell whether my answer is reasonable.";

export const F7_VOCAB = [
  { term: "Mixed number", def: "a whole number and a fraction written together, like 2 3/5. It names one amount." },
  { term: "Fraction greater than 1", def: "a fraction whose numerator is bigger than its denominator, like 13/5. (You may also see it called an improper fraction. It is not a mistake — it is the same amount as a mixed number.)" },
  { term: "Estimate", def: "a quick, sensible guess for the answer, found by rounding each mixed number to the nearest whole number." },
  { term: "Regroup", def: "trade 1 whole for its fraction parts (for example, 3 1/4 becomes 2 5/4) so a subtraction becomes possible. The amount does not change." },
];

export const F7_TEACHING = {
  workedExample:
    "1 3/4 + 2 1/2. Estimate first: 1 3/4 is close to 2, and 2 1/2 is between 2 and 3, so the sum should land between 4 and 5. Method 1 — wholes and parts separately: wholes 1 + 2 = 3; parts 3/4 + 1/2 = 3/4 + 2/4 = 5/4 = 1 1/4; total 3 + 1 1/4 = 4 1/4. Method 2 — convert to fractions greater than 1: 1 3/4 = 7/4 and 2 1/2 = 5/2 = 10/4; 7/4 + 10/4 = 17/4 = 4 1/4. Same answer both ways — they must agree, because both count the same total amount. Model: bars showing 1 whole + 3 quarters beside 2 wholes + 2 quarters (renamed), beside a number line in quarters: start at 1 3/4, jump 2 wholes, then jump 2/4 more, land on 4 1/4.",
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
  },
  {
    n: 3, type: "mc",
    question: "1 2/3 + 2 1/3 =",
    choices: ["3 3/3", "4", "3", "4 1/3"], answer: "4",
    hints: [
      "Add the wholes, then the parts — do the parts make a whole?",
      "Parts on the bar: 2/3 + 1/3 = 3/3 = 1 whole.",
      "Wholes 1 + 2 = 3, plus 1 more whole from the parts: 4.",
    ],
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
