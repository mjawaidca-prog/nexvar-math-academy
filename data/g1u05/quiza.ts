// Quiz A - first attempt form
// Transcribed from curriculum/content/G1U05-adding-within-20.md (outcome AB-G1-1N2)
// No hints in quizzes, by design - hint rungs are empty placeholders.
// Grade 1 form: 8 questions; gates are Q6 and Q8.

import type { PracticeItem } from "../u04";

export const G1U05_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "4 + 7 = ___",
    answer: "11",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "5 + 7 = ___",
    choices: ["11", "12", "13"], answer: "12",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A ten frame is full. 6 more dots are beside it. How many dots in all?",
    answer: "16 dots", accept: ["16"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Eli has 11 toy planes. He gets 6 more planes. How many planes does Eli have now?",
    answer: "17 planes", accept: ["17"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "One side of a balance has 4 + 4 counters. The other side has 9 counters. Is the balance level? (yes / no)",
    answer: "No", accept: ["no", "4 + 4 = 8, not 9"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Ava adds 12 + 2. She counts on from 12: \"12, 13.\" She says the sum is 13. What did Ava do wrong?",
    answer: "Ava counted 12 as the first hop; the 2 hops are 13 and 14, so 12 + 2 = 14", accept: ["12 + 2 = 14", "Ava counted 12 as the first hop"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "One part is 10. The other part is 3. What is the whole?",
    answer: "13",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A jar has 12 beads. Mia puts in 7 more beads. How many beads are in the jar now?",
    answer: "19 beads", accept: ["19"],
    hints: ["", "", ""],
  },
];
