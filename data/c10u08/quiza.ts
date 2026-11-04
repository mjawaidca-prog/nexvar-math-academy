// C10U08 Quiz A - transcribed from curriculum/content/C10U08-systems.md
import type { PracticeItem } from "../u04";

export const C10U08_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A graph shows Line 1 passing through (0, 1) and (4, 9), and Line 2 passing through (0, 7) and (7, 0). State the point where the lines cross, and verify it in both lines' equations.",
    answer: "(2, 5). Line 1: slope 2, y = 2x + 1. Line 2: slope -1, y = -x + 7. Verification: 2(2) + 1 = 5 ✓ and -(2) + 7 = 5 ✓.",
    accept: ["(2, 5)"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "How many solutions does the system y = 3x - 4 and y = 3x + 2 have?",
    choices: ["One", "None", "Infinitely many", "Exactly two"],
    answer: "None",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Solve y = x + 5 and 2x + y = 11 by substitution, and verify.",
    answer: "(2, 7). Work: 2x + (x + 5) = 11 -> 3x = 6 -> x = 2; y = 2 + 5 = 7. Verification: 7 = 2 + 5 ✓ and 2(2) + 7 = 11 ✓.",
    accept: ["(2, 7)"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Solve x - y = 3 and x + 2y = 12 by substitution, and verify.",
    answer: "(6, 3). Work: from the first equation, x = y + 3; (y + 3) + 2y = 12 -> 3y = 9 -> y = 3; x = 6. Verification: 6 - 3 = 3 ✓ and 6 + 2(3) = 12 ✓.",
    accept: ["(6, 3)"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Solve 4x + y = 15 and 2x - y = 3 by elimination, and verify.",
    answer: "(3, 3). Work: add -> 6x = 18 -> x = 3; 4(3) + y = 15 -> y = 3. Verification: 4(3) + 3 = 15 ✓ and 2(3) - 3 = 3 ✓.",
    accept: ["(3, 3)"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Solve x + 2y = 8 and 3x + y = 9 by elimination, scaling at least one equation, and verify.",
    answer: "(2, 3). Work (one valid route): scale the second equation by -2 -> -6x - 2y = -18; add -> -5x = -10 -> x = 2; 2 + 2y = 8 -> y = 3. Verification: 2 + 2(3) = 8 ✓ and 3(2) + 3 = 9 ✓.",
    accept: ["(2, 3)"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Two data plans: Plan A: C = 18 + 4g; Plan B: C = 6 + 6g, where g is gigabytes. Find the break-even point and state what it means.",
    answer: "(6, 42): at 6 GB both plans cost $42; below 6 GB Plan B is cheaper (lower fee); above 6 GB Plan A is cheaper (lower per-GB rate). Work: 18 + 4g = 6 + 6g -> 12 = 2g -> g = 6; C = 18 + 4(6) = 42. Verification: 18 + 4(6) = 42 ✓ and 6 + 6(6) = 42 ✓.",
    accept: ["(6, 42)"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Rin solves 3x + 2y = 10 and 6x + 4y = 15 by elimination. Her equations collapse to 0 = -5, and she writes: \"Infinitely many solutions - the x and y both disappeared.\" Find Rin's error and classify the system correctly, with justification.",
    answer: "Rin's error is reading the signature backwards. 0 = -5 is a FALSE statement - a contradiction - which is the signature of NO solution. (Infinitely many solutions wear the opposite signature, an identity like 0 = 0.) Justification: doubling the first equation would give 6x + 4y = 20, not 15; rewritten, the lines are y = -(3/2)x + 5 and y = -(3/2)x + 15/4 - same slope, different intercepts: parallel. Correct classification: no solution.",
    accept: ["No solution - 0 = -5 is a contradiction", "No solution"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Name the most efficient method for y = 5x - 3 and 2x + y = 11, say why in one sentence, then solve the system and verify.",
    answer: "Substitution - the first equation is already solved for y, so it substitutes directly with no rearranging. Solution (2, 7): 2x + (5x - 3) = 11 -> 7x = 14 -> x = 2; y = 5(2) - 3 = 7. Verification: 7 = 5(2) - 3 ✓ and 2(2) + 7 = 11 ✓.",
    accept: ["Substitution; (2, 7)", "(2, 7)"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A school play sells 150 tickets in total. Adult tickets cost $11 and student tickets cost $6, and the revenue is $1275. (a) Model the situation with a let statement and a system. (b) Solve it. (c) Verify the solution in both original equations. (d) State the answer in context.",
    answer: "(a) Let a = adult tickets, s = student tickets (whole numbers >= 0). System: a + s = 150 and 11a + 6s = 1275. (b) Elimination: scale the count equation by -6 -> -6a - 6s = -900; add -> 5a = 375 -> a = 75; s = 150 - 75 = 75. (c) Verification: 75 + 75 = 150 ✓ and 11(75) + 6(75) = 825 + 450 = 1275 ✓. (d) The play sold 75 adult tickets and 75 student tickets.",
    accept: ["75 adult tickets and 75 student tickets", "a = 75, s = 75"],
    hints: ["", "", ""],
  },
];
