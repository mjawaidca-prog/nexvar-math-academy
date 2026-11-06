// Lesson G7U06 L6 - transcribed from curriculum/content/G7U06-L6-two-step-equations.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G7U06L6_GOAL =
  "I can model and solve two-step equations of the form ax + b = c (whole numbers throughout) by undoing the operations in reverse order, and verify by substitution.";

export const G7U06L6_VOCAB = [
  { term: "Two-step equation", def: "an equation needing two inverse operations to isolate the variable, like 3x + 4 = 19." },
  { term: "Reverse order", def: "solving undoes operations in the opposite order to the one in which they were applied: the last thing done to x is the first thing undone." },
  { term: "Coefficient", def: "the number multiplying the variable (review from L5): in 3x + 4, the coefficient is 3." },
  { term: "Substitution check", def: "replacing the variable with your answer in the original equation to prove both sides match (the verifying habit from L3-L5)." },
];

export const G7U06L6_TEACHING = {
  workedExample:
    "Solve 3x + 4 = 19. Step 1: Read the forward story of x: first x was MULTIPLIED by 3, then 4 was ADDED. Two arrows: x -x3-> 3x -+4-> 19. Step 2: Walk backwards, so undo the LAST arrow first: subtract 4 from both sides: 3x = 15. Step 3: Now it is an L5 equation. Undo x3: divide both sides by 3: x = 5. Step 4: Verify in the ORIGINAL: 3(5) + 4 = 15 + 4 = 19. Say it plainly: building the equation dressed x up - x3, then +4. Solving undresses it in the reverse order - -4, then /3. Like unwrapping: last layer on, first layer off.",
  selfExplanation: {
    prompt: "Why do we subtract 4 before dividing by 3 in 3x + 4 = 19?",
    choices: [
      "Because the +4 was the last operation applied to 3x, and solving undoes operations in reverse order",
      "Because addition is always undone before multiplication in every equation",
      "Because dividing by 3 first is not allowed when a number is added to the term",
    ],
    answer: "Because the +4 was the last operation applied to 3x, and solving undoes operations in reverse order",
  },
  paired: "Solve and verify 2x + 7 = 15. -> 2x = 8, so x = 4; check: 2(4) + 7 = 15",
  faded:
    "\"5n + 3 = 28: subtract 3 from both sides to get 5n = 25, then n = ___\" -> 5",
  visuals: {
    workedExample: {
      kind: "balance",
      left: { groups: [{ boxes: 3, boxLabel: "x" }, { count: 4 }], label: "3x + 4" },
      right: { groups: [{ count: 19 }], label: "19" },
      caption:
      "3x + 4 = 19 as a balance: three x-bags with a 4-weight on top, level with 19. Unwrap in reverse order — remove the outer layer, the 4, from both pans first (3x = 15), then split into 3: x = 5.",
    } satisfies VisualSpec,
    paired: {
      kind: "balance",
      left: { groups: [{ boxes: 2, boxLabel: "x" }, { count: 7 }], label: "2x + 7" },
      right: { groups: [{ count: 15 }], label: "15" },
      caption:
      "Two x-bags and a 7-weight level with 15. Remove the 7 from both pans (2x = 8), then split what is left into 2 equal parts: x = 4 — and 2(4) + 7 rebuilds this balance.",
    } satisfies VisualSpec,
  },
};

