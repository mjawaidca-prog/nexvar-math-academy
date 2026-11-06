// Lesson G7U06 L4 - transcribed from curriculum/content/G7U06-L4-one-step-equations-integers.md
import type { PracticeItem } from "../u04";

export const G7U06L4_GOAL =
  "I can model and solve one-step equations of the form x + a = b where a and b are integers - including negative answers - and verify every solution by substitution.";

export const G7U06L4_VOCAB = [
  { term: "Solution", def: "the value of the variable that makes an equation true (e.g. x = -4 is the solution of x + 6 = 2)." },
  { term: "Verify", def: "substitute the solution back into the original equation and confirm both sides match." },
  { term: "Integer", def: "a whole number or its negative: ..., -3, -2, -1, 0, 1, 2, 3, ... (review from G7U04)." },
  { term: "One-step equation", def: "an equation that can be solved with a single inverse operation." },
];

export const G7U06L4_TEACHING = {
  workedExample:
    "Solve x + 5 = 3. Step 1: Model it: a number, increased by 5, lands on 3. On a number line: the unknown starts somewhere, jumps +5, and ends at 3. Step 2: Undo with the inverse operation (L3): subtract 5 from both sides. x = 3 - 5 = -2. Step 3: Negative answers are legal - 3 - 5 crosses zero and lands at -2. Step 4: Verify by substitution: -2 + 5 = 3. The original claim is true, so x = -2 is the solution. Balance view, in words: removing 5 from both pans still works - on the right pan it takes the pile from 3 down past zero to -2, a debt of 2. Integers let the balance go below zero.",
  selfExplanation: {
    prompt: "Why is x = -2 acceptable as a solution to x + 5 = 3?",
    choices: [
      "Because substituting it back makes the equation true: -2 + 5 = 3",
      "Negative answers are allowed only for temperature problems",
      "Because any answer is acceptable as long as the inverse operation was used",
    ],
    answer: "Because substituting it back makes the equation true: -2 + 5 = 3",
  },
  paired: "Solve and verify x + 6 = 1. -> x = -5; check: -5 + 6 = 1",
  faded:
    "\"x + 2 = -4: subtract 2 from both sides, so x = -4 - 2 = ___\" -> -6",
};

