// Lesson G8U05 L4 - transcribed from curriculum/content/G8U05-linear-equations.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G8U05L4_GOAL =
  "I can solve equations with the variable on both sides by collecting the variable terms on one side and the constants on the other - including equations that also need conversion (L2) or expansion (L3) first - and verify the solution against BOTH sides of the original equation.";

export const G8U05L4_VOCAB = [
  { term: "Variable term", def: "a term containing the variable, like 5x or (3/4)x, wherever it appears in the equation." },
  { term: "Constant term", def: "a term with no variable, like +3 or -8." },
  { term: "Collect", def: "to gather all variable terms onto one side of the equation and all constant terms onto the other, using preservation of equality." },
  { term: "Equivalent equation", def: "same solution, new clothing (review from L2): every collecting move produces one." },
];

export const G8U05L4_TEACHING = {
  workedExample:
    "Solve 5x + 3 = 2x + 12. Step 1: Picture the balance: five bags and 3 loose units on the left pan; two bags and 12 loose units on the right. Step 2: Remove 2 bags from BOTH pans (preservation of equality): 3x + 3 = 12. Step 3: Remove 3 loose units from both pans: 3x = 9. Step 4: Divide both sides by 3: x = 3. Step 5: Verify against BOTH sides of the original: left 5(3) + 3 = 18; right 2(3) + 12 = 18. The two sides agree - that agreement is the whole point of the form. Say it plainly: variables on both sides is not a new kind of equation. It is the same balance with bags on both pans: unload the smaller bag-pile from both sides, then solve what remains.",
  selfExplanation: {
    prompt: "Why do we subtract 2x - the smaller variable term - rather than 5x?",
    choices: [
      "Either works, but subtracting the smaller term keeps the collected coefficient positive, which avoids sign slips",
      "Because 5x is on the left and the left is untouchable",
      "Because you can only subtract a term from the side it started on",
    ],
    answer: "Either works, but subtracting the smaller term keeps the collected coefficient positive, which avoids sign slips",
  },
  paired: "Solve 6x + 1 = 3x + 10 -> x = 3 (subtract 3x: 3x + 1 = 10; 3x = 9; check: 6(3) + 1 = 19 and 3(3) + 10 = 19)",
  faded:
    "\"7x - 2 = 4x + 7: subtract 4x from both sides to get 3x - 2 = 7, then 3x = 9, so x = ___\" -> 3",
  visuals: {
    workedExample: {
      kind: "balance",
      left: { groups: [{ boxes: 5, boxLabel: "x" }, { count: 3 }], label: "5x + 3" },
      right: { groups: [{ boxes: 2, boxLabel: "x" }, { count: 12 }], label: "2x + 12" },
      caption:
        "The balance the worked example pictures: five bags and 3 loose units against two bags and 12 loose units. Unload 2 bags from BOTH pans, then 3 loose units from both: 3x = 9, so x = 3 — and both sides of the original rebuild 18.",
    } satisfies VisualSpec,
    paired: {
      kind: "balance",
      left: { groups: [{ boxes: 6, boxLabel: "x" }, { count: 1 }], label: "6x + 1" },
      right: { groups: [{ boxes: 3, boxLabel: "x" }, { count: 10 }], label: "3x + 10" },
      caption:
        "Bags on both pans again: unload the smaller bag-pile, 3x, from both sides and the pans read 3x + 1 = 10. The solution balances both original sides at 19.",
    } satisfies VisualSpec,
  },
};

