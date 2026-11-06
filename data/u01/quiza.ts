// U01 Quiz A — transcribed from curriculum/content/U01-QUIZ-A-and-B.md (no hints in quizzes, by design)
import type { PracticeItem } from "../u04";

export const U01_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A scuba diver is 18 m below sea level. Write her elevation as a signed number.",
    answer: "-18 m", accept: ["-18"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "Which number is the greatest?",
    choices: ["-7", "-2", "-15", "-9"], answer: "-2",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "What number must be added to -13 to give 0?",
    answer: "13",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Add: -14 + (-6) + 9 = ___",
    answer: "-11",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "You pay for a $24.68 snack with a $60 bill. How much change do you get?",
    answer: "$35.32", accept: ["35.32"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "The temperature was -5°C in the morning. It rose 8 degrees by noon. What is the temperature at noon?",
    answer: "3°C", accept: ["3"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Which expression has the same value as -3 - 8?",
    choices: ["-3 + 8", "-3 + (-8)", "3 + (-8)", "-3 - (-8)"], answer: "-3 + (-8)",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Rae computes -16 + 7 = -23, saying: \"I added 16 and 7 and kept the negative sign.\" Explain Rae's mistake in one sentence and give the correct sum.",
    answer: "-9",
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Rewrite -4 - (-9) as a sum, then solve it.",
    answer: "-4 + 9 = 5", accept: ["5", "-4 + 9"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - two-step money problem",
    question: "Liam had $120. He bought a game for $46.95 and a book for $18.50. How much money does he have left?",
    answer: "$54.55", accept: ["54.55"],
    hints: ["", "", ""],
  },
];
