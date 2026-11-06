// Lesson G7U06 L3 - transcribed from curriculum/content/G7U06-L3-preservation-of-equality.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G7U06L3_GOAL =
  "I can keep an equation balanced - whatever I do to one side, I do to the other - and use that idea to solve simple equations.";

export const G7U06L3_VOCAB = [
  { term: "Preservation of equality", def: "the rule that an equation stays true if the same operation is applied to both sides." },
  { term: "Balance model", def: "picturing an equation as a balance scale: the two sides have equal weight, and the scale must stay level." },
  { term: "Isolate", def: "get the variable alone on one side of the equation, so its value can be read off." },
  { term: "Inverse operation", def: "an operation that undoes another: subtraction undoes addition, division undoes multiplication." },
];

export const G7U06L3_TEACHING = {
  workedExample:
    "Picture x + 3 = 8 as a balance scale. Left pan: a sealed bag (x marbles, unknown count) plus 3 loose marbles. Right pan: 8 marbles. The scale balances - that is what the equals sign means. Step 1: Goal: find how many marbles are in the bag - isolate x. Step 2: Remove 3 marbles from the LEFT pan. The scale tips... unless the same 3 are removed from the RIGHT pan. Do both: left pan now holds just the bag; right pan holds 5. Step 3: The scale still balances, and it says x = 5. Step 4: Check by substitution (L2's skill): 5 + 3 = 8. The claim is true. Say it plainly: you may add, subtract, multiply or divide - but whatever you do to one side, you must do to the other. That is preservation of equality, and it is the only legal move in equation solving.",
  selfExplanation: {
    prompt: "Why must the 3 be removed from BOTH pans?",
    choices: [
      "Removing it from one pan only would unbalance the scale - the two sides would no longer be equal",
      "Because marbles must be removed in pairs",
      "Because every marble removed from one pan must be replaced on the other pan",
    ],
    answer: "Removing it from one pan only would unbalance the scale - the two sides would no longer be equal",
  },
  paired: "A balance shows x + 4 on the left pan and 11 on the right. Describe the preserving move and solve. -> Remove 4 from both pans: x = 7 (check: 7 + 4 = 11)",
  faded:
    "\"m - 5 = 9. Add ___ to both sides; then m = 14\" -> 5",
  visuals: {
    workedExample: {
      kind: "balance",
      left: { groups: [{ boxes: 1, boxLabel: "x" }, { count: 3 }], label: "x + 3" },
      right: { groups: [{ count: 8 }], label: "8" },
      caption:
      "The starting balance of x + 3 = 8: a sealed x-bag and 3 loose counters level with 8 counters. The preserving move — remove 3 from BOTH pans — leaves the bag level with 5: x = 5.",
    } satisfies VisualSpec,
    paired: {
      kind: "balance",
      left: { groups: [{ boxes: 1, boxLabel: "x" }, { count: 4 }], label: "x + 4" },
      right: { groups: [{ count: 11 }], label: "11" },
      caption:
      "The balance as described: an x-bag and 4 counters level with 11. Remove 4 from both pans and the bag stands alone against what is left on the right.",
    } satisfies VisualSpec,
  },
};

