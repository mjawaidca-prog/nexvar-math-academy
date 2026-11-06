// Lesson G7U06 L5 - transcribed from curriculum/content/G7U06-L5-one-step-equations-whole-numbers.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G7U06L5_GOAL =
  "I can model and solve one-step equations of the forms ax = b and x/a = b (whole numbers throughout), and verify every solution by substitution.";

export const G7U06L5_VOCAB = [
  { term: "Coefficient", def: "the number multiplying the variable in a term: in 4x, the coefficient is 4." },
  { term: "Whole number", def: "0, 1, 2, 3, ... - the counting numbers and zero. In this lesson a, b and the answers are whole numbers." },
  { term: "Inverse operation", def: "division undoes multiplication; multiplication undoes division (review from L3, now the main tool)." },
  { term: "Arrow diagram", def: "a picture of an operation as an arrow (x -x4-> 4x) and its undoing as the reverse arrow (4x -/4-> x)." },
];

export const G7U06L5_TEACHING = {
  workedExample:
    "Solve 3x = 18. Step 1: Draw the arrow: x -x3-> 18. Solving means walking the arrow BACKWARDS. Step 2: The reverse of x3 is /3. Apply it to both sides (preservation of equality): x = 18 / 3 = 6. Step 3: Verify by substitution: 3(6) = 18. Balance view, in words: three identical bags balance 18 marbles; one bag balances 18 / 3 = 6. The arrow and the balance are the same idea in two costumes.",
  selfExplanation: {
    prompt: "Why do we divide by the coefficient to solve ax = b?",
    choices: [
      "Because division is the inverse of the multiplication that attaches the coefficient to x",
      "Because answers are usually smaller than b",
      "Because the coefficient is always the largest number in the equation",
    ],
    answer: "Because division is the inverse of the multiplication that attaches the coefficient to x",
  },
  paired: "Solve and verify 5x = 45. -> x = 9; check: 5(9) = 45",
  faded:
    "\"6x = 42: x = 42 / 6 = ___\" -> 7",
  visuals: {
    workedExample: {
      kind: "balance",
      left: { groups: [{ boxes: 3, boxLabel: "x" }], label: "3x" },
      right: { groups: [{ count: 18 }], label: "18" },
      caption:
      "The balance view of 3x = 18: three identical x-bags level with 18 marbles. Walking the arrow backwards is splitting both pans into 3 equal parts — one bag balances one part, 6.",
    } satisfies VisualSpec,
    paired: {
      kind: "balance",
      left: { groups: [{ boxes: 5, boxLabel: "x" }], label: "5x" },
      right: { groups: [{ count: 45 }], label: "45" },
      caption:
      "Five x-bags level with 45. Split both pans into 5 equal parts: one part of the right pan is one bag's count, 9 — then verify by rebuilding the balance.",
    } satisfies VisualSpec,
  },
};

