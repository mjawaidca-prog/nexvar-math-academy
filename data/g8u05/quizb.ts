// Quiz B - parallel retake form
// Transcribed from curriculum/content/G8U05-linear-equations.md (outcome AB-G8-8A2)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G8U05_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Solve (2/7)x = 10.",
    answer: "x = 35",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Solve (2/3)x + (1/6) = (5/6) by first converting it to an equivalent integer equation.",
    answer: "x = 1",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "The solution of 5(x - 1) = 30 is:",
    choices: ["5", "6", "7", "8"], answer: "7",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Solve 2(4x + 3) = 30.",
    answer: "x = 3",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Solve 7x + 6 = 4x + 18.",
    answer: "x = 4",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Three tenths of a project's budget - that is (3/10) of the budget - is $450. What is the whole budget?",
    answer: "$1500", accept: ["b = 1500", "$1,500", "1500 dollars"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Solve 5(x + 1) = 3x + 13.",
    answer: "x = 4",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A student converts (1/4)x + 3 = 6 by multiplying by 4 and writes x + 3 = 24, then finishes with x = 21. Find the mistake, and solve the equation correctly.",
    answer: "x = 12", accept: ["The student multiplied only two of the three terms by 4 - the +3 was left unstamped, so the written equation is not equivalent to the original. (Their x = 21 fails: (1/4)(21) + 3 = 33/4, not 6.) Correct conversion: x + 12 = 24, so x = 12. Check: (1/4)(12) + 3 = 3 + 3 = 6.", "The +3 was not multiplied by 4; correct conversion x + 12 = 24 gives x = 12"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A car company charges $15 plus $0.40 per kilometre driven. A second company charges $27 plus $0.25 per kilometre. For what driving distance do the two companies charge exactly the same?",
    answer: "80 km", accept: ["d = 80 km", "80"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Solve (3/4)x - 2 = (1/4)x + 6. It is given that substituting x = 16 gives (3/4)(16) - 2 = 10 on the left and (1/4)(16) + 6 = 10 on the right.",
    answer: "x = 16", accept: ["x = 16. Convert (x4): 3x - 8 = x + 24; collect: 2x = 32; x = 16. Verification: (3/4)(16) - 2 = 12 - 2 = 10 and (1/4)(16) + 6 = 4 + 6 = 10."],
    hints: ["", "", ""],
  },
];
