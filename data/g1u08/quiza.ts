// Quiz A - first attempt form
// Transcribed from curriculum/content/G1U08-one-half.md (outcome AB-G1-1N3)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G1U08_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Put 8 blocks into two equal groups. How many blocks are in one-half?",
    answer: "4",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A round cake is cut into two equal pieces. One piece is one-___ of the cake.",
    answer: "One-half", accept: ["one-half", "half", "one half", "1/2"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which shows one-half of 6?",
    choices: ["Groups of 4 and 2", "Groups of 3 and 3", "Groups of 1 and 5"], answer: "Groups of 3 and 3",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A ribbon is cut into a long piece and a short piece. Is the long piece one-half of the ribbon?",
    answer: "No", accept: ["no"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Two friends share 4 muffins fairly. Each friend gets one-half. How many muffins does each friend get?",
    answer: "2",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Jae splits 8 counters into 5 and 3. She says 5 is one-half of 8. What is one-half of 8?",
    answer: "4",
    accept: ["Jae's groups are not equal: 5 is more than 3. One-half of 8 is 4, because 4 and 4 match and make 8."],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "One-half of a set is 5. How many are in the whole set?",
    answer: "10",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "There are 10 pencils. One-half of the pencils are red. How many pencils are red?",
    answer: "5",
    hints: ["", "", ""],
  },
];
