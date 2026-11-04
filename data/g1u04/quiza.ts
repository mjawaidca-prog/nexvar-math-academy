// Quiz A - first attempt form
// Transcribed from curriculum/content/G1U04-making-10.md (outcome AB-G1-1N2)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G1U04_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A full ten frame and 9 more dots. How many dots in all?",
    answer: "19",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Two parts: 6 and 4. What is the whole?",
    answer: "10",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "The whole is 11. One part is 5. What is the other part?",
    choices: ["5", "6", "7"], answer: "6",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A baker fills a tray with 10 buns. He puts 4 more buns beside the tray. How many buns are there in all?",
    answer: "14",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Use make-a-ten: 9 + 2. What is the sum?",
    answer: "11",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "The whole is 12. One part is 8. Kim says: \"The other part is 5.\" What is wrong?",
    answer: "Kim is wrong. 8 and 5 make 13, not 12. The other part is 4.", accept: ["4", "The other part is 4"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "The whole is 15. One part is 10. What is the other part?",
    answer: "5",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Use make-a-ten: 8 + 7. What is the sum?",
    answer: "15",
    hints: ["", "", ""],
  },
];
