// Lesson G5U08 L4 - transcribed from curriculum/content/G5U08-expressions-equations.md
import type { PracticeItem } from "../u04";

export const G5U08L4_GOAL =
  "I can solve one-operation equations by applying the inverse operation to both sides - keeping the balance - and verify every solution by substituting it back into the original equation.";

export const G5U08L4_VOCAB = [
  { term: "Inverse operation", def: "the operation that undoes another: addition undoes subtraction, and multiplication undoes division." },
  { term: "Solve", def: "to find the value of the variable that makes an equation true." },
  { term: "Solution", def: "that value itself: in x + 7 = 15, the solution is x = 8." },
  { term: "Verify", def: "to substitute the solution back into the ORIGINAL equation and check that both sides are equal." },
];

export const G5U08L4_TEACHING = {
  workedExample:
    "Solve x + 7 = 15. Step 1: How is the 7 attached to x? It is ADDED. Step 2: Apply the inverse to BOTH sides (the balance rule): subtract 7 from both sides. x + 7 - 7 = 15 - 7, so x = 8. Step 3: Verify in the ORIGINAL equation: 8 + 7 = 15. Both sides equal - the solution is right. Second form: n - 5 = 12. The inverse of subtracting 5 is adding 5 to both sides: n = 12 + 5 = 17. Verify: 17 - 5 = 12. Arrow view, in words: x -> (+7) -> 15. Solving walks the arrow backwards: 15 -> (-7) -> 8.",
  selfExplanation: {
    prompt: "Why must the inverse operation be applied to both sides, not just the side with x?",
    choices: [
      "Because equality is a balance: changing only one side tips it, and the new statement would no longer be true",
      "Because the right side also wants a turn",
    ],
    answer: "Because equality is a balance: changing only one side tips it, and the new statement would no longer be true",
  },
  paired: "Solve and verify: y + 4 = 13 -> y = 9; check: 9 + 4 = 13",
  faded:
    "\"k - 6 = 10: add 6 to both sides, so k = 10 + 6 = ___\" -> 16",
};

