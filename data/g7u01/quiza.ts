// Quiz A - first attempt form
// Transcribed from curriculum/content/G7U01-QUIZ-A-and-B.md (outcomes AB-G7-N1/N4/N7)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G7U01_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Is 6,480 divisible by 2? By 5? By 10? Give all three answers.",
    answer: "Yes; yes; yes", accept: ["Yes, yes, yes", "All three"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Use the digit-sum test: is 8,316 divisible by 3? By 9? Show the digit sum.",
    answer: "Both - digit sum 8 + 3 + 1 + 6 = 18, a multiple of 9 and therefore also of 3", accept: ["Both - digit sum 18", "Both; 18"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which number is divisible by 4?",
    choices: ["7,318", "7,324", "7,326", "7,330"], answer: "7,324",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Compute each if it can be computed: (a) 0 / 9 (b) 9 / 0",
    answer: "(a) 0 (b) undefined", accept: ["0; undefined", "0 and undefined"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Write 9/20 as a decimal.",
    answer: "0.45",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Write 0.28 as a fraction in lowest terms.",
    answer: "7/25",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Write 7/11 as a repeating decimal.",
    answer: "0.6363...", accept: ["0.63 repeating", "0.636363..."],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ravi says: \"4,322 is divisible by 6 because it is even, and even numbers are divisible by 6.\" Find Ravi's mistake and give the correct verdict for 4,322.",
    answer: "NOT divisible by 6", accept: ["Ravi used only half the test. Divisibility by 6 needs BOTH the 2-test AND the 3-test, because 6 = 2 x 3. 4,322 is even, but its digit sum is 4 + 3 + 2 + 2 = 11, not a multiple of 3. 4,322 is NOT divisible by 6.", "Not divisible by 6"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate - ordering",
    question: "Order from least to greatest: 0.58, 0.6, 5/8, 2/3.",
    answer: "0.58 < 0.6 < 5/8 < 2/3", accept: ["0.58, 0.6, 5/8, 2/3"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short",
    question: "Three sprinters finish a race in 9.84 s, 9.9 s and 9.804 s. List their times fastest to slowest.",
    answer: "9.804 s, 9.84 s, 9.9 s", accept: ["9.804 s (fastest), 9.84 s, 9.9 s (slowest)", "9.804, 9.84, 9.9"],
    hints: ["", "", ""],
  },
];
