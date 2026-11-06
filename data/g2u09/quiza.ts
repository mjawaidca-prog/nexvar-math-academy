// Quiz A - first attempt form
// Transcribed from curriculum/content/G2U09-patterns.md (outcome AB-G2-2P1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G2U09_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Beads go: red, star, red, star, red, star. What part repeats?",
    answer: "Red, star",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "3, 5, 7, 9, __. What number comes next?",
    answer: "11",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "What is the core of: hop, hop, clap, hop, hop, clap?",
    choices: ["hop", "clap", "hop, clap", "hop, hop, clap"], answer: "hop, hop, clap",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "In the hundred chart, what number is right below 48?",
    answer: "58",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A core is: bell, bell, bell, drum. The core is used 2 times in a pattern. How many bells are in the pattern?",
    answer: "6 bells", accept: ["6"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "40, 37, 34, 31, __. What number comes next?",
    answer: "28",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Which pattern grows by 10?",
    choices: ["2, 4, 6, 8", "3, 6, 9, 12", "4, 14, 24, 34", "20, 18, 16, 14"], answer: "4, 14, 24, 34",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Eli writes: 3, 7, 11, 15, 20. Eli says it grows by 4 each time. Why is Eli wrong?",
    choices: ["The jumps are +4, +4, +4, then +5 — growing by 4 would make the last number 19, not 20", "Eli is right — the numbers get bigger by about 4", "The pattern should grow by 5 every time"], answer: "The jumps are +4, +4, +4, then +5 — growing by 4 would make the last number 19, not 20",
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "In the chart, a column is shaded from 7: 7, 17, 27. What are the next 2 shaded numbers?",
    answer: "37, 47",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Big dot, little dot, big dot, little dot, big dot, __. (a) What is the core? (b) What comes next? (c) What attribute changes inside the core?",
    answer: "(a) Big dot, little dot. (b) Little dot. (c) Size (big to little).", accept: ["big dot, little dot; little dot; size", "Big dot, little dot; little dot; size (big to little)", "Big dot, little dot. Little dot. Size."],
    hints: ["", "", ""],
  },
];
