// Lesson U06 L6 - transcribed from curriculum/content/U06-L6-solving-and-verifying-equations.md
import type { PracticeItem } from "../u04";

export const U06L6_GOAL =
  "I can solve an equation of one or two steps by using inverse operations to keep the balance, and I can VERIFY my solution by substituting it back into the original equation.";

export const U06L6_VOCAB = [
  { term: "Inverse operation", def: "the operation that undoes another: subtraction undoes addition, division undoes multiplication." },
  { term: "Solution", def: "the value of the variable that makes an equation true: x = 8 solves x + 7 = 15." },
  { term: "Verify", def: "check a solution by substituting it back into the original equation and confirming both sides are equal." },
];

export const U06L6_TEACHING = {
  workedExample:
    "Solve x + 7 = 15. Step 1: The balance: x and a 7-weight on the left, 15 on the right. Step 2: Undo the +7 with its inverse, -7 - applied to BOTH sides to keep the balance: x + 7 - 7 = 15 - 7, so x = 8. Step 3: VERIFY. Substitute 8 into the original: 8 + 7 = 15. Both sides equal - 8 is the solution. Second quick model: 3x = 21. Undo x 3 with / 3 on both sides: x = 7. Verify: 3 x 7 = 21. Whatever you do to one side, you do to the other - that is what keeps the equation true while you unwrap the variable.",
  selfExplanation: {
    prompt: "To solve x + 7 = 15, we subtract 7 from both sides because...",
    choices: [
      "Subtraction is the inverse of the +7 that is attached to x, and both sides must stay balanced",
      "7 is the smallest number in the equation",
    ],
    answer: "Subtraction is the inverse of the +7 that is attached to x, and both sides must stay balanced",
  },
  paired: "Solve and verify: 4n = 28 -> n = 7 (/ 4 both sides; verify 4 x 7 = 28)",
  faded:
    "\"m + 9 = 20: subtract ___ from both sides, so m = ___; check: ___ + 9 = 20\" -> 9; 11; 11",
};

export const U06L6_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Solve: x + 9 = 17.",
    answer: "x = 8", accept: ["x=8", "8"],
    hints: [
      "What is attached to x, and what is its inverse?",
      "Balance: remove a 9-weight from BOTH trays.",
      "x = 17 - 9 = 8. Verify: 8 + 9 = 17.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Solve: 6b = 42.",
    answer: "b = 7", accept: ["b=7", "7"],
    hints: [
      "b is multiplied by 6 - what undoes that?",
      "Split both trays into 6 equal parts.",
      "b = 42 / 6 = 7. Verify: 6 x 7 = 42.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "The solution of y - 8 = 15 is:",
    choices: ["7", "23", "-7", "15"], answer: "23",
    hints: [
      "Undo -8 with its inverse, applied to both sides.",
      "y = 15 + 8 - picture the 8-weight restored to both trays.",
      "y = 23. Verify: 23 - 8 = 15. (7 subtracts again - the same-operation trap.)",
    ],
    wrongFeedback:
      "Undo -8 with its inverse, +8, on both sides: y = 23. Subtracting again uses the same operation instead of the inverse - and the verify step catches it: 7 - 8 is not 15.",
  },
  {
    n: 4, type: "short",
    question: "Solve: 2x + 5 = 19.",
    answer: "x = 7", accept: ["x=7", "7"],
    hints: [
      "Two layers wrap x - which is undone first, the +5 or the x 2?",
      "Remove the 5-weight from both trays: 2x = 14. Then split into 2 equal parts.",
      "x = 7. Verify: 2(7) + 5 = 19.",
    ],
    wrongFeedback:
      "Undo the OUTER layer first - the addition or subtraction - then the multiplication or division. Dividing first splits every term and tangles the equation.",
  },
  {
    n: 5, type: "short",
    question: "After buying a $6 snack, Zara has $14 left. How much money did she start with? Use the equation m - 6 = 14.",
    answer: "$20", accept: ["m = 20", "20"],
    hints: [
      "The equation says: starting money, minus 6, leaves 14. What undoes -6?",
      "Restore the 6 to both sides of the balance.",
      "m = 14 + 6 = 20. Verify: 20 - 6 = 14.",
    ],
  },
  {
    n: 6, type: "short",
    question: "Solve: 3n - 4 = 14.",
    answer: "n = 6", accept: ["n=6", "6"],
    hints: [
      "Undo the outer layer first: which operation is that here?",
      "Add 4 to both sides: 3n = 18. Then divide both sides by 3.",
      "n = 6. Verify: 3(6) - 4 = 14.",
    ],
  },
  {
    n: 7, type: "mc",
    question: "Which substitution VERIFIES the equation 5x = 35?",
    choices: ["x = 6 gives 5 x 6 = 30, not 35", "x = 7 gives 5 x 7 = 35", "x = 8 gives 5 x 8 = 40, not 35", "x = 5 gives 5 x 5 = 25, not 35"], answer: "x = 7 gives 5 x 7 = 35",
    hints: [
      "Verifying means substituting into the ORIGINAL equation and checking the sides match.",
      "Test each candidate: only one makes both sides equal.",
      "x = 7 gives 35 = 35.",
    ],
    wrongFeedback:
      "A solution is a claim until it is substituted back. Only x = 7 makes both sides of 5x = 35 equal.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Omar solves x + 12 = 20 by ADDING 12 to both sides and gets x = 32. Find Omar's mistake, solve correctly, and verify.",
    answer: "x = 8", accept: ["x=8", "8"],
    hints: [
      "Run Omar's answer through the verify step - does 32 + 12 equal 20?",
      "The +12 attached to x must be UNDONE. What is the inverse of +12?",
      "Subtract 12 from both sides: x = 8, and 8 + 12 = 20.",
    ],
    wrongFeedback:
      "Adding 12 made the left side BIGGER - the opposite of unwrapping x. Undo +12 with -12 on both sides, and let the verify step catch it: 32 + 12 is 44, not 20.",
  },
  {
    n: 9, type: "short",
    question: "A taxi charges a $4 pickup fee plus $2 per kilometre. A ride costs $18 in total. Use the equation 2k + 4 = 18 to find how many kilometres the ride was.",
    answer: "7 km", accept: ["k = 7", "7"],
    hints: [
      "Which layer is outer: the +4 fee or the x 2 rate? Undo it first.",
      "Subtract 4 from both sides: 2k = 14. Then divide by 2.",
      "k = 7 km. Verify: 2(7) + 4 = 18.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - solve and verify, two-step",
    question: "Solve 4x - 3 = 25, and verify your solution by substitution.",
    answer: "x = 7", accept: ["x=7", "7"],
    hints: [
      "Name the two layers and the order to undo them.",
      "Outer layer -3: add 3 to both sides (4x = 28); then undo x 4.",
      "x = 7; substitute back: 4 x 7 - 3 = 25, matching the original right side.",
    ],
    wrongFeedback:
      "A solution is a claim until it is substituted back. 4(7) - 3 = 25 takes five seconds and proves the answer.",
  },
];
