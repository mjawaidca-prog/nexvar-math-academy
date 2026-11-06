// U01 Quiz B (retake form) — transcribed from curriculum/content/U01-QUIZ-A-and-B.md (no hints in quizzes, by design)
import type { PracticeItem } from "../u04";

export const U01_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A bank account is overdrawn by $23. Write the balance as a signed number.",
    answer: "-23", accept: ["-$23"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "Which number is the smallest?",
    choices: ["-4", "-18", "-1", "-6"], answer: "-18",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "What is the additive inverse of 21?",
    answer: "-21",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Add: -18 + (-5) + 12 = ___",
    answer: "-11",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A trail is 7.5 km long. You have walked 2.85 km. How much of the trail is left?",
    answer: "4.65 km", accept: ["4.65"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A submarine is at -30 m. It rises 12 m. What is its new position?",
    answer: "-18 m", accept: ["-18"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Which expression has the same value as -6 - 4?",
    choices: ["-6 + 4", "6 + (-4)", "-6 + (-4)", "-6 - (-4)"], answer: "-6 + (-4)",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Noor computes -13 + 8 = -21, saying: \"13 and 8 make 21, and the bigger number is negative.\" Explain the mistake and give the correct sum.",
    answer: "-5",
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Rewrite -11 - (-5) as a sum, then solve it.",
    answer: "-11 + 5 = -6", accept: ["-6", "-11 + 5"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - two-step problem",
    question: "A baker made 2,450 rolls. He sold 1,275 in the morning and 860 in the afternoon. How many rolls are left?",
    answer: "315 rolls", accept: ["315"],
    hints: ["", "", ""],
  },
];
