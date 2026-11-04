// Lesson G8U05 L4 - transcribed from curriculum/content/G8U05-linear-equations.md
import type { PracticeItem } from "../u04";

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
    ],
    answer: "Either works, but subtracting the smaller term keeps the collected coefficient positive, which avoids sign slips",
  },
  paired: "Solve 6x + 1 = 3x + 10 -> x = 3 (subtract 3x: 3x + 1 = 10; 3x = 9; check: 6(3) + 1 = 19 and 3(3) + 10 = 19)",
  faded:
    "\"7x - 2 = 4x + 7: subtract 4x from both sides to get 3x - 2 = 7, then 3x = 9, so x = ___\" -> 3",
};

export const G8U05L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Solve 4x + 1 = 2x + 7.",
    answer: "x = 3",
    hints: [
      "Get the variable terms onto one side: what do you subtract from BOTH sides?",
      "Subtract 2x: 2x + 1 = 7. Then subtract 1: 2x = 6.",
      "x = 3. Verify: 4(3) + 1 = 13 and 2(3) + 7 = 13.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Solve 7x - 5 = 3x + 7.",
    answer: "x = 3",
    hints: [
      "Collect the variable terms on the left by subtracting 3x from both sides.",
      "4x - 5 = 7, so 4x = 12.",
      "x = 3. Verify: 7(3) - 5 = 16 and 3(3) + 7 = 16.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "The solution of 5x = 3x + 8 is:",
    choices: ["2", "4", "8", "16"], answer: "4",
    hints: [
      "Subtract 3x from both sides - what is left?",
      "2x = 8.",
      "x = 4. Verify: 5(4) = 20 and 3(4) + 8 = 20.",
    ],
  },
  {
    n: 4, type: "short",
    question: "Solve 6x - 9 = 2x + 3.",
    answer: "x = 3",
    hints: [
      "Two collections are needed - variables to one side, constants to the other. Start by subtracting 2x from both sides.",
      "4x - 9 = 3, so 4x = 12.",
      "x = 3. Verify: 6(3) - 9 = 9 and 2(3) + 3 = 9.",
    ],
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
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Jordan solves 6x + 2 = 4x + 10. His first step is correct: subtracting 4x from both sides gives 2x + 2 = 10. But then he writes 2x = 12 and finishes with x = 6. Find his mistake, solve correctly, and verify.",
    answer: "x = 4", accept: ["Jordan's second step ADDED 2 to the right side instead of subtracting it: from 2x + 2 = 10, isolating 2x requires subtracting 2, giving 2x = 8, not 12. (His answer fails: 6(6) + 2 = 38 but 4(6) + 10 = 34.) Correct: x = 4. Verification: 6(4) + 2 = 26 and 4(4) + 10 = 26.", "Jordan added 2 instead of subtracting 2; correct answer x = 4"],
    hints: [
      "Judge the answer first: substitute x = 6 into BOTH sides of the original equation.",
      "Left side 38, right side 34 - not equal, so an error exists. His first line is right (2x + 2 = 10); now audit the second: to undo +2 you subtract 2, so 2x = 10 - 2 = 8, not 12.",
      "x = 4. Verify: 26 = 26.",
    ],
  },
  {
    n: 9, type: "short",
    question: "Solve 9x + 4 = 5x - 8.",
    answer: "x = -3",
    hints: [
      "Subtract 5x from both sides to collect the variables on the left.",
      "4x + 4 = -8, so 4x = -12. A negative solution is legitimate - keep going.",
      "x = -3. Verify: 9(-3) + 4 = -23 and 5(-3) - 8 = -23.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Solve (1/2)x + 6 = (3/4)x + 1 and verify your solution by substitution.",
    answer: "x = 20", accept: ["x = 20. Convert (x4): 2x + 24 = 3x + 4; collect (subtract 2x): 24 = x + 4; so x = 20. Verification: left (1/2)(20) + 6 = 10 + 6 = 16; right (3/4)(20) + 1 = 15 + 1 = 16."],
    hints: [
      "Two different denominators - convert before collecting: multiply every term by 4.",
      "2x + 24 = 3x + 4. Subtract 2x from both sides: 24 = x + 4.",
      "x = 20. Verify in the ORIGINAL: 16 = 16 - both sides computed separately, both from the original equation.",
    ],
  },
];
