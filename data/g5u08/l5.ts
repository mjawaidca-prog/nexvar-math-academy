// Lesson G5U08 L5 - transcribed from curriculum/content/G5U08-expressions-equations.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G5U08L5_GOAL =
  "I can solve equations with two operations by undoing them in reverse order - the constant term first, then the coefficient or divisor - and verify the solution by substituting it into the original equation and evaluating both sides.";

export const G5U08L5_VOCAB = [
  { term: "Two-operation equation", def: "an equation where two operations act on the variable, like 3n + 4 = 19 or n/2 + 3 = 8." },
  { term: "Reverse order", def: "solving undoes the operations in the opposite order from how they were applied: last applied, first undone." },
  { term: "Inverse operation", def: "the operation that undoes another: addition undoes subtraction, and multiplication undoes division." },
  { term: "Solution", def: "the value of the variable that makes the equation true - proven by verification." },
];

export const G5U08L5_TEACHING = {
  workedExample:
    "Solve 3n + 4 = 19. Step 1: Read the arrow chain forward: n -> (x3) -> (+4) -> 19. The +4 was applied LAST. Step 2: Undo the last operation first: subtract 4 from both sides: 3n = 15. Step 3: Now it is a one-operation equation (L4): divide both sides by 3: n = 5. Step 4: Verify in the ORIGINAL: 3(5) + 4 = 15 + 4 = 19. Both sides equal. Say it plainly: forward you multiply then add; backward you subtract then divide. Reverse order is not a trick - it peels off the outermost layer first.",
  selfExplanation: {
    prompt: "Why do we subtract 4 before dividing by 3 in 3n + 4 = 19?",
    choices: [
      "Because the +4 was the last operation applied to 3n - undoing works from the outside in, like unwrapping",
      "Because addition is always undone before multiplication in every equation",
      "Because division is stronger, so it must be saved for last",
    ],
    answer: "Because the +4 was the last operation applied to 3n - undoing works from the outside in, like unwrapping",
  },
  paired: "Solve and verify 2n + 7 = 21 -> n = 7; check: 2(7) + 7 = 14 + 7 = 21",
  faded:
    "\"4k + 6 = 30: subtract 6 -> 4k = 24; divide by 4 -> k = ___\" -> 6",
  visuals: {
    workedExample: {
      kind: "balance",
      left: { groups: [{ boxes: 3, boxLabel: "n" }, { count: 4 }], label: "3n + 4" },
      right: { groups: [{ count: 19 }], label: "19" },
      caption:
        "Forward, n was multiplied by 3, then 4 was added. Undo in REVERSE: remove the 4 from both pans (3n = 15), then split both pans into 3 equal parts — n = 5. Verify in the original: 3(5) + 4 = 19.",
    } satisfies VisualSpec,
    paired: {
      kind: "balance",
      left: { groups: [{ boxes: 2, boxLabel: "n" }, { count: 7 }], label: "2n + 7" },
      right: { groups: [{ count: 21 }], label: "21" },
      caption:
        "Undo the last-applied operation first: remove the 7 from both pans (2n = 14), then split into 2 equal parts — n = 7. Check: 2(7) + 7 = 21.",
    } satisfies VisualSpec,
  },
};