export const G7U06L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Solve 5x = 35.",
    answer: "x = 7", accept: ["x=7", "7"],
    visual: {
      kind: "balance",
      left: { groups: [{ boxes: 5, boxLabel: "x" }], label: "5x" },
      right: { groups: [{ count: 35 }], label: "35" },
      caption:
      "5x = 35 as a balance: five x-bags level with 35. Reverse the ×5 arrow by splitting both pans into 5 equal parts — one part is x.",
    },
    hints: [
      "Draw the arrow: x is multiplied by what?",
      "Reverse the arrow - divide both sides by 5.",
      "x = 35 / 5 = 7. Verify: 5(7) = 35.",
    ],
    wrongFeedback:
      "5x is multiplication, so divide both sides by 5: x = 35 / 5 = 7. Verify: 5(7) = 35.",
  },
  {
    n: 2, type: "short",
    question: "Solve x/4 = 6.",
    answer: "x = 24", accept: ["x=24", "24"],
    visual: {
      kind: "array",
      layout: "groups",
      clusters: [{ dots: [{ tone: "a", count: 6 }] }, { dots: [{ tone: "a", count: 6 }] }, { dots: [{ tone: "a", count: 6 }] }, { dots: [{ tone: "a", count: 6 }] }],
      joiner: "+",
      caption:
      "x/4 = 6 drawn as its meaning: the unknown whole was split into 4 equal parts, and every part is 6. The whole — the ? this picture does not total — is the four parts rebuilt.",
    },
    hints: [
      "The unknown was split into how many equal parts, and how big is each part?",
      "Rebuild the whole: multiply both sides by 4.",
      "x = 6 x 4 = 24. Verify: 24/4 = 6.",
    ],
    wrongFeedback:
      "x was divided by 4, so rebuild the whole by multiplying both sides by 4: x = 6 x 4 = 24. Verify: 24/4 = 6.",
  },
  {
    n: 3, type: "mc",
    question: "The solution of 3x = 21 is:",
    choices: ["24", "18", "7", "63"], answer: "7",
    visual: {
      kind: "balance",
      left: { groups: [{ boxes: 3, boxLabel: "x" }], label: "3x" },
      right: { groups: [{ count: 21 }], label: "21" },
      caption:
      "3x = 21 as a balance: three x-bags level with 21. For ax = b the solution is SMALLER than b — split both pans into 3 equal parts and test each choice by rebuilding this balance.",
    },
    hints: [
      "Eliminate with the sanity check: for ax = b, is the answer bigger or smaller than b?",
      "Smaller than 21 - A and D are impossible; B would come from subtracting. Divide: 21 / 3.",
      "x = 7. Verify: 3(7) = 21.",
    ],
    wrongFeedback:
      "For 3x = 21 the answer must be smaller than 21. Divide both sides by 3: x = 7. Verify: 3(7) = 21.",
  },
  {
    n: 4, type: "short",
    question: "Solve m/7 = 4.",
    answer: "m = 28", accept: ["m=28", "28"],
    visual: {
      kind: "array",
      layout: "groups",
      clusters: [{ dots: [{ tone: "a", count: 4 }] }, { dots: [{ tone: "a", count: 4 }] }, { dots: [{ tone: "a", count: 4 }] }, { dots: [{ tone: "a", count: 4 }] }, { dots: [{ tone: "a", count: 4 }] }, { dots: [{ tone: "a", count: 4 }] }, { dots: [{ tone: "a", count: 4 }] }],
      joiner: "+",
      caption:
      "m/7 = 4 drawn as its meaning: the whole was split into 7 equal parts of 4. Rebuild the whole — multiply the part by the number of parts — instead of hunting for a smaller answer.",
    },
    hints: [
      "Arrow first: m was divided by 7. What is the reverse arrow?",
      "Multiply both sides by 7: m = 4 x 7.",
      "m = 28. Verify: 28/7 = 4.",
    ],
    wrongFeedback:
      "m was divided by 7, so multiply both sides by 7: m = 4 x 7 = 28. Verify: 28/7 = 4.",
  },
  {
    n: 5, type: "short",
    question: "Six identical bags of flour have a total mass of 48 kg. Model with an equation and find the mass of one bag.",
    answer: "8 kg", accept: ["8", "w = 8 kg", "w = 8"],
    visual: {
      kind: "balance",
      left: { groups: [{ boxes: 6, boxLabel: "w" }], label: "6w" },
      right: { groups: [{ count: 24 }, { count: 24, tone: "a" }], label: "48" },
      caption:
      "Six identical w-bags — one per bag of flour — level with 48 kg, drawn as two piles of 24. One bag is one equal part of the right pan: split both pans into 6.",
    },
    hints: [
      "Let w be one bag's mass. Six bags - how does w combine with 6 in the equation?",
      "6w = 48. Divide both sides by 6.",
      "w = 8 kg. Verify: 6 x 8 = 48.",
    ],
    wrongFeedback:
      "Six bags give 6w = 48. Divide both sides by 6: w = 8 kg. Verify: 6 x 8 = 48.",
  },
  {
    n: 6, type: "mc",
    question: "The solution of x/5 = 9 is:",
    choices: ["45", "4", "14", "5/9"], answer: "45",
    visual: {
      kind: "array",
      layout: "groups",
      clusters: [{ dots: [{ tone: "a", count: 9 }] }, { dots: [{ tone: "a", count: 9 }] }, { dots: [{ tone: "a", count: 9 }] }, { dots: [{ tone: "a", count: 9 }] }, { dots: [{ tone: "a", count: 9 }] }],
      joiner: "+",
      caption:
      "x/5 = 9 drawn as its meaning: 5 equal parts, every part 9. The whole is much BIGGER than 9 — rebuild it from all five parts before choosing.",
    },
    hints: [
      "Sanity check first: should x be bigger or smaller than 9?",
      "x was split into 5 parts of 9, so x is much bigger. Multiply both sides by 5.",
      "x = 45. Verify: 45/5 = 9. (B subtracts, C adds - the two classic wrong operations.)",
    ],
    wrongFeedback:
      "x was split into 5 parts of 9, so x is much bigger than 9: multiply both sides by 5 to get x = 45. Verify: 45/5 = 9.",
  },
  {
    n: 7, type: "short",
    question: "Solve 9k = 72.",
    answer: "k = 8", accept: ["k=8", "8"],
    visual: {
      kind: "balance",
      left: { groups: [{ boxes: 9, boxLabel: "k" }], label: "9k" },
      right: { groups: [{ count: 36 }, { count: 36, tone: "a" }], label: "72" },
      caption:
      "Nine k-bags level with 72, drawn as two piles of 36. The coefficient is 9, so split both pans into 9 equal parts — one part is k.",
    },
    hints: [
      "What is the coefficient of k, and what is its inverse operation?",
      "Divide both sides by 9: k = 72 / 9.",
      "k = 8. Verify: 9(8) = 72.",
    ],
    wrongFeedback:
      "Divide both sides by the coefficient, 9: k = 72 / 9 = 8. Verify: 9(8) = 72.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Kim solves 4x = 36 by subtracting 4 from both sides and gets x = 32. Find Kim's mistake, solve correctly, and verify.",
    answer: "Kim used subtraction, but 4x is multiplication - its inverse is division. Divide both sides by 4: x = 9. Verification: 4(9) = 36",
    accept: ["x = 9", "x = 9; verification: 4(9) = 36"],
    visual: {
      kind: "balance",
      left: { groups: [{ boxes: 4, boxLabel: "x" }], label: "4x" },
      right: { groups: [{ count: 36 }], label: "36" },
      caption:
      "4x = 36 as a balance: four x-bags level with 36. Kim subtracted 4 — picture her left pan afterwards: still four bags. Test her answer in this balance, then use the move that splits both pans into 4.",
    },
    hints: [
      "Judge the answer before the method: substitute 32 into 4x = 36.",
      "4 x 32 = 128 - nowhere near 36. So the operation was wrong. How is the 4 attached to x?",
      "Multiplied. Undo with division: x = 36 / 4 = 9, and 4(9) = 36.",
    ],
    wrongFeedback:
      "4x is a multiplication, not an addition. Subtraction cannot undo it. Check your answer: 4 x 32 is 128, not 36 - the check told you the operation was wrong.",
  },
  {
    n: 9, type: "short",
    question: "A rope is cut into 8 equal pieces, and each piece is 5 m long. Model with an equation and find the rope's original length.",
    answer: "40 m", accept: ["40", "L = 40 m", "L = 40"],
    visual: {
      kind: "array",
      layout: "groups",
      clusters: [{ dots: [{ tone: "a", count: 5 }] }, { dots: [{ tone: "a", count: 5 }] }, { dots: [{ tone: "a", count: 5 }] }, { dots: [{ tone: "a", count: 5 }] }, { dots: [{ tone: "a", count: 5 }] }, { dots: [{ tone: "a", count: 5 }] }, { dots: [{ tone: "a", count: 5 }] }, { dots: [{ tone: "a", count: 5 }] }],
      joiner: "+",
      caption:
      "L/8 = 5 drawn as the cut rope: 8 equal pieces, every piece 5 m. The original length is all eight pieces rejoined — the whole this picture does not total.",
    },
    hints: [
      "The whole rope L was DIVIDED into 8 - write that as the equation.",
      "L/8 = 5. Undo the division by multiplying both sides by 8.",
      "L = 40 m. Verify: 40/8 = 5.",
    ],
    wrongFeedback:
      "The rope gives L/8 = 5. Undo the division by multiplying both sides by 8: L = 40 m. Verify: 40/8 = 5.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - both forms, both verified",
    question: "Solve and verify BOTH equations: (a) 7x = 84  (b) x/6 = 11.",
    answer: "(a) x = 12 (b) x = 66",
    accept: ["12; 66", "12, 66", "(a) 12 (b) 66", "x = 12 and x = 66"],
    visual: {
      kind: "balance",
      left: { groups: [{ boxes: 7, boxLabel: "x" }], label: "7x" },
      right: { groups: [{ count: 42 }, { count: 42, tone: "a" }], label: "84" },
      caption:
      "Part (a), 7x = 84, as a balance: seven x-bags level with 84, drawn as two piles of 42. Split both pans into 7. Part (b) runs the opposite way — its whole was split into 6 parts of 11.",
    },
    hints: [
      "Treat them as opposite arrows: in (a) you split 84; in (b) you rebuild from 11.",
      "(a) Divide both sides by 7: 84 / 7 = 12. (b) Multiply both sides by 6: 11 x 6 = 66.",
      "Now verify each in its original equation - both balance. Notice (a)'s answer is smaller than 84 and (b)'s is bigger than 11, exactly as the sanity check predicts.",
    ],
    wrongFeedback:
      "(a) 7x = 84 is a multiplying equation: divide both sides by 7 to get x = 12. (b) x/6 = 11 is a dividing equation: multiply both sides by 6 to get x = 66. Verify each in its own equation: 7(12) = 84 and 66/6 = 11.",
  },
];
