// C10U08 Quiz A - transcribed from curriculum/content/C10U08-systems.md
import type { PracticeItem } from "../u04";

export const C10U08_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A graph shows Line 1 passing through (0, 2) and (4, 10), and Line 2 passing through (0, 8) and (8, 0). State the point where the lines cross, and verify it in both lines' equations.",
    answer: "(2, 6)",
    accept: ["(2, 6)"],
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
    answer: "(2, 7)",
    accept: ["(2, 7)"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Solve x + y = 7 and 3x - y = 9 by substitution, and verify.",
    answer: "(4, 3)",
    accept: ["(4, 3)"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Solve 4x + y = 15 and 2x - y = 3 by elimination, and verify.",
    answer: "(3, 3)",
    accept: ["(3, 3)"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Solve x + 2y = 8 and 3x + y = 9 by elimination, scaling at least one equation, and verify.",
    answer: "(2, 3)",
    accept: ["(2, 3)"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Two data plans: Plan A: C = 18 + 4g; Plan B: C = 6 + 6g, where g is gigabytes. Find the break-even point and state what it means.",
    answer: "(6, 42)",
    accept: ["(6, 42)"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Rin solves 3x + 2y = 10 and 6x + 4y = 15 by elimination. Her equations collapse to 0 = -5, and she writes: \"Infinitely many solutions.\" Classify the system correctly.",
    answer: "No solution",
    accept: ["No solution - 0 = -5 is a contradiction", "No solution"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Name the most efficient method for y = 5x - 3 and 2x + y = 11, say why in one sentence, then solve the system and verify.",
    answer: "(2, 7)",
    accept: ["Substitution; (2, 7)", "(2, 7)"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A school play sells 150 tickets in total. Adult tickets cost $11 and student tickets cost $6, and the revenue is $1275. How many of each were sold?",
    answer: "75 adult tickets and 75 student tickets",
    accept: ["75 adult tickets and 75 student tickets", "a = 75, s = 75"],
    hints: ["", "", ""],
  },
];
