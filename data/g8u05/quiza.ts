// Quiz A - first attempt form
// Transcribed from curriculum/content/G8U05-linear-equations.md (outcome AB-G8-8A2)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G8U05_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Solve (3/7)x = 15.",
    answer: "x = 35", accept: ["35"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Solve (1/4)x + (1/2) = (3/4) by first converting it to an equivalent integer equation.",
    answer: "x = 1",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "The solution of 2(x + 3) = 16 is:",
    choices: ["4", "5", "6", "11"], answer: "5",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Solve 4(3x - 2) = 28.",
    answer: "x = 3",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Solve 8x - 3 = 5x + 9.",
    answer: "x = 4",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Five eighths of a hiking trail - that is (5/8) of the trail - measures 15 km. How long is the whole trail?",
    answer: "24 km", accept: ["t = 24 km", "24"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Solve 3(x - 2) = 2x + 1.",
    answer: "x = 7",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A student converts (1/3)x + 2 = 5 by multiplying by 3 and writes x + 2 = 15, then finishes with x = 13. Find the mistake, and solve the equation correctly.",
    answer: "x = 9", accept: ["The student multiplied only two of the three terms by 3 - the +2 was left unstamped, so the written equation is not equivalent to the original. (Their x = 13 fails: (1/3)(13) + 2 = 19/3, not 5.) Correct conversion: x + 6 = 15, so x = 9. Check: (1/3)(9) + 2 = 3 + 2 = 5.", "The +2 was not multiplied by 3; correct conversion x + 6 = 15 gives x = 9"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Plan A costs $20 plus $15 per fitness class. Plan B costs $38 plus $9 per fitness class. After how many classes do the two plans cost exactly the same?",
    answer: "3 classes", accept: ["c = 3", "3"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Solve (2/3)x + 1 = (1/6)x + 4. It is given that substituting x = 6 gives (2/3)(6) + 1 = 5 on the left and (1/6)(6) + 4 = 5 on the right.",
    answer: "x = 6", accept: ["x = 6. Convert (x6): 4x + 6 = x + 24; collect: 3x = 18; x = 6. Verification: (2/3)(6) + 1 = 4 + 1 = 5 and (1/6)(6) + 4 = 1 + 4 = 5."],
    hints: ["", "", ""],
  },
];
