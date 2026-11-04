// Quiz B - retake form, parallel to Quiz A
// Transcribed from curriculum/content/G4U07-equality-equations.md (outcome AB-G4-4A1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G4U07_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find the value of 6 + 2 x 7.",
    answer: "20",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Build an expression that uses multiplication and has value 30.",
    answer: "5 x 6", accept: ["3 x 10", "30 x 1", "Any multiplication expression whose value is 30"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which expression has the same value as 5 x 6?",
    choices: ["32 - 4", "45 / 5", "28 + 4", "15 + 15"], answer: "15 + 15",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Write an equation for: \"A number minus 5 is 16.\" Use n for the unknown.",
    answer: "n - 5 = 16",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Start with the true equation 7 + 6 = 13. You subtract 2 from the LEFT side. What must happen to the right side to keep the equation true, and what is the new equation?",
    answer: "Subtract 2 from the right side too: 5 + 6 = 11",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Solve n - 9 = 18.",
    answer: "n = 27",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Solve n x 4 = 36.",
    answer: "n = 9",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Omar solves n - 8 = 15 by SUBTRACTING 8 from both sides and announces n = 7. Show that his answer fails the check, explain his mistake, and solve the equation correctly.",
    answer: "n = 23", accept: ["Check Omar: 7 - 8 cannot equal 15 - his answer is wrong. He repeated the operation instead of undoing it: - 8 is undone by adding 8. Correct: add 8 to both sides - n = 23. Check: 23 - 8 = 15."],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A class is collecting bottles. After adding 14 more bottles, the class has 38 bottles. How many bottles did the class start with? Write the equation and solve it.",
    answer: "n = 24 bottles", accept: ["n + 14 = 38, so n = 24 bottles", "24"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Solve n / 7 = 6 and check your answer by putting it back into the original equation.",
    answer: "n = 42", accept: ["Multiply both sides by 7: n = 42. Check: 42 / 7 = 6."],
    hints: ["", "", ""],
  },
];
