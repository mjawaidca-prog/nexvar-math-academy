// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G1U04-making-10.md (outcome AB-G1-1N2)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G1U04_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A full ten frame and 8 more dots. How many dots in all?",
    answer: "18",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Two parts: 7 and 5. What is the whole?",
    answer: "12",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "The whole is 14. One part is 9. What is the other part?",
    choices: ["4", "5", "6"], answer: "5",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Sara has one full ten frame of beads and 3 extra beads. How many beads does Sara have?",
    answer: "13",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Use make-a-ten: 9 + 6. What is the sum?",
    answer: "15",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "For 9 + 6, Jay moves 1 counter to the 9. Then Jay writes: 10 + 6 = 16. What did Jay do wrong? Write the right number: ___",
    answer: "Jay forgot: after moving 1, the 6 becomes 5. It is 10 + 5 = 15, not 16.", accept: ["15", "After moving 1, the 6 becomes 5, so it is 10 + 5 = 15"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "The whole is 14. One part is 9. Ben says: \"The other part is 6.\" Write the right number: ___",
    answer: "9 and 5 make 14. The other part is 5.", accept: ["5", "The other part is 5"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Use make-a-ten: 9 + 9. What is the sum?",
    answer: "18",
    hints: ["", "", ""],
  },
];