export const G7U06L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "For the equation x + 6 = 10, what must be subtracted from both sides to isolate x, and what is x?",
    answer: "Subtract 6 from both sides; x = 4",
    accept: ["x = 4", "Subtract 6; x = 4", "6; x = 4"],
    visual: {
      kind: "balance",
      left: { groups: [{ boxes: 1, boxLabel: "x" }, { count: 6 }], label: "x + 6" },
      right: { groups: [{ count: 10 }], label: "10" },
      caption:
      "x + 6 = 10 as a balance: the 6 loose counters sit with x on the left pan. Whatever is removed from that pan must also leave the right pan — name that move, then read x.",
    },
    hints: [
      "Picture the balance: what is sitting with x on the left pan?",
      "Six loose units sit with x. Removing them from the left means removing them from the right as well.",
      "x = 10 - 6 = 4. Check: 4 + 6 = 10.",
    ],
    wrongFeedback:
      "Subtract 6 from BOTH sides: x = 10 - 6 = 4. Check by substituting: 4 + 6 = 10.",
  },
  {
    n: 2, type: "short",
    question: "A balance shows a bag plus 2 loose counters on the left and 9 counters on the right (x + 2 = 9). After the preserving move, how many counters are in the bag?",
    answer: "7",
    visual: {
      kind: "balance",
      left: { groups: [{ boxes: 1, boxLabel: "x" }, { count: 2 }], label: "x + 2" },
      right: { groups: [{ count: 9 }], label: "9" },
      caption:
      "The balance in the question, drawn as described: a bag and 2 loose counters level with 9. After the preserving move, the right pan holds only what the bag balances.",
    },
    hints: [
      "What single move removes the loose counters from the left pan legally?",
      "Remove 2 from BOTH pans: the right pan drops from 9 to 7.",
      "The bag balances 7 counters: x = 7.",
    ],
    wrongFeedback:
      "Remove 2 from both pans: the bag balances 9 - 2 = 7 counters, so x = 7.",
  },
  {
    n: 3, type: "mc",
    question: "For the equation 3x = 15, which move preserves equality and isolates x?",
    choices: ["Add 3 to both sides", "Divide both sides by 3", "Subtract 15 from both sides", "Multiply both sides by 3"],
    answer: "Divide both sides by 3",
    visual: {
      kind: "balance",
      left: { groups: [{ boxes: 3, boxLabel: "x" }], label: "3x" },
      right: { groups: [{ count: 15 }], label: "15" },
      caption:
      "3x = 15 as a balance: three x-bags level with 15. The 3 is ATTACHED to x by multiplication — the preserving move must undo that attachment on both pans at once.",
    },
    hints: [
      "How is the 3 attached to x - added, or multiplied?",
      "3x means 3 x x. The inverse of multiplication is division, applied to both sides.",
      "3x / 3 = x and 15 / 3 = 5, so x = 5. Check: 3(5) = 15.",
    ],
    wrongFeedback:
      "3x means 3 multiplied by x, so the inverse is division: divide both sides by 3, giving x = 5. Check: 3(5) = 15.",
  },
  {
    n: 4, type: "short",
    question: "Solve m - 4 = 9 using preservation of equality. State the move you make.",
    answer: "Add 4 to both sides; m = 13",
    accept: ["m = 13", "Add 4; m = 13"],
    visual: {
      kind: "balance",
      left: { groups: [{ boxes: 1, boxLabel: "m" }, { count: 4, crossed: 4, tone: "b" }], label: "m − 4" },
      right: { groups: [{ count: 9 }], label: "9" },
      caption:
      "m − 4 = 9 as a balance: the m-bag with 4 counters crossed out — taken away. Undo a taking-away by restoring the 4, to BOTH pans, and m stands alone.",
    },
    hints: [
      "The 4 was subtracted from m. What is the inverse operation?",
      "Add 4 - to the left to cancel the -4, and to the right to keep the balance.",
      "m = 9 + 4 = 13. Check: 13 - 4 = 9.",
    ],
    wrongFeedback:
      "The inverse of subtracting 4 is adding 4 - to both sides: m = 9 + 4 = 13. Check: 13 - 4 = 9.",
  },
  {
    n: 5, type: "short",
    question: "A sealed bag of marbles plus 5 loose marbles balances 17 loose marbles. How many marbles are in the bag?",
    answer: "12",
    visual: {
      kind: "balance",
      left: { groups: [{ boxes: 1, boxLabel: "b" }, { count: 5 }], label: "b + 5" },
      right: { groups: [{ count: 17 }], label: "17" },
      caption:
      "The sealed bag and its 5 loose marbles, level with 17 loose marbles — the balance in the story, drawn. Remove the same 5 from both pans and count what the bag balances.",
    },
    hints: [
      "Write the balance as an equation with b for the bag.",
      "b + 5 = 17. Remove 5 from both sides.",
      "b = 12. Check: 12 + 5 = 17.",
    ],
    wrongFeedback:
      "Write the balance as b + 5 = 17 and remove 5 from both sides: b = 12. Check: 12 + 5 = 17.",
  },
  {
    n: 6, type: "mc",
    question: "Which action does NOT preserve equality?",
    choices: ["Add 7 to both sides", "Multiply both sides by 2", "Add 7 to the left side only", "Subtract 3 from both sides"],
    answer: "Add 7 to the left side only",
    hints: [
      "The balance rule names one requirement. What is it?",
      "A, B and D each do the same thing to both sides. C changes only one side - the scale tips.",
      "C breaks equality; the equation would no longer be true.",
    ],
    wrongFeedback:
      "Preservation of equality requires the SAME operation on BOTH sides. Adding 7 to the left side only tips the scale - that action does not preserve equality.",
  },
  {
    n: 7, type: "short",
    question: "Solve x/2 = 8 using preservation of equality. State the move you make.",
    answer: "Multiply both sides by 2; x = 16",
    accept: ["x = 16", "Multiply by 2; x = 16"],
    visual: {
      kind: "array",
      layout: "groups",
      clusters: [{ dots: [{ tone: "a", count: 8 }] }, { dots: [{ tone: "a", count: 8 }] }],
      joiner: "+",
      caption:
      "x/2 = 8 drawn as its meaning: the unknown whole split into 2 equal parts, and each part is 8. Rebuild the whole from its parts — that rebuilding, done to both sides, is the preserving move.",
    },
    hints: [
      "x is divided by 2. What is the inverse of division?",
      "Multiply - both sides, to preserve equality: (x/2) x 2 = x, and 8 x 2 = 16.",
      "x = 16. Check: 16/2 = 8.",
    ],
    wrongFeedback:
      "x is divided by 2, so multiply both sides by 2: x = 8 x 2 = 16. Check: 16/2 = 8.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Ana solves 2x = 14 by subtracting 2 from both sides and announces x = 12. Find Ana's mistake and solve the equation correctly.",
    answer: "Ana used the wrong inverse: 2x means 2 x x, so subtracting 2 does not undo it. Divide both sides by 2: x = 7",
    accept: ["x = 7", "Divide both sides by 2; x = 7"],
    visual: {
      kind: "balance",
      left: { groups: [{ boxes: 2, boxLabel: "x" }], label: "2x" },
      right: { groups: [{ count: 14 }], label: "14" },
      caption:
      "2x = 14 as a balance: two x-bags level with 14. Ana subtracted 2 — picture what that leaves on this left pan: still two bags, just lighter. The move that isolates one bag must split both pans, not lighten them.",
    },
    hints: [
      "Check Ana's answer first: substitute x = 12 into 2x = 14. Does it balance?",
      "2 x 12 = 24, not 14 - the answer is wrong, so the move was wrong. How is the 2 attached to x?",
      "It is multiplied. The inverse is division: 2x / 2 = x, 14 / 2 = 7. x = 7, and 2(7) = 14.",
    ],
    wrongFeedback:
      "Look at how the number is attached. 2x is multiplication, so only division undoes it. Subtracting 2 just makes a mess - check your answer and see.",
  },
  {
    n: 9, type: "short",
    question: "Three identical boxes on a scale balance exactly with 24 kg of weights. Write the equation for one box's mass and solve it using preservation of equality.",
    answer: "3b = 24; divide both sides by 3; b = 8 kg",
    accept: ["b = 8 kg", "8 kg", "3b = 24; b = 8"],
    visual: {
      kind: "balance",
      left: { groups: [{ boxes: 3, boxLabel: "b" }], label: "3b" },
      right: { groups: [{ count: 24 }], label: "24" },
      caption:
      "The scale in the question, drawn: three identical b-boxes level with 24 kg. One box is one equal part of the right pan — split both pans into that many parts.",
    },
    hints: [
      "Three identical boxes - how is the unknown attached to the 3?",
      "3b = 24. The inverse of multiplying by 3 is dividing by 3, on both sides.",
      "b = 8 kg. Check: 3 x 8 = 24.",
    ],
    wrongFeedback:
      "Three identical boxes give 3b = 24. Divide both sides by 3: b = 8 kg. Check: 3 x 8 = 24.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - full solve with verification",
    question: "Solve x - 7 = 15 using preservation of equality, and verify your answer by substitution.",
    answer: "Add 7 to both sides: x = 22. Verification: 22 - 7 = 15",
    accept: ["x = 22", "x = 22; 22 - 7 = 15"],
    visual: {
      kind: "balance",
      left: { groups: [{ boxes: 1, boxLabel: "x" }, { count: 7, crossed: 7, tone: "b" }], label: "x − 7" },
      right: { groups: [{ count: 15 }], label: "15" },
      caption:
      "x − 7 = 15 as a balance: the x-bag with 7 crossed out. Restore the crossed 7 to both pans to isolate the bag — then verify by putting your value back into this same starting balance.",
    },
    hints: [
      "Which operation undoes \"- 7,\" and where must it be applied?",
      "Add 7 to both sides: x = 15 + 7 = 22.",
      "Verify by substituting back into the ORIGINAL equation: 22 - 7 = 15. An answer is not finished until it survives this check.",
    ],
    wrongFeedback:
      "Use the inverse operation on BOTH sides: x - 7 = 15, so add 7 to both sides and x = 22. Then verify in the original equation: 22 - 7 = 15. The x = 22 answer stands - the verification is what makes the solution complete.",
  },
];
