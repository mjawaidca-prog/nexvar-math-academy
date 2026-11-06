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
    answer: "Neither - digit sum 9 + 3 + 5 + 2 = 19, a multiple of neither 3 nor 9", accept: ["Neither - digit sum 19", "Neither; 19"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which number is divisible by 4?",
    choices: ["6,214", "6,232", "6,226", "6,238"], answer: "6,232",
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
    question: "Write 0.35 as a fraction in lowest terms.",
    answer: "7/20",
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
      "Lena says: \"6,514 is divisible by 6 because it is even, and even numbers are divisible by 6.\" Find Lena's mistake and give the correct verdict for 6,514.",
    answer: "NOT divisible by 6", accept: ["Lena used only half the test. Divisibility by 6 needs BOTH the 2-test AND the 3-test, because 6 = 2 x 3. 6,514 is even, but its digit sum is 6 + 5 + 1 + 4 = 16, not a multiple of 3. 6,514 is NOT divisible by 6.", "Not divisible by 6"],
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