export const G7U06L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Solve x + 7 = 12 and verify your answer.",
    answer: "x = 5", accept: ["x=5", "5"],
    visual: {
      kind: "balance",
      left: { groups: [{ boxes: 1, boxLabel: "x" }, { count: 7 }], label: "x + 7" },
      right: { groups: [{ count: 12 }], label: "12" },
      caption:
      "x + 7 = 12 as a balance: an x-bag and 7 counters level with 12. Remove 7 from both pans, then verify by rebuilding this balance with your value in the bag.",
    },
    hints: [
      "What inverse operation isolates x, and where is it applied?",
      "Subtract 7 from both sides: x = 12 - 7.",
      "x = 5 - and the check confirms it: 5 + 7 = 12.",
    ],
    wrongFeedback:
      "Subtract 7 from both sides: x = 12 - 7 = 5. Verify: 5 + 7 = 12.",
  },
  {
    n: 2, type: "short",
    question: "Solve x + 3 = -2.",
    answer: "x = -5", accept: ["x=-5", "-5"],
    hints: [
      "Picture the number line: the unknown jumps +3 and lands at -2. Where did it start?",
      "Undo the +3: x = -2 - 3.",
      "x = -5. Verify: -5 + 3 = -2.",
    ],
    wrongFeedback:
      "Undo the +3 by subtracting 3 from both sides: x = -2 - 3 = -5. Verify: -5 + 3 = -2.",
  },
  {
    n: 3, type: "mc",
    question: "The solution of x + 9 = 4 is:",
    choices: ["13", "-5", "5", "-13"], answer: "-5",
    hints: [
      "Eliminate by verifying: substitute each option into x + 9 = 4.",
      "A gives 22, C gives 14, D gives -4 - none equals 4.",
      "B: -5 + 9 = 4.",
    ],
    wrongFeedback:
      "Verify each option in x + 9 = 4: only -5 works, since -5 + 9 = 4. The solution crosses zero - that is expected here.",
  },
  {
    n: 4, type: "short",
    question: "Solve n + (-6) = -1.",
    answer: "n = 5", accept: ["n=5", "5"],
    hints: [
      "Adding -6 is the same as subtracting 6. What undoes it?",
      "Add 6 to both sides: n = -1 + 6.",
      "n = 5. Verify: 5 + (-6) = -1.",
    ],
    wrongFeedback:
      "Adding -6 is subtracting 6, so undo it by adding 6 to both sides: n = -1 + 6 = 5. Verify: 5 + (-6) = -1.",
  },
  {
    n: 5, type: "short",
    question: "After the temperature rose 8°C, it read 3°C. What was the temperature before the rise? Model with an equation and solve it.",
    answer: "-5°C", accept: ["-5", "t = -5", "t = -5°C"],
    hints: [
      "Let t be the starting temperature. The rise ADDS 8 to it. Write that equation.",
      "t + 8 = 3. Undo by subtracting 8 from both sides.",
      "t = -5°C. Verify: -5 + 8 = 3.",
    ],
    wrongFeedback:
      "Model it as t + 8 = 3 and subtract 8 from both sides: t = 3 - 8 = -5°C. Verify: -5 + 8 = 3.",
  },
  {
    n: 6, type: "mc",
    question: "The solution of x - 5 = -8 is:",
    choices: ["-3", "3", "-13", "13"], answer: "-3",
    hints: [
      "Verify candidates by substitution - start with A and B.",
      "A: -3 - 5 = -8. B gives -2, C gives -18, D gives 8.",
      "A: x = -3.",
    ],
    wrongFeedback:
      "Add 5 to both sides: x = -8 + 5 = -3. Verify by substitution: -3 - 5 = -8.",
  },
  {
    n: 7, type: "short",
    question: "Solve y + (-2) = -10.",
    answer: "y = -8", accept: ["y=-8", "-8"],
    hints: [
      "How is the -2 attached to y, and what is its inverse?",
      "Add 2 to both sides: y = -10 + 2.",
      "y = -8. Verify: -8 + (-2) = -10.",
    ],
    wrongFeedback:
      "Add 2 to both sides: y = -10 + 2 = -8. Verify: -8 + (-2) = -10.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Rob solves x + 4 = -6 by ADDING 4 to both sides and gets x = -2. Find Rob's mistake, solve the equation correctly, and verify.",
    answer: "Rob used the same operation instead of the inverse. Correct: subtract 4 from both sides: x = -10. Verification: -10 + 4 = -6",
    accept: ["x = -10", "x = -10; verification: -10 + 4 = -6"],
    hints: [
      "Before judging the method, judge the answer: substitute -2 into the original equation.",
      "-2 + 4 = 2, not -6 - wrong answer, so the move was wrong. To undo +4 you must do the opposite operation, not the same one.",
      "Subtract 4 from both sides: x = -6 - 4 = -10. Check: -10 + 4 = -6.",
    ],
    wrongFeedback:
      "Adding 4 does not undo adding 4 - it does it twice. To undo an operation, use its inverse: subtract.",
  },
  {
    n: 9, type: "short",
    question: "After climbing 20 m, a hiker's elevation is 6 m above sea level. What was her elevation before the climb? Model with an equation and solve it.",
    answer: "-14 m", accept: ["-14", "e = -14", "e = -14 m"],
    hints: [
      "Let e be the starting elevation. Climbing ADDS 20 to it, and the result is 6.",
      "e + 20 = 6. Subtract 20 from both sides.",
      "e = -14 m - she started 14 m below sea level (a canyon floor). Verify: -14 + 20 = 6.",
    ],
    wrongFeedback:
      "Model it as e + 20 = 6 and subtract 20 from both sides: e = 6 - 20 = -14 m. Verify: -14 + 20 = 6.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - solve and verify, negative solution",
    question: "Solve x + 11 = 2 and verify your solution by substitution.",
    answer: "x = -9. Verification: -9 + 11 = 2",
    accept: ["x = -9", "x=-9", "-9"],
    hints: [
      "What inverse operation isolates x here?",
      "Subtract 11 from both sides: x = 2 - 11. The answer will cross zero - that is fine.",
      "x = -9. Verify in the ORIGINAL equation: -9 + 11 = 2.",
    ],
    wrongFeedback:
      "Undo the +11 by subtracting 11 from both sides: x = 2 - 11 = -9. Now verify in the original equation: -9 + 11 = 2. A negative solution is fine - substituting it back is what proves it.",
  },
];
