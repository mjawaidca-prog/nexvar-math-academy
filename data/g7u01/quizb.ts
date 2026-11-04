// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G7U01-QUIZ-A-and-B.md (outcomes AB-G7-N1/N4/N7)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G7U01_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Is 3,750 divisible by 2? By 5? By 10? Give all three answers.",
    answer: "Yes; yes; yes", accept: ["Yes, yes, yes", "All three"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Use the digit-sum test: is 9,352 divisible by 3? By 9? Show the digit sum.",
    answer: "Neither", accept: ["Neither - digit sum 9 + 3 + 5 + 2 = 19, a multiple of neither 3 nor 9", "No; no"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which number is divisible by 8?",
    choices: ["5,230", "5,236", "5,248", "5,250"], answer: "5,248",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Compute each if it can be computed: (a) 0 / 4 (b) 12 / 0",
    answer: "(a) 0 (b) undefined", accept: ["0; undefined", "0 and undefined"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Write 13/25 as a decimal.",
    answer: "0.52",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Write 0.45 as a fraction in lowest terms.",
    answer: "9/20",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Write 5/11 as a repeating decimal.",
    answer: "0.4545...", accept: ["0.45 repeating", "0.454545..."],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sofia says: \"5,555 is divisible by 3 because it ends in 5, and numbers ending in 5 pass divisibility tests.\" Find Sofia's mistake and give the correct verdict for 5,555.",
    answer: "NOT divisible by 3", accept: ["Sofia used the wrong test - ending in 5 is the 5-test. The 3-test uses the digit sum: 5 + 5 + 5 + 5 = 20, which is not a multiple of 3. 5,555 is NOT divisible by 3 (though it is divisible by 5).", "Not divisible by 3"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate - ordering",
    question: "Order from least to greatest: 0.405, 4/9, 0.45, 0.5.",
    answer: "0.405 < 4/9 < 0.45 < 0.5", accept: ["0.405, 4/9, 0.45, 0.5"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short",
    question: "Three long jumpers record 5.25 m, 5 1/5 m and 5.05 m. List their jumps longest to shortest.",
    answer: "5.25 m, 5 1/5 m (5.2 m), 5.05 m", accept: ["5.25 m (longest), 5 1/5 m, 5.05 m (shortest)", "5.25, 5.2, 5.05"],
    hints: ["", "", ""],
  },
];