export const G5U08L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Solve 2n + 5 = 17.",
    answer: "n = 6", accept: ["6"],
    visual: {
      kind: "balance",
      left: { groups: [{ boxes: 2, boxLabel: "n" }, { count: 5 }], label: "2n + 5" },
      right: { groups: [{ count: 17 }], label: "17" },
      caption:
        "Two layers on the box: groups first, then the added 5. Peel the OUTER layer — the +5 — off both pans first, then split what remains into equal groups.",
    },
    hints: [
      "Read the arrow chain forward: what is done to n first, and what is done last?",
      "Walk it backwards: undo the LAST operation (+5) before the first (x2). Balance: remove the 5 from both pans, then split into 2 groups.",
      "Compute 17 - 5, then divide that result by 2.",
    ],
    wrongFeedback:
      "Undo in reverse: subtract 5 first (2n = 12), then divide by 2.",
  },
  {
    n: 2, type: "short",
    question: "Solve 4k - 3 = 21.",
    answer: "k = 6", accept: ["6"],
    visual: {
      kind: "balance",
      left: { groups: [{ boxes: 4, boxLabel: "k" }, { count: 3, crossed: 3 }], label: "4k − 3" },
      right: { groups: [{ count: 21 }], label: "21" },
      caption:
        "The −3 was applied last to the 4 boxes. Undo it first by restoring counters to both pans; the equation that remains is a one-operation equation from L4.",
    },
    hints: [
      "Which operation was applied last to 4k - and what is its inverse?",
      "Undo the -3 by adding 3 to both sides; the equation becomes a one-operation equation you know from L4.",
      "Compute 21 + 3, then divide that result by 4.",
    ],
    wrongFeedback:
      "Undo the -3 by adding 3 (4k = 24), then divide by 4.",
  },
  {
    n: 3, type: "short",
    question: "Solve n/3 + 2 = 7.",
    answer: "n = 15", accept: ["15"],
    hints: [
      "Two operations act on n: /3 and +2. Which was applied last?",
      "Undo the +2 first, leaving n/3 alone on its side; then undo the division.",
      "Compute 7 - 2, then multiply that result by 3.",
    ],
    wrongFeedback:
      "Subtract 2 first (n/3 = 5), then multiply by 3.",
  },
  {
    n: 4, type: "short",
    question: "Solve 5m + 5 = 40.",
    answer: "m = 7", accept: ["7"],
    visual: {
      kind: "balance",
      left: { groups: [{ boxes: 5, boxLabel: "m" }, { count: 5 }], label: "5m + 5" },
      right: { groups: [{ count: 40 }], label: "40" },
      caption:
        "Peel the outermost layer first: the counters added to the 5 boxes come off both pans. Then the pans hold a one-operation equation — split into equal groups.",
    },
    hints: [
      "Peel the outermost layer first: which number is added to 5m?",
      "Subtract it from both sides; then the equation is 5m = (a number) - an L4 equation.",
      "Compute 40 - 5, then divide that result by 5.",
    ],
    wrongFeedback:
      "Subtract 5 (5m = 35), then divide by 5.",
  },
  {
    n: 5, type: "mc",
    question: "What is the correct FIRST step to solve 3x + 8 = 29?",
    choices: ["Divide both sides by 3", "Subtract 8 from both sides", "Add 8 to both sides", "Multiply both sides by 3"], answer: "Subtract 8 from both sides",
    visual: {
      kind: "balance",
      left: { groups: [{ boxes: 3, boxLabel: "x" }, { count: 8 }], label: "3x + 8" },
      right: { groups: [{ count: 29 }], label: "29" },
      caption:
        "Read the left pan's construction: boxes built first, counters added last. Solving undoes the LAST-applied operation first — choose the move that peels the outer layer.",
    },
    hints: [
      "In 3x + 8, which operation touches x LAST as you read the expression's construction: x3 or +8?",
      "Solving undoes the last-applied operation first. Eliminate C (same operation, not inverse) and D (wrong family).",
      "Between A and B: the first step undoes the +8 - choose the option that subtracts 8.",
    ],
    wrongFeedback:
      "The +8 was applied last, so it is undone first. A) is the classic error - it would split the 8 incorrectly.",
  },
  {
    n: 6, type: "mc",
    question: "The solution of 2y - 4 = 12 is:",
    choices: ["4", "6", "8", "16"], answer: "8",
    visual: {
      kind: "balance",
      left: { groups: [{ boxes: 2, boxLabel: "y" }, { count: 4, crossed: 4 }], label: "2y − 4" },
      right: { groups: [{ count: 12 }], label: "12" },
      caption:
        "Undo in reverse: restore the crossed counters to both pans first — careful, the amount the two boxes then balance is not yet y — then split into 2 equal parts and match your landing to a choice.",
    },
    hints: [
      "Solve it in two steps and see which option you land on - or test options by substitution.",
      "Add 4 first: 2y = 16. Note that 16 is one of the options, but it is the value of 2y, not y. One step remains.",
      "Divide 16 by 2; that quotient is the option to choose.",
    ],
    wrongFeedback:
      "Add 4: 2y = 16. Divide by 2: y = 8. D) stopped halfway - 16 is 2y, not y.",
  },
  {
    n: 7, type: "short",
    question: "Solve 6a - 5 = 25. A verification substitutes the answer back into the original equation to test it.",
    answer: "a = 5", accept: ["a = 5. Verification: 6(5) - 5 = 30 - 5 = 25.", "5"],
    visual: {
      kind: "balance",
      left: { groups: [{ boxes: 6, boxLabel: "a" }, { count: 5, crossed: 5 }], label: "6a − 5" },
      right: { groups: [{ count: 25 }], label: "25" },
      caption:
        "Restore the 5 crossed counters to both pans first, then split into 6 equal parts. Verify with BOTH operations in the original: your value in the boxes, minus 5, must balance 25.",
    },
    hints: [
      "Which operation is undone first, and what does the equation look like after that step?",
      "Add 5 to both sides (6a = 30), then divide by 6. Verification: put your a into 6a - 5 and confirm 25.",
      "Compute 25 + 5, then divide that result by 6; check line: 6 x (answer) - 5 = 25.",
    ],
    wrongFeedback:
      "Add 5 (6a = 30), divide by 6 (a = 5). Verify with both operations in the original.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Zoe tries to solve 2n + 6 = 18 by dividing first. She divides 2n and 18 by 2 but leaves the +6 unchanged, getting n + 6 = 9, then n = 3. Find Zoe's error and solve the equation correctly. A verification substitutes the answer back into 2n + 6 = 18 to test it.",
    answer: "n = 6", accept: ["Error: dividing both sides means EVERY term is divided - Zoe skipped the +6 term (dividing correctly would give n + 3 = 9). The standard route: subtract 6 first (2n = 12), then divide by 2: n = 6. Verification: 2(6) + 6 = 18. (Zoe's n = 3 fails: 2(3) + 6 = 12, not 18.)", "6"],
    visual: {
      kind: "balance",
      left: { groups: [{ boxes: 2, boxLabel: "n" }, { count: 6 }], label: "2n + 6" },
      right: { groups: [{ count: 18 }], label: "18" },
      caption:
        "A pan is ONE amount: an operation applied to a side applies to EVERY piece on it — boxes and counters together. Zoe divided only the boxes. The cleaner route peels the +6 off both pans first, then splits.",
    },
    hints: [
      "Test Zoe's answer first: substitute n = 3 into 2n + 6 = 18. Does it work?",
      "Zoe divided SOME terms. A side is a single amount - dividing both sides divides every term, including the +6. The cleaner route avoids this: undo the +6 first by subtraction.",
      "Correct route: compute 18 - 6, then divide that result by 2. Verify by substituting into the original.",
    ],
    wrongFeedback:
      "A side of an equation is one amount. You cannot divide only the pieces you like - every term on both sides gets the operation.",
  },
  {
    n: 9, type: "short",
    question: "A plumber charges a $40 call-out fee plus $25 per hour. A job costs $140 in total. Write an equation and solve it to find the hours worked.",
    answer: "h = 4", accept: ["25h + 40 = 140, so h = 4 hours.", "4 hours", "4"],
    hints: [
      "Which charge is one-time and which is per hour? Build the equation before solving.",
      "Equation: 25h + 40 = 140. Undo in reverse: remove the one-time fee from the total, then split what is left into $25 hours.",
      "Compute 140 - 40, then divide that result by 25.",
    ],
    wrongFeedback:
      "Undo in reverse: subtract the one-time fee (140 - 40 = 100), then divide by the hourly rate (100 / 25 = 4).",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Solve n/4 + 3 = 10. A verification substitutes the answer back into the original equation and evaluates both sides to test it.",
    answer: "n = 28", accept: ["n = 28. Verification: 28/4 + 3 = 7 + 3 = 10 (the right side is 10 - both sides equal).", "28"],
    hints: [
      "Name both operations on n and the order they were applied: /4, then +3. Which is undone first?",
      "Subtract 3 from both sides (n/4 remains), then multiply both sides by 4. Verification evaluates the ORIGINAL left side with your n.",
      "Compute 10 - 3, then multiply that result by 4; check line: (answer)/4 + 3 = 10.",
    ],
    wrongFeedback:
      "Undo from the outside in: subtract 3 (n/4 = 7), then multiply by 4 (n = 28). Prove it in the ORIGINAL equation: 28/4 + 3 = 7 + 3 = 10 - both sides equal, so the solution stands.",
  },
];
