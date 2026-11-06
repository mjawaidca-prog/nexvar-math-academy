// Quiz B - retake form, parallel to Quiz A
// Transcribed from curriculum/content/G5U03-divisibility.md (outcome AB-G5-5N3)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G5U03_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Is 7,593 divisible by 2? Answer yes or no.",
    answer: "No - the last digit, 3, is odd", accept: ["No", "No 3", "No, 3", "No - 3", "No, the last digit is 3", "No, the last digit 3 is odd"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Is 4,860 divisible by 5? By 10? Give both answers.",
    answer: "Both yes", accept: ["Yes; yes", "Both yes (ends in 0)"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which number is divisible by 3?",
    choices: ["6,315", "6,325", "6,335", "6,346"], answer: "6,315",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Use the digit-sum test: is 8,472 divisible by 3? Then test the investigation pattern for 9: is 8,472 divisible by 9?",
    answer: "Divisible by 3: yes. By 9: no", accept: ["Digit sum 8 + 4 + 7 + 2 = 21, a multiple of 3, so yes, divisible by 3. For the 9-pattern: 21 is not a multiple of 9, so not divisible by 9", "Yes; no"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Which of 2, 3, 5 are factors of 7,425? Run all three generalized tests.",
    answer: "3 and 5", accept: ["3 and 5 (ends in 5, so 5, and odd so not 2; digit sum 7 + 4 + 2 + 5 = 18, so 3)"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A craft teacher cuts 2,317 ribbons for packs of 5. Can every ribbon go into a pack of 5, with none left over? Use a divisibility test.",
    answer: "No", accept: ["No - 2,317 ends in 7, which fails the 5-test"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Compute each if it can be computed: (a) 0 / 3 (b) 11 / 0. For any that cannot, write \"impossible\".",
    answer: "(a) 0 (b) impossible", accept: ["0; impossible", "(a) 0 (b) Impossible - it asks \"what x 0 = 11?\", and every number x 0 = 0"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Lena says: \"5,214 is NOT divisible by 3, because it ends in 4, and 4 is not a multiple of 3.\" Find Lena's mistake and give the correct verdict for 5,214.",
    answer: "5,214 IS divisible by 3", accept: ["Lena used the last digit, but the 3-test uses the digit sum: 5 + 2 + 1 + 4 = 12, a multiple of 3. 5,214 IS divisible by 3.", "Divisible by 3"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Our class noticed a pattern: a number seems to be divisible by 4 when its last two digits form a number divisible by 4. Use the pattern on 5,916, then confirm with division.",
    answer: "Yes - confirmed by division", accept: ["Last two digits 16, and 16 / 4 = 4, so the pattern predicts yes - confirmed: 5,916 / 4 = 1,479", "Yes (1,479)"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Find the missing digit: 6,_38 is divisible by 3. Give one possible digit.",
    answer: "1", accept: ["1 - digit sum 6 + 1 + 3 + 8 = 18, a multiple of 3", "1 (also 4 or 7)", "4", "7"],
    hints: ["", "", ""],
  },
];