export const G8U05L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Solve 4x + 1 = 2x + 7.",
    answer: "x = 3",
    visual: {
      kind: "balance",
      left: { groups: [{ boxes: 4, boxLabel: "x" }, { count: 1 }], label: "4x + 1" },
      right: { groups: [{ boxes: 2, boxLabel: "x" }, { count: 7 }], label: "2x + 7" },
      caption:
        "Unload the smaller bag-pile from both pans first, then the loose units. Verify against BOTH original pans — each side must rebuild the same total.",
    },
    hints: [
      "Get the variable terms onto one side: what do you subtract from BOTH sides?",
      "Subtract 2x: 2x + 1 = 7. Then subtract 1: 2x = 6.",
      "x = 3. Verify: 4(3) + 1 = 13 and 2(3) + 7 = 13.",
    ],
    wrongFeedback: "Collect before dividing: subtract 2x from both sides (2x + 1 = 7), then subtract 1: 2x = 6, so x = 3. Check both sides: 13 = 13.",
  },
  {
    n: 2, type: "short",
    question: "Solve 7x - 5 = 3x + 11.",
    answer: "x = 4",
    visual: {
      kind: "balance",
      left: { groups: [{ boxes: 7, boxLabel: "x" }, { count: 5, crossed: 5, tone: "b" }], label: "7x − 5" },
      right: { groups: [{ boxes: 3, boxLabel: "x" }, { count: 11 }], label: "3x + 11" },
      caption:
        "The crossed counters are the 5 taken away on the left pan. Collect bags to one side and loose units to the other — restoring the crossed 5 to both pans is part of the collecting.",
    },
    hints: [
      "Collect the variable terms on the left by subtracting 3x from both sides.",
      "4x - 5 = 11, so 4x = 16.",
      "x = 4. Verify: 7(4) - 5 = 23 and 3(4) + 11 = 23.",
    ],
    wrongFeedback: "Collect both kinds of term: subtract 3x (4x - 5 = 11), then add 5: 4x = 16, so x = 4. Check: 7(4) - 5 = 23 and 3(4) + 11 = 23.",
  },
  {
    n: 3, type: "mc",
    question: "The solution of 5x = 3x + 8 is:",
    choices: ["2", "4", "8", "16"], answer: "4",
    visual: {
      kind: "balance",
      left: { groups: [{ boxes: 5, boxLabel: "x" }], label: "5x" },
      right: { groups: [{ boxes: 3, boxLabel: "x" }, { count: 8 }], label: "3x + 8" },
      caption:
        "One pan is bags alone; the other is bags plus loose units. Unload the smaller bag-pile from both pans and what remains is a single division — match its result to a choice.",
    },
    hints: [
      "Subtract 3x from both sides - what is left?",
      "2x = 8.",
      "x = 4. Verify: 5(4) = 20 and 3(4) + 8 = 20.",
    ],
    wrongFeedback: "Subtract 3x from both sides first: 2x = 8, so x = 4. Check: 5(4) = 20 and 3(4) + 8 = 20.",
  },
  {
    n: 4, type: "short",
    question: "Solve 6x - 9 = 2x + 3.",
    answer: "x = 3",
    visual: {
      kind: "balance",
      left: { groups: [{ boxes: 6, boxLabel: "x" }, { count: 9, crossed: 9, tone: "b" }], label: "6x − 9" },
      right: { groups: [{ boxes: 2, boxLabel: "x" }, { count: 3 }], label: "2x + 3" },
      caption:
        "Two collections: bags to one side, loose units to the other. The crossed 9 must be restored to both pans as part of the second collection — track both moves before dividing.",
    },
    hints: [
      "Two collections are needed - variables to one side, constants to the other. Start by subtracting 2x from both sides.",
      "4x - 9 = 3, so 4x = 12.",
      "x = 3. Verify: 6(3) - 9 = 9 and 2(3) + 3 = 9.",
    ],
    wrongFeedback: "Two collections are needed: subtract 2x (4x - 9 = 3), then add 9: 4x = 12, so x = 3. Check both sides: 9 = 9.",
  },
  {
    n: 5, type: "short",
    question: "Gym A charges a $30 sign-up fee plus $10 per month. Gym B charges a $50 sign-up fee plus $6 per month. After how many months will the total cost of the two gyms be exactly the same?",
    answer: "5 months", accept: ["m = 5", "5"],
    hints: [
      "Write each gym's total cost as an expression in m months, then set the two expressions equal.",
      "30 + 10m = 50 + 6m. Subtract 6m from both sides: 4m + 30 = 50.",
      "4m = 20, so m = 5 months. Verify: A costs 30 + 10(5) = $80; B costs 50 + 6(5) = $80.",
    ],
    wrongFeedback: "Set the two totals equal: 30 + 10m = 50 + 6m. Collect: 4m = 20, so m = 5 months. Check: both gyms cost $80.",
  },
  {
    n: 6, type: "short",
    question: "Solve (3/4)x = (1/4)x + 6.",
    answer: "x = 12",
    hints: [
      "Fractions on both sides: clear them first by multiplying every term by 4.",
      "3x = x + 24. Subtract x from both sides: 2x = 24.",
      "x = 12. Verify: (3/4)(12) = 9 and (1/4)(12) + 6 = 3 + 6 = 9.",
    ],
    wrongFeedback: "Clear the fractions first (multiply every term by 4): 3x = x + 24. Collect: 2x = 24, so x = 12. Check both sides: 9 = 9.",
  },
  {
    n: 7, type: "short",
    question: "Solve 2(x + 3) = 4x - 2.",
    answer: "x = 4",
    hints: [
      "Expand the parentheses first - what does the left side become?",
      "2x + 6 = 4x - 2. Collect: subtract 2x from both sides, so 6 = 2x - 2, and 2x = 8.",
      "x = 4. Verify: 2(4 + 3) = 14 and 4(4) - 2 = 14.",
    ],
    wrongFeedback: "Expand first: 2x + 6 = 4x - 2. Collect: 6 = 2x - 2, so 2x = 8 and x = 4. Check both sides: 14 = 14.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Jordan solves 6x + 2 = 4x + 10. His first step is correct: subtracting 4x from both sides gives 2x + 2 = 10. But then he writes 2x = 12 and finishes with x = 6. Find his mistake, solve correctly, and verify.",
    answer: "x = 4", accept: ["Jordan's second step ADDED 2 to the right side instead of subtracting it: from 2x + 2 = 10, isolating 2x requires subtracting 2, giving 2x = 8, not 12. (His answer fails: 6(6) + 2 = 38 but 4(6) + 10 = 34.) Correct: x = 4. Verification: 6(4) + 2 = 26 and 4(4) + 10 = 26.", "Jordan added 2 instead of subtracting 2; correct answer x = 4"],
    visual: {
      kind: "balance",
      left: { groups: [{ boxes: 6, boxLabel: "x" }, { count: 2 }], label: "6x + 2" },
      right: { groups: [{ boxes: 4, boxLabel: "x" }, { count: 10 }], label: "4x + 10" },
      caption:
        "The original balance, before any of Jordan's steps: his first unloading was right, so audit only what happens after the pans read 2x + 2 = 10. Test his x = 6 in THESE pans — the two sides must rebuild the same total.",
    },
    hints: [
      "Judge the answer first: substitute x = 6 into BOTH sides of the original equation.",
      "Left side 38, right side 34 - not equal, so an error exists. His first line is right (2x + 2 = 10); now audit the second: to undo +2 you subtract 2, so 2x = 10 - 2 = 8, not 12.",
      "x = 4. Verify: 26 = 26.",
    ],
    wrongFeedback: "Jordan's collecting step was right; the slip came next - to undo +2 you subtract 2, you never add it. From 2x + 2 = 10: 2x = 8, so x = 4. His x = 6 fails (38 ≠ 34); x = 4 gives 26 on both sides.",
  },
  {
    n: 9, type: "short",
    question: "Solve 9x + 4 = 5x - 8.",
    answer: "x = -3",
    visual: {
      kind: "balance",
      left: { groups: [{ boxes: 9, boxLabel: "x" }, { count: 4 }], label: "9x + 4" },
      right: { groups: [{ boxes: 5, boxLabel: "x" }, { count: 8, crossed: 8, tone: "b" }], label: "5x − 8" },
      caption:
        "The crossed counters on the right pan are the 8 taken away there. Collect the bags leftward and the loose units rightward — a negative landing is a legitimate balance, and both original pans must still rebuild it.",
    },
    hints: [
      "Subtract 5x from both sides to collect the variables on the left.",
      "4x + 4 = -8, so 4x = -12. A negative solution is legitimate - keep going.",
      "x = -3. Verify: 9(-3) + 4 = -23 and 5(-3) - 8 = -23.",
    ],
    wrongFeedback: "Keep each sign with its term: subtract 5x (4x + 4 = -8), then subtract 4: 4x = -12, so x = -3. A negative solution is legitimate. Check both sides: -23 = -23.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Solve (1/2)x + 6 = (3/4)x + 1. It is given that substituting x = 20 gives (1/2)(20) + 6 = 16 on the left and (3/4)(20) + 1 = 16 on the right.",
    answer: "x = 20", accept: ["x = 20. Convert (x4): 2x + 24 = 3x + 4; collect (subtract 2x): 24 = x + 4; so x = 20. Verification: left (1/2)(20) + 6 = 10 + 6 = 16; right (3/4)(20) + 1 = 15 + 1 = 16."],
    hints: [
      "Two different denominators - convert before collecting: multiply every term by 4.",
      "2x + 24 = 3x + 4. Subtract 2x from both sides: 24 = x + 4.",
      "x = 20. Verify in the ORIGINAL: 16 = 16 - both sides computed separately, both from the original equation.",
    ],
    wrongFeedback: "Convert before you collect: multiply every term by 4 - 2x + 24 = 3x + 4. Subtract 2x: 24 = x + 4, so x = 20. Verify against both sides of the original: 16 = 16.",
  },
];