export const G7U06L6_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Solve 2x + 3 = 11.",
    answer: "x = 4", accept: ["x=4", "4"],
    visual: {
      kind: "balance",
      left: { groups: [{ boxes: 2, boxLabel: "x" }, { count: 3 }], label: "2x + 3" },
      right: { groups: [{ count: 11 }], label: "11" },
      caption:
      "2x + 3 = 11 as a balance: two x-bags, then a 3-weight on top. The last layer on is the first layer off — remove the 3 from both pans before splitting anything.",
    },
    hints: [
      "Tell the forward story of x: what was done to it, in what order?",
      "x was doubled, then 3 added. Undo in reverse: subtract 3 from both sides -> 2x = 8.",
      "Divide by 2: x = 4. Verify: 2(4) + 3 = 11.",
    ],
    wrongFeedback:
      "Undo in reverse order: subtract 3 from both sides (2x = 8), then divide by 2: x = 4. Verify: 2(4) + 3 = 11.",
  },
  {
    n: 2, type: "short",
    question: "Solve 4n + 6 = 26.",
    answer: "n = 5", accept: ["n=5", "5"],
    visual: {
      kind: "balance",
      left: { groups: [{ boxes: 4, boxLabel: "n" }, { count: 6 }], label: "4n + 6" },
      right: { groups: [{ count: 26 }], label: "26" },
      caption:
      "Four n-bags and a 6-weight level with 26. Undo the +6 first — it was applied last — then split the remaining pan into 4 equal parts.",
    },
    hints: [
      "Which operation is undone first, and why that one?",
      "The +6 was last, so subtract 6 from both sides: 4n = 20.",
      "Divide by 4: n = 5. Verify: 4(5) + 6 = 26.",
    ],
    wrongFeedback:
      "The +6 was applied last, so undo it first: 4n = 26 - 6 = 20. Then divide by 4: n = 5. Verify: 4(5) + 6 = 26.",
  },
  {
    n: 3, type: "mc",
    question: "The solution of 3x + 5 = 20 is:",
    choices: ["3", "5", "8", "25"], answer: "5",
    visual: {
      kind: "balance",
      left: { groups: [{ boxes: 3, boxLabel: "x" }, { count: 5 }], label: "3x + 5" },
      right: { groups: [{ count: 20 }], label: "20" },
      caption:
      "3x + 5 = 20 as a balance: three x-bags and a 5-weight level with 20. Run the two undo steps on this balance in reverse order, then test each choice by rebuilding it.",
    },
    hints: [
      "Try the undo steps in your head for the whole equation instead of testing options blindly.",
      "Subtract 5: 3x = 15. Divide by 3: x = 5.",
      "B. Verify: 3(5) + 5 = 20. (The distractors fail the same check: A gives 3(3) + 5 = 14; C gives 3(8) + 5 = 29; D gives 3(25) + 5 = 80.)",
    ],
    wrongFeedback:
      "Undo the +5 first: 3x = 20 - 5 = 15. Then divide by 3: x = 5. Verify: 3(5) + 5 = 20.",
  },
  {
    n: 4, type: "short",
    question: "Solve 6m + 4 = 40.",
    answer: "m = 6", accept: ["m=6", "6"],
    visual: {
      kind: "balance",
      left: { groups: [{ boxes: 6, boxLabel: "m" }, { count: 4 }], label: "6m + 4" },
      right: { groups: [{ count: 40 }], label: "40" },
      caption:
      "Six m-bags and a 4-weight level with 40. Reverse order: the 4-weight comes off both pans first, then the remaining counters split into 6 equal parts.",
    },
    hints: [
      "Reverse order: which layer comes off first?",
      "Subtract 4 from both sides: 6m = 36.",
      "Divide by 6: m = 6. Verify: 6(6) + 4 = 40.",
    ],
    wrongFeedback:
      "Subtract 4 from both sides: 6m = 36. Then divide by 6: m = 6. Verify: 6(6) + 4 = 40.",
  },
  {
    n: 5, type: "short",
    question: "A taxi charges a $5 pickup fee plus $2 per kilometre. A ride costs $23 in total. How many kilometres was the ride? Model with an equation and solve it.",
    answer: "9 km", accept: ["9", "k = 9", "k = 9 km"],
    visual: {
      kind: "balance",
      left: { groups: [{ boxes: 2, boxLabel: "k" }, { count: 5 }], label: "2k + 5" },
      right: { groups: [{ count: 23 }], label: "23" },
      caption:
      "The taxi ride as a balance: two k-bags for the kilometres and a 5-weight for the pickup fee, level with the $23 total. Remove the fee from both pans first — only then split what is left into 2.",
    },
    hints: [
      "Let k be the kilometres. The total is built as: per-km charge first, fee added on top. Write it.",
      "2k + 5 = 23. Undo the fee first: subtract 5 from both sides -> 2k = 18.",
      "Divide by 2: k = 9 km. Verify: 2(9) + 5 = 23.",
    ],
    wrongFeedback:
      "The ride gives 2k + 5 = 23. Undo the fee first: 2k = 18, then divide by 2: k = 9 km. Verify: 2(9) + 5 = 23.",
  },
  {
    n: 6, type: "mc",
    question: "The solution of 5x + 9 = 39 is:",
    choices: ["4", "6", "8", "10"], answer: "6",
    visual: {
      kind: "balance",
      left: { groups: [{ boxes: 5, boxLabel: "x" }, { count: 9 }], label: "5x + 9" },
      right: { groups: [{ count: 39 }], label: "39" },
      caption:
      "5x + 9 = 39 as a balance: five x-bags and a 9-weight level with 39. Undo the +9 and one plain one-step equation remains on the pans — solve that, then verify by rebuilding this balance.",
    },
    hints: [
      "Undo the +9 first - what one-step equation remains?",
      "5x = 30. Now divide by the coefficient.",
      "x = 6. Verify: 5(6) + 9 = 39. (A, C, D give 29, 49, 59 - all fail the check.)",
    ],
    wrongFeedback:
      "Undo the +9 first: 5x = 39 - 9 = 30. Then divide by 5: x = 6. Verify: 5(6) + 9 = 39.",
  },
  {
    n: 7, type: "short",
    question: "Solve 8y + 3 = 51.",
    answer: "y = 6", accept: ["y=6", "6"],
    visual: {
      kind: "balance",
      left: { groups: [{ boxes: 8, boxLabel: "y" }, { count: 3 }], label: "8y + 3" },
      right: { groups: [{ count: 26 }, { count: 25, tone: "a" }], label: "51" },
      caption:
      "Eight y-bags and a 3-weight level with 51, drawn as two piles of 26 and 25. Name the two undo steps in order before touching numbers: the outer layer first, then the split into 8.",
    },
    hints: [
      "Name the two undo steps in the right order before touching numbers.",
      "Subtract 3 from both sides: 8y = 48. Then divide by 8.",
      "y = 6. Verify: 8(6) + 3 = 51.",
    ],
    wrongFeedback:
      "Subtract 3 from both sides: 8y = 48. Then divide by 8: y = 6. Verify: 8(6) + 3 = 51.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Zoe solves 2x + 6 = 18 by ADDING 6 to both sides, getting 2x = 24 and x = 12. Find Zoe's mistake, solve correctly, and verify.",
    answer: "Zoe undid the +6 with the same operation instead of its inverse. Correct: subtract 6 from both sides: 2x = 12, then divide by 2: x = 6. Verification: 2(6) + 6 = 18",
    accept: ["x = 6", "x = 6; verification: 2(6) + 6 = 18"],
    visual: {
      kind: "balance",
      left: { groups: [{ boxes: 2, boxLabel: "x" }, { count: 6 }], label: "2x + 6" },
      right: { groups: [{ count: 18 }], label: "18" },
      caption:
      "2x + 6 = 18 as a balance: two x-bags and a 6-weight level with 18. Zoe ADDED 6 — picture this left pan after her move: heavier, and further from x alone. Test her answer here, then undo the +6 with its inverse.",
    },
    hints: [
      "Judge the answer first: substitute 12 into the original equation.",
      "2(12) + 6 = 30, not 18. Wrong - so an undo step was wrong. Which step used an operation that doesn't undo anything?",
      "The first one: +6 is undone by SUBTRACTING 6. Redo: 2x = 18 - 6 = 12, x = 6. Check: 18.",
    ],
    wrongFeedback:
      "Adding 6 does not undo adding 6. Every layer comes off with its inverse operation.",
  },
  {
    n: 9, type: "short",
    question: "After paying a one-time $12 sign-up fee, a streaming plan charges equal monthly payments. Four months of payments plus the fee total $92. How much is each monthly payment? Model with an equation and solve it.",
    answer: "$20", accept: ["20", "p = 20", "p = $20"],
    visual: {
      kind: "balance",
      left: { groups: [{ boxes: 4, boxLabel: "p" }, { count: 12 }], label: "4p + 12" },
      right: { groups: [{ count: 46 }, { count: 46, tone: "a" }], label: "92" },
      caption:
      "The streaming bill as a balance: four p-bags for the monthly payments and a 12-weight for the sign-up fee, level with $92, drawn as two piles of 46. Undo the fee first, then split the rest into 4.",
    },
    hints: [
      "Let p be the monthly payment. Build the total the way the bill does: payments first, fee added.",
      "4p + 12 = 92. Undo in reverse: subtract 12 -> 4p = 80.",
      "Divide by 4: p = $20. Verify: 4(20) + 12 = 92.",
    ],
    wrongFeedback:
      "The bill gives 4p + 12 = 92. Undo the fee first: 4p = 80, then divide by 4: p = $20. Verify: 4(20) + 12 = 92.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - solve and verify, full chain",
    question: "Solve 7x + 5 = 61 and verify your solution by substitution.",
    answer: "x = 8. Verification: 7(8) + 5 = 61",
    accept: ["x = 8", "x=8", "8"],
    visual: {
      kind: "balance",
      left: { groups: [{ boxes: 7, boxLabel: "x" }, { count: 5 }], label: "7x + 5" },
      right: { groups: [{ count: 31 }, { count: 30, tone: "a" }], label: "61" },
      caption:
      "7x + 5 = 61 as a balance: seven x-bags and a 5-weight level with 61, drawn as two piles of 31 and 30. Undo +5, then ×7 — and finish by substituting your value back into THIS balance: both pans must match.",
    },
    hints: [
      "Two operations dress x up: name them in order, then plan the reverse.",
      "Undo +5 first: 7x = 61 - 5 = 56. Then undo x7.",
      "x = 56 / 7 = 8. Verify in the ORIGINAL: 7(8) + 5 = 61 - both sides match, so the chain is proved.",
    ],
    wrongFeedback:
      "Solve in reverse order: undo the +5 first - 7x = 61 - 5 = 56 - then undo the x7: x = 56 / 7 = 8. Verify in the original equation, not the simplified one: 7(8) + 5 = 61.",
  },
];