export const G5U08L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Solve x + 9 = 20.",
    answer: "x = 11", accept: ["11"],
    hints: [
      "How is the 9 attached to x - added, subtracted, multiplied, or divided?",
      "Balance: a +9 weight sits on x's pan. Removing 9 from both pans isolates x.",
      "Compute 20 - 9; that difference is x.",
    ],
    wrongFeedback:
      "Undo the +9: subtract 9 from both sides. 20 - 9 = 11.",
  },
  {
    n: 2, type: "short",
    question: "Solve n - 6 = 14.",
    answer: "n = 20", accept: ["20"],
    hints: [
      "The -6 took something away from n. What operation puts it back?",
      "Arrow backwards: 14 -> (+6) -> n. Walk the arrow.",
      "Compute 14 + 6; that sum is n.",
    ],
    wrongFeedback:
      "Undo the -6 by ADDING 6 to both sides: 14 + 6 = 20. Subtracting again moves the wrong way.",
  },
  {
    n: 3, type: "short",
    question: "Solve 5k = 35.",
    answer: "k = 7", accept: ["7"],
    hints: [
      "What does the coefficient 5 do to k? What undoes it?",
      "Balance: 5 equal groups balance 35. Splitting both sides into 5 equal parts shows one group.",
      "Compute 35 / 5; that quotient is k.",
    ],
    wrongFeedback:
      "Undo the x5 by dividing both sides by 5: 35 / 5 = 7.",
  },
  {
    n: 4, type: "short",
    question: "Solve m/4 = 8.",
    answer: "m = 32", accept: ["32"],
    hints: [
      "m/4 means m was cut into 4 equal parts and one part is 8. How do you rebuild the whole m?",
      "Arrow backwards: 8 -> (x4) -> m.",
      "Compute 8 x 4; that product is m.",
    ],
    wrongFeedback:
      "m was divided by 4. Undo it: multiply both sides by 4: 8 x 4 = 32.",
  },
  {
    n: 5, type: "mc",
    question: "To solve n + 13 = 29, you should:",
    choices: ["Add 13 to both sides", "Subtract 13 from both sides", "Multiply both sides by 13", "Divide both sides by 13"], answer: "Subtract 13 from both sides",
    hints: [
      "The 13 is ADDED to n. Which option is the inverse of adding?",
      "Eliminate A (same operation, not the inverse) and C and D (wrong operation family - there is no multiplication here).",
      "The inverse of +13 is -13, on both sides. That is one of the options.",
    ],
    wrongFeedback:
      "The inverse of +13 is -13, applied to both sides. A) does the SAME operation - that makes the attachment stronger, not weaker.",
  },
  {
    n: 6, type: "mc",
    question: "The solution of 6t = 42 is:",
    choices: ["6", "7", "36", "252"], answer: "7",
    hints: [
      "Divide 42 into 6 equal groups - or verify candidates: which option, times 6, gives 42?",
      "Test B: 6 x 7 = 42. Test C: 6 x 36 is far too big; D came from multiplying 42 x 6.",
      "The option that satisfies 6 x (option) = 42 is the solution.",
    ],
    wrongFeedback:
      "Divide both sides by 6: 42 / 6 = 7. D) multiplied instead of dividing; verify: 6 x 7 = 42.",
  },
  {
    n: 7, type: "short",
    question: "Solve y - 11 = 9 and verify your solution by substitution.",
    answer: "y = 20", accept: ["y = 20. Verification: 20 - 11 = 9.", "20"],
    hints: [
      "Which inverse operation isolates y, and to which sides does it apply?",
      "Add 11 to both sides; then substitute your answer into y - 11 and confirm it gives 9.",
      "Compute 9 + 11 for the solution; the verification line reads (solution) - 11 = 9.",
    ],
    wrongFeedback:
      "Add 11 to both sides: 9 + 11 = 20. Then check in the original: 20 - 11 must equal 9.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "To solve 3n = 24, Ali adds 3 to both sides and gets n = 27. Find Ali's error, solve the equation correctly, and verify.",
    answer: "n = 8", accept: ["Error: 3n is a product - adding 3 is not its inverse (and 27 fails the check: 3 x 27 = 81, not 24). Correct: divide both sides by 3: n = 8. Verification: 3 x 8 = 24.", "8"],
    hints: [
      "Before judging the method, judge Ali's answer: substitute 27 into 3n = 24. What do you get?",
      "3 x 27 = 81, not 24 - the answer fails, so the move was wrong. Multiplication is undone by division, not by adding the coefficient.",
      "Divide both sides of 3n = 24 by 3; then verify by multiplying your answer by 3.",
    ],
    wrongFeedback:
      "Name the attachment first: x3. Its inverse is /3. Ali used a same-family operation that does not undo multiplication.",
  },
  {
    n: 9, type: "short",
    question: "After giving away 7 stickers, Priya has 18 stickers left. How many stickers did she start with? Write an equation and solve it.",
    answer: "s = 25", accept: ["s - 7 = 18, so s = 25 stickers.", "25 stickers", "25"],
    hints: [
      "Start, change, end: which of the three numbers is unknown - the start, the 7, or the 18?",
      "Equation: start - 7 = 18. The start is found by undoing the subtraction.",
      "Compute 18 + 7; that is the starting number of stickers.",
    ],
    wrongFeedback:
      "Start - given away = left: s - 7 = 18. Undo by adding 7: 18 + 7 = 25.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Solve n/5 = 7 and verify your solution by substitution.",
    answer: "n = 35", accept: ["n = 35. Verification: 35/5 = 7.", "35"],
    hints: [
      "n was divided by 5. What single operation rebuilds n?",
      "Multiply both sides by 5. Then the gate's verification: write your n over 5 and confirm the quotient is 7.",
      "Compute 7 x 5 for n; verification: (your n)/5 = 7.",
    ],
    wrongFeedback:
      "The gate needs both parts: multiply both sides by 5 (n = 7 x 5 = 35), then show 35/5 = 7 in the original form.",
  },
];
