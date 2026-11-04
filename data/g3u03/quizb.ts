// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G3U03-add-subtract.md (outcome AB-MAT3-N2)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G3U03_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "576 + 268 = ___",
    answer: "844",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "923 - 487 = ___",
    answer: "436",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "467 + 358 = ___",
    choices: ["825", "815", "725", "715"], answer: "825",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "805 - 376 = ___",
    answer: "429",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A gardener planted 458 tulips. She also planted 267 daffodils. How many flowers did she plant in all?",
    answer: "725 flowers", accept: ["725"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A student answers 389 + 274 = 563. Use estimation to decide whether this answer is reasonable. Show your estimate.",
    answer: "Not reasonable", accept: ["Not reasonable. Estimate: 400 + 300 = 700. The claimed 563 is more than 100 too small. (Exact sum: 663 - a hundreds-place slip.)"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Find the missing number: 712 - ___ = 395.",
    answer: "317",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Omar adds 478 + 356 and gets 724. He explains: \"Ones: 8 + 6 = 14, so I wrote 4. Tens: 7 + 5 = 12, so I wrote 2. Hundreds: 4 + 3 = 7.\" Find Omar's mistake and give the correct sum.",
    answer: "834", accept: ["Omar wrote both regrouped column totals as single digits and never carried: 14 ones is 4 ones AND 1 ten; 12 tens (with the carried ten, 13) must pass a hundred on. Carrying properly: ones 8 + 6 = 14 -> write 4, carry 1; tens 7 + 5 + 1 = 13 -> write 3, carry 1; hundreds 4 + 3 + 1 = 8. Correct sum: 834."],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A store had 860 toys. It sold 427 toys on Friday and 189 toys on Saturday. How many toys are left?",
    answer: "244 toys", accept: ["244"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "843 - 568 = ___",
    answer: "275",
    hints: ["", "", ""],
  },
];
