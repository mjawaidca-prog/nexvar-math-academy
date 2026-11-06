// Lesson G4U07 L5 - transcribed from curriculum/content/G4U07-equality-equations.md
import type { PracticeItem } from "../u04";

export const G4U07L5_GOAL =
  "I can solve an equation with one operation by doing the same thing to both sides, and I can check my answer by putting it back into the equation.";

export const G4U07L5_VOCAB = [
  { term: "Solve", def: "find the value of the unknown that makes an equation true." },
  { term: "Inverse operation", def: "an operation that undoes another: subtraction undoes addition, addition undoes subtraction, division undoes multiplication, multiplication undoes division." },
  { term: "Check", def: "putting your answer back into the original equation to prove both sides are equal." },
];

export const G4U07L5_TEACHING = {
  workedExample:
    "Solve n + 8 = 20. Step 1: The 8 is ADDED to n. The inverse operation is subtraction. Step 2: Subtract 8 from BOTH sides (L4's rule): n = 20 - 8 = 12. Step 3: Check: 12 + 8 = 20. Solved and proven. Second example: m - 9 = 14. The 9 is SUBTRACTED, so add 9 to both sides: m = 14 + 9 = 23. Check: 23 - 9 = 14. Say it plainly: to free the unknown, undo the operation that is attached to it - with the inverse operation, on both sides, every time. Worked Example 3: Solve n x 4 = 28. The 4 is MULTIPLIED onto n, so divide both sides by 4: n = 28 / 4 = 7. Check: 7 x 4 = 28.",
  selfExplanation: {
    prompt: "In m - 9 = 14, we add 9 to both sides because...",
    choices: [
      "Addition is the inverse of the subtraction attached to m",
      "Adding is easier than subtracting",
      "Because 9 is the number attached to m, and attached numbers are always added",
    ],
    answer: "Addition is the inverse of the subtraction attached to m",
  },
  paired: "Solve n + 7 = 19 -> n = 12 (subtract 7 from both sides; check: 12 + 7 = 19)",
  faded:
    "\"n / 6 = 9. Multiply both sides by 6; then n = ___\" -> 54",
};

