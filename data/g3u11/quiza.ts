// Quiz A - first attempt form
// Transcribed from curriculum/content/G3U11-sequences.md (outcome 3P1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G3U11_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "In the sequence 11, 13, 15, 17, 19, is every term even or odd?",
    answer: "Odd", accept: ["odd"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Is this sequence finite or infinite? 48, 40, 32, 24",
    answer: "Finite", accept: ["finite"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "The missing term in 3, 6, ___, 12, 15 is:",
    choices: ["8", "9", "10", "18"], answer: "9",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "In the sequence 20, 30, 40, 50, 60, what is the 4th term?",
    answer: "50",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Sam counts his marbles by 4s: 4, 8, 12, 16, 20. What is the 5th term, and what multiplication shows it?",
    answer: "20 - 5 × 4 = 20", accept: ["20", "5 × 4 = 20"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "What do the three dots mean in 6, 12, 18, 24, …?",
    answer: "The sequence keeps going - it has no last term",
    accept: ["It never ends", "It keeps going"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "The change from term to term in 40, 34, 28, 22 is:",
    choices: ["Add 6 each time", "Subtract 6 each time", "Subtract 4 each time", "Add 4 each time"], answer: "Subtract 6 each time",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Jay says 94 is odd because 9 is odd and 94 has a 9 in it. Find Jay's mistake.",
    answer: "Even and odd are decided by the LAST digit, not the first. 94 ends in 4, so 94 is even.",
    accept: ["94 is even", "The last digit decides; 94 ends in 4, so 94 is even"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A frog hops by 3s on a number track: 3, 6, 9, 12. It makes one more hop. Where does it land?",
    answer: "15",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Find both missing terms, and describe the change from term to term: 8, ___, 24, ___, 40.",
    answer: "16 and 32; the change is add 8 each time",
    accept: ["16 and 32; add 8 each time", "16, 32; counting by 8s"],
    hints: ["", "", ""],
  },
];
