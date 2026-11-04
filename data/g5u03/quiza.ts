// Quiz A - first attempt form
// Transcribed from curriculum/content/G5U03-divisibility.md (outcome AB-G5-5N3)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G5U03_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Is 6,284 divisible by 2? Answer yes or no, and name the digit that decides it.",
    answer: "Yes", accept: ["Yes - the last digit, 4, is even", "Yes, the last digit 4 is even"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Is 9,135 divisible by 5? By 10? Give both answers.",
    answer: "By 5: yes. By 10: no", accept: ["Yes; no", "By 5: yes (ends in 5). By 10: no (does not end in 0)"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which number is divisible by 3?",
    choices: ["7,214", "7,224", "7,234", "7,244"], answer: "7,224",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Use the digit-sum test: is 5,637 divisible by 3? Show the digit sum. Then test the investigation pattern for 9: is 5,637 divisible by 9?",
    answer: "Divisible by 3: yes. By 9: no", accept: ["Digit sum 5 + 6 + 3 + 7 = 21, a multiple of 3, so yes, divisible by 3. For the 9-pattern: 21 is not a multiple of 9, so not divisible by 9", "Yes; no"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Which of 2, 3, 5 are factors of 4,650? Run all three generalized tests.",
    answer: "All three: 2, 3 and 5", accept: ["All three", "2, 3 and 5"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "1,155 students are split into teams of 5 for a games day. Will every team have exactly 5 students, with none left over? Use a divisibility test.",
    answer: "Yes", accept: ["Yes - 1,155 ends in 5, so it passes the 5-test (231 teams)", "Yes, 231 teams"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Compute each if it can be computed: (a) 0 / 8 (b) 7 / 0. For any that cannot, write \"impossible\" and give the multiplication reason.",
    answer: "(a) 0 (b) impossible", accept: ["0; impossible", "(a) 0 (b) Impossible - it asks \"what x 0 = 7?\", and every number x 0 = 0"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Mia says: \"5,310 is NOT divisible by 3, because it ends in 0, and 0 is not a multiple of 3.\" Find Mia's mistake and give the correct verdict for 5,310.",
    answer: "5,310 IS divisible by 3", accept: ["Mia used the last digit, but the 3-test uses the digit sum: 5 + 3 + 1 + 0 = 9, a multiple of 3. 5,310 IS divisible by 3.", "Divisible by 3"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Our class noticed: a number that passes BOTH the 2-test and the 3-test seems to be divisible by 6. Use the pattern on 8,436: does it pass both tests, and what does the pattern predict?",
    answer: "Yes - the pattern predicts divisible by 6", accept: ["8,436 is even (2-test passes) and its digit sum is 8 + 4 + 3 + 6 = 21, a multiple of 3 (3-test passes) - so the pattern predicts divisible by 6 (confirmed: 8,436 / 6 = 1,406)", "Yes, divisible by 6"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Find the missing digit: 2,5_5 is divisible by 3. Give one possible digit, and show the digit sum that proves it works.",
    answer: "0", accept: ["0 - digit sum 2 + 5 + 0 + 5 = 12, a multiple of 3", "0 (also 3, 6 or 9)", "3", "6", "9"],
    hints: ["", "", ""],
  },
];
