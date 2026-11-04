// C10U08 Quiz B - transcribed from curriculum/content/C10U08-systems.md
import type { PracticeItem } from "../u04";

export const C10U08_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A graph shows Line 1 passing through (0, -1) and (3, 5), and Line 2 passing through (0, 5) and (5, 0). State the point where the lines cross, and verify it in both lines' equations.",
    answer: "(2, 3). Line 1: slope 2, y = 2x - 1. Line 2: slope -1, y = -x + 5. Verification: 2(2) - 1 = 3 ✓ and -(2) + 5 = 3 ✓.",
    accept: ["(2, 3)"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "How many solutions does the system y = -2x + 1 and 2x + y = 1 have?",
    choices: ["One", "None", "Infinitely many", "Exactly two"],
    answer: "Infinitely many",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Solve y = 2x - 1 and x + y = 8 by substitution, and verify.",
    answer: "(3, 5). Work: x + (2x - 1) = 8 -> 3x = 9 -> x = 3; y = 2(3) - 1 = 5. Verification: 5 = 2(3) - 1 ✓ and 3 + 5 = 8 ✓.",
    accept: ["(3, 5)"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Solve x + y = 9 and 2x - y = 3 by substitution, and verify.",
    answer: "(4, 5). Work: from the first equation, y = 9 - x; 2x - (9 - x) = 3 -> 3x = 12 -> x = 4; y = 9 - 4 = 5. Verification: 4 + 5 = 9 ✓ and 2(4) - 5 = 3 ✓.",
    accept: ["(4, 5)"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Solve 3x + 2y = 17 and 5x - 2y = 7 by elimination, and verify.",
    answer: "(3, 4). Work: add -> 8x = 24 -> x = 3; 3(3) + 2y = 17 -> 2y = 8 -> y = 4. Verification: 3(3) + 2(4) = 9 + 8 = 17 ✓ and 5(3) - 2(4) = 15 - 8 = 7 ✓.",
    accept: ["(3, 4)"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Solve 2x + y = 10 and x + 3y = 10 by elimination, scaling at least one equation, and verify.",
    answer: "(4, 2). Work (one valid route): scale the first equation by -3 -> -6x - 3y = -30; add -> -5x = -20 -> x = 4; 2(4) + y = 10 -> y = 2. Verification: 2(4) + 2 = 10 ✓ and 4 + 3(2) = 10 ✓.",
    accept: ["(4, 2)"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Two data plans: Plan C: C = 12 + 5g; Plan D: C = 28 + 3g, where g is gigabytes. Find the break-even point and state what it means.",
    answer: "(8, 52): at 8 GB both plans cost $52; below 8 GB Plan C is cheaper (lower fee); above 8 GB Plan D is cheaper (lower per-GB rate). Work: 12 + 5g = 28 + 3g -> 2g = 16 -> g = 8; C = 12 + 5(8) = 52. Verification: 12 + 5(8) = 52 ✓ and 28 + 3(8) = 52 ✓.",
    accept: ["(8, 52)"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Omar solves x + y = 6 and 2x + 2y = 12 by elimination. His equations collapse to 0 = 0, and he writes: \"No solution - there is no x or y left to solve for.\" Find Omar's error and classify the system correctly, with evidence.",
    answer: "Omar's error is treating the disappearance of the variables as \"nothing to solve for.\" 0 = 0 is an IDENTITY - true for every pair - and it appears because the second equation is exactly the first multiplied by 2: dependent equations naming the same line. Correct classification: INFINITELY MANY solutions. Evidence: the point (1, 5) satisfies both - 1 + 5 = 6 ✓ and 2(1) + 2(5) = 12 ✓.",
    accept: ["Infinitely many solutions - 0 = 0 is an identity", "Infinitely many solutions"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Name the most efficient method for x = 2y + 3 and 3x - y = 14, say why in one sentence, then solve the system and verify.",
    answer: "Substitution - the first equation is already solved for x, so it substitutes directly. Solution (5, 1): 3(2y + 3) - y = 14 -> 5y + 9 = 14 -> 5y = 5 -> y = 1; x = 2(1) + 3 = 5. Verification: 5 = 2(1) + 3 ✓ and 3(5) - 1 = 14 ✓.",
    accept: ["Substitution; (5, 1)", "(5, 1)"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A concert sells 180 tickets in total. Adult tickets cost $13 and youth tickets cost $8, and the revenue is $1890. (a) Model the situation with a let statement and a system. (b) Solve it. (c) Verify the solution in both original equations. (d) State the answer in context.",
    answer: "(a) Let a = adult tickets, y = youth tickets (whole numbers >= 0). System: a + y = 180 and 13a + 8y = 1890. (b) Elimination: scale the count equation by -8 -> -8a - 8y = -1440; add -> 5a = 450 -> a = 90; y = 180 - 90 = 90. (c) Verification: 90 + 90 = 180 ✓ and 13(90) + 8(90) = 1170 + 720 = 1890 ✓. (d) The concert sold 90 adult tickets and 90 youth tickets.",
    accept: ["90 adult tickets and 90 youth tickets", "a = 90, y = 90"],
    hints: ["", "", ""],
  },
];
