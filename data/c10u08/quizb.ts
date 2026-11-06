// C10U08 Quiz B - transcribed from curriculum/content/C10U08-systems.md
import type { PracticeItem } from "../u04";

export const C10U08_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A graph shows Line 1 passing through (0, -1) and (3, 5), and Line 2 passing through (0, 5) and (5, 0). State the point where the lines cross, and verify it in both lines' equations.",
    answer: "(2, 3)",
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
    answer: "(3, 5)",
    accept: ["(3, 5)"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Solve x + y = 9 and 2x - y = 3 by substitution, and verify.",
    answer: "(4, 5)",
    accept: ["(4, 5)"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Solve 3x + 2y = 17 and 5x - 2y = 7 by elimination, and verify.",
    answer: "(3, 4)",
    accept: ["(3, 4)"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Solve 2x + y = 10 and x + 3y = 10 by elimination, scaling at least one equation, and verify.",
    answer: "(4, 2)",
    accept: ["(4, 2)"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Two data plans: Plan C: C = 12 + 5g; Plan D: C = 28 + 3g, where g is gigabytes. Find the break-even point and state what it means.",
    answer: "(8, 52)",
    accept: ["(8, 52)"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Omar solves x + y = 6 and 2x + 2y = 12 by elimination. His equations collapse to 0 = 0, and he writes: \"No solution.\" Classify the system correctly.",
    answer: "Infinitely many solutions",
    accept: ["Infinitely many solutions - 0 = 0 is an identity", "Infinitely many solutions"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Name the most efficient method for x = 2y + 3 and 3x - y = 14, say why in one sentence, then solve the system and verify.",
    answer: "(5, 1)",
    accept: ["Substitution; (5, 1)", "(5, 1)"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A concert sells 180 tickets in total. Adult tickets cost $13 and youth tickets cost $8, and the revenue is $1890. How many of each were sold?",
    answer: "90 adult tickets and 90 youth tickets",
    accept: ["90 adult tickets and 90 youth tickets", "a = 90, y = 90"],
    hints: ["", "", ""],
  },
];
