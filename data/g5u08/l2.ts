// Lesson G5U08 L2 - transcribed from curriculum/content/G5U08-expressions-equations.md
import type { PracticeItem } from "../u04";

export const G5U08L2_GOAL =
  "I can evaluate numerical expressions using the conventional order of operations - parentheses first, then multiplication and division, then addition and subtraction, working left to right - and I can explain how parentheses change the value.";

export const G5U08L2_VOCAB = [
  { term: "Numerical expression", def: "a phrase made only of numbers and operations, like 4 x (10 - 6). Its value is one number." },
  { term: "Parentheses", def: "the brackets ( ) that group numbers and operations: the grouped part is calculated first." },
  { term: "Order of operations", def: "the agreed order everyone uses: parentheses, then x and /, then + and -, left to right within each level." },
  { term: "Evaluate", def: "to work out the value of an expression, step by step." },
];

export const G5U08L2_TEACHING = {
  workedExample:
    "Compare two expressions with the same numbers. Expression 1: 2 + 3 x 4. No parentheses, so multiply first: 3 x 4 = 12, then 2 + 12 = 14. Expression 2: (2 + 3) x 4. Parentheses first: 2 + 3 = 5, then 5 x 4 = 20. Say it plainly: parentheses are instructions. They promote the grouped operation to the front of the line, and that can change the final value - 14 versus 20 from identical numbers. Balance view, in words: without parentheses the multiplication pan is served first; parentheses move the addition pan to the front.",
  selfExplanation: {
    prompt: "Why do (2 + 3) x 4 and 2 + 3 x 4 have different values?",
    choices: [
      "Because the parentheses force the addition to happen before the multiplication, so a different pair of numbers gets multiplied",
      "Because expressions with parentheses are always bigger",
      "Because multiplication is always done before addition, and parentheses cannot change that",
    ],
    answer: "Because the parentheses force the addition to happen before the multiplication, so a different pair of numbers gets multiplied",
  },
  paired: "Evaluate (5 + 2) x 3 -> 21 (5 + 2 = 7; 7 x 3 = 21)",
  faded:
    "\"6 x (4 + 1): parentheses first: 4 + 1 = 5, so 6 x 5 = ___\" -> 30",
};

export const G5U08L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Evaluate (6 + 2) x 3.",
    answer: "24",
    hints: [
      "Which part of the expression is grouped? What does the grouping tell you to do first?",
      "Rewrite the expression with the group's value in place of the group, then finish.",
      "Compute 6 + 2; then multiply that result by 3.",
    ],
    wrongFeedback:
      "Parentheses first: 6 + 2 = 8. Then 8 x 3 = 24.",
  },
  {
    n: 2, type: "short",
    question: "Evaluate 6 + 2 x 3.",
    answer: "12",
    hints: [
      "Are there parentheses? If not, which operation outranks the other?",
      "Compare with Q1: same numbers, no group - the multiplication is served first this time.",
      "Compute 2 x 3; then add 6.",
    ],
    wrongFeedback:
      "No parentheses here, so multiply first: 2 x 3 = 6, then add: 6 + 6 = 12.",
  },
  {
    n: 3, type: "short",
    question: "Evaluate 18 - (4 + 5).",
    answer: "9",
    hints: [
      "What single amount does the group (4 + 5) stand for?",
      "Replace the group with its value and read the new, shorter expression aloud.",
      "Compute 4 + 5; then subtract that from 18.",
    ],
    wrongFeedback:
      "The group (4 + 5) is one amount: 9. Then 18 - 9 = 9.",
  },
  {
    n: 4, type: "short",
    question: "Evaluate 4 x (10 - 6).",
    answer: "16",
    hints: [
      "Which operation is locked inside the parentheses?",
      "The group is a subtraction: find its value, then the expression is a single multiplication.",
      "Compute 10 - 6; then multiply 4 by that result.",
    ],
    wrongFeedback:
      "Group first: 10 - 6 = 4. Then 4 x 4 = 16.",
  },
  {
    n: 5, type: "mc",
    question: "What is the value of (3 + 4) x 2?",
    choices: ["10", "14", "11", "24"], answer: "14",
    hints: [
      "Do the parentheses change which operation happens first?",
      "C is the value WITHOUT the group (3 + 8). The group must be worth 7 - multiply 7 by 2.",
      "Compute (3 + 4), then x 2. That result is the answer choice.",
    ],
    wrongFeedback:
      "C) 11 is 3 + 4 x 2 - that ignores the parentheses. Group first: 7 x 2 = 14.",
  },
  {
    n: 6, type: "mc",
    question: "Which expression has the value 10?",
    choices: ["2 x 3 + 4", "2 x (3 + 4)", "20 - (5 + 2)", "16 / 4 + 2"], answer: "2 x 3 + 4",
    hints: [
      "Evaluate each option fully - this is a checking item, not a guessing item.",
      "B's group changes its value to 14; C's group makes it 13; D is two quick steps giving 6.",
      "A: 2 x 3 = 6, then 6 + 4. That total is the target value 10.",
    ],
    wrongFeedback:
      "Check each: A = 6 + 4 = 10. B = 14, C = 13, D = 6. Only A works.",
  },
  {
    n: 7, type: "short",
    question: "Evaluate 24 / (8 - 2).",
    answer: "4",
    hints: [
      "What is being divided INTO 24 - a single number, or a group?",
      "The divisor is (8 - 2) as one amount. Find the group's value first.",
      "Compute 8 - 2; then divide 24 by that result.",
    ],
    wrongFeedback:
      "The divisor is the whole group: 8 - 2 = 6. Then 24 / 6 = 4.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sofia computes 3 + 4 x 2 by adding first: 3 + 4 = 7, then 7 x 2 = 14. Find Sofia's error and give the correct value.",
    answer: "11", accept: ["Error: with no parentheses, multiplication is done before addition - Sofia worked left to right. Correct: 4 x 2 = 8, then 3 + 8 = 11."],
    hints: [
      "Sofia's steps are in the wrong ORDER. Which operation did she do first, and which should go first with no parentheses?",
      "The order of operations serves x before +. Sofia served + first - as if invisible parentheses sat around 3 + 4.",
      "Correct order: multiply 4 x 2 first, then add the 3. Compute in that order.",
    ],
    wrongFeedback:
      "Left-to-right only applies WITHIN one level. Multiplication outranks addition unless parentheses say otherwise.",
  },
  {
    n: 9, type: "short",
    question: "Evaluate (9 - 4) + (6 + 1).",
    answer: "12",
    hints: [
      "How many groups are there, and can they be done in any order relative to each other?",
      "Each group becomes one number; then the expression is a single addition.",
      "Compute 9 - 4 and 6 + 1; then add the two results.",
    ],
    wrongFeedback:
      "Two groups: 9 - 4 = 5 and 6 + 1 = 7. Then 5 + 7 = 12.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Evaluate 5 x (7 - 2) + 3, showing each step.",
    answer: "28", accept: ["5 x 5 + 3 = 25 + 3 = 28"],
    hints: [
      "List the three operations in the expression. Which one is grouped?",
      "Order: group (subtraction), then multiplication, then the final addition. One step at a time, rewriting the expression each time.",
      "Compute 7 - 2; multiply 5 by that; then add 3.",
    ],
    wrongFeedback:
      "Gate steps: group first (7 - 2 = 5), then the multiplication (5 x 5 = 25), then the addition (25 + 3 = 28).",
  },
];