export const G4U07L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Solve n + 9 = 17.",
    answer: "n = 8",
    hints: [
      "How is the 9 attached to n - and what undoes it?",
      "Subtract 9 from both sides: n is left alone, and the right side becomes 17 - 9.",
      "One subtraction is left to calculate.",
    ],
    wrongFeedback: "Stop and compare: the check tells the story - put your answer into n + 9 and see whether it lands on 17. Undo + 9 by subtracting 9 from both sides: 17 - 9 = 8.",
  },
  {
    n: 2, type: "short",
    question: "Solve n - 7 = 12.",
    answer: "n = 19",
    hints: [
      "The 7 was taken away from n. What move gives it back?",
      "Add 7 to both sides: n = 12 + 7.",
      "One addition is left to calculate.",
    ],
    wrongFeedback: "Stop and compare: an answer of 5 is smaller than 12 - undo a take-away by adding back: 12 + 7.",
  },
  {
    n: 3, type: "mc",
    question: "To solve n x 5 = 35, you should:",
    choices: [
      "Add 5 to both sides",
      "Divide both sides by 5",
      "Subtract 35 from both sides",
      "Multiply both sides by 5",
    ],
    answer: "Divide both sides by 5",
    hints: [
      "How is the 5 attached to n - added, or multiplied?",
      "n x 5 is multiplication. Its inverse is division, applied to both sides.",
      "Dividing gives n = 35 / 5 - which option names that move?",
    ],
    wrongFeedback: "The operation must be the inverse of the attachment. x is undone by / - nothing else frees n.",
  },
  {
    n: 4, type: "short",
    question: "Solve n / 4 = 8.",
    answer: "n = 32",
    hints: [
      "n is divided by 4. What is the inverse of division?",
      "Multiply both sides by 4: the left side becomes just n, the right side becomes 8 x 4.",
      "One multiplication is left to calculate.",
    ],
    wrongFeedback: "Stop and compare: 2 comes from dividing again. Undo a division by multiplying: 8 x 4 = 32.",
  },
  {
    n: 5, type: "short",
    question: "After spending $9, Rosa has $16 left. How much money did Rosa start with? Write the equation and solve it.",
    answer: "n = $25", accept: ["n - 9 = 16, so n = $25", "$25", "25"],
    hints: [
      "Write the story's equation first (L3): unknown start, minus the $9 spent, equals the $16 left.",
      "The 9 is subtracted from n; undo it by adding 9 to both sides: n = 16 + 9.",
      "One addition left - then check in the original equation.",
    ],
    wrongFeedback: "Starting money must be MORE than what is left - if your answer is under $16, the move ran the wrong way.",
  },
  {
    n: 6, type: "short",
    question: "Seven shelves hold the same number of books each, and there are 63 books in all. How many books are on each shelf? Write the equation and solve it.",
    answer: "n = 9 books", accept: ["n x 7 = 63, so n = 9 books", "9"],
    hints: [
      "Equal shelves mean equal groups - write the multiplication equation for one shelf's count.",
      "n x 7 = 63. The inverse of x 7 is / 7, on both sides: n = 63 / 7.",
      "One division fact is left to recall.",
    ],
    wrongFeedback: "Equal groups are shared out by division. Multiplying 63 x 7 makes the total bigger, not one shelf's share.",
  },
  {
    n: 7, type: "short",
    question: "Solve n + 14 = 31.",
    answer: "n = 17",
    hints: [
      "Which inverse undoes + 14?",
      "Subtract 14 from both sides: n = 31 - 14.",
      "One subtraction is left - borrow carefully.",
    ],
    wrongFeedback: "If you got 45, you added 14 instead of subtracting it. Run the check on 45 to see the proof: 45 + 14 = 59, not 31. Subtract 14 from both sides: n = 31 - 14 = 17, and 17 + 14 = 31 checks.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Jay solves n x 3 = 24 by subtracting 3 from both sides and announces n = 21. Solve the equation correctly.",
    answer: "n = 8", accept: ["Check Jay: 21 x 3 = 63, not 24 - the answer is wrong. Jay used the wrong inverse: n x 3 is multiplication, so subtracting 3 undoes nothing. Correct: divide both sides by 3 - n = 8. Check: 8 x 3 = 24."],
    hints: [
      "Before judging the move, run Jay's answer through the check: 21 x 3 = ?",
      "63 is not 24, so the answer is wrong. Now look at the attachment: how is the 3 attached to n?",
      "It is multiplied. The inverse is division: n = 24 / 3. Finish it and check.",
    ],
    wrongFeedback: "The check is the detective: it proved Jay wrong before we even looked at his move. x is undone by / - always.",
  },
  {
    n: 9, type: "short",
    question: "A farmer packs eggs into boxes of 6. She fills some boxes using 48 eggs, with none left over. How many boxes did she fill? Write the equation and solve it.",
    answer: "n = 8 boxes", accept: ["6 x n = 48, so n = 8 boxes", "8"],
    hints: [
      "The unknown here is the number of boxes, not the eggs per box. Each box holds 6 - write the multiplication equation.",
      "6 x n = 48. Undo x 6 with / 6 on both sides: n = 48 / 6.",
      "One division fact is left.",
    ],
    wrongFeedback: "Stop and compare: the 48 eggs are SHARED into groups of 6, and sharing means dividing - 48 / 6, not 48 x 6.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Solve n / 5 = 7 and check your answer by putting it back into the original equation.",
    answer: "n = 35", accept: ["Multiply both sides by 5: n = 35. Check: 35 / 5 = 7."],
    hints: [
      "Which operation is attached to n, and what is its inverse?",
      "Division by 5 is undone by multiplying by 5 - both sides: n = 7 x 5.",
      "One multiplication is left; then prove your n in the original equation.",
    ],
    wrongFeedback: "The gate needs both halves: the solved value AND the check line. An unchecked answer is an unfinished answer.",
  },
];
