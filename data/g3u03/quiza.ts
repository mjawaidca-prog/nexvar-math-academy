// Quiz A - first attempt form
// Transcribed from curriculum/content/G3U03-add-subtract.md (outcome AB-MAT3-N2)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G3U03_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "468 + 357 = ___",
    answer: "825",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "834 - 476 = ___",
    answer: "358",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "586 + 275 = ___",
    choices: ["861", "851", "761", "751"], answer: "861",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "702 - 468 = ___",
    answer: "234",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A farmer has 375 chickens. He also has 289 ducks. How many birds does the farmer have in all?",
    answer: "664 birds", accept: ["664"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A student answers 714 - 326 = 488. Use estimation to decide whether this answer is reasonable. Show your estimate.",
    answer: "Not reasonable", accept: ["Not reasonable. Estimate: 700 - 300 = 400. The claimed 488 is nearly 100 too big, beyond what rounding explains. (Exact difference: 388 - a hundreds-place slip.)"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Find the missing number: ___ + 458 = 900.",
    answer: "442",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Nina computes 523 - 268 and gets 345. She explains: \"Ones: 8 - 3 = 5. Tens: 6 - 2 = 4. Hundreds: 5 - 2 = 3.\" Find Nina's mistake and give the correct difference.",
    answer: "255", accept: ["Nina flipped the short columns - she subtracted the top digit from the bottom digit wherever the top was smaller. Subtraction never flips: columns that will not go must regroup. Ones: 3 -> 13 after regrouping, 13 - 8 = 5. Tens: 1 -> 11 after regrouping, 11 - 6 = 5. Hundreds: 4 - 2 = 2. Correct difference: 255."],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A library had 875 books. Students borrowed 349 books on Monday and 216 books on Tuesday. How many books are left in the library?",
    answer: "310 books", accept: ["310"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "956 - 578 = ___",
    answer: "378",
    hints: ["", "", ""],
  },
];
