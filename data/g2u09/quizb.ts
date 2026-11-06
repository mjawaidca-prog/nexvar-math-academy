// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G2U09-patterns.md (outcome AB-G2-2P1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G2U09_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A garland goes: leaf, berry, leaf, berry, leaf, berry. What part repeats?",
    answer: "Leaf, berry",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "60, 50, 40, 30, __. What number comes next?",
    answer: "20",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "What is the core of: stomp, clap, stomp, clap, stomp, clap?",
    choices: ["stomp, clap", "stomp", "clap, stomp, clap", "stomp, clap, stomp"], answer: "stomp, clap",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "In the hundred chart, what number is right above 63?",
    answer: "53",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A core is: snowflake, snowflake, tree. A border uses the core 4 times. How many snowflakes are in the border?",
    answer: "8 snowflakes", accept: ["8"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "10, 13, 16, 19, __, __. Write the next 2 numbers.",
    answer: "22, 25",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Which pattern is decreasing?",
    choices: ["8, 11, 14, 17", "15, 25, 35, 45", "6, 8, 10, 12", "44, 41, 38, 35"], answer: "44, 41, 38, 35",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Rae writes: 5, 9, 13, 17, 22. Rae says it grows by 4 each time. Why is Rae wrong?",
    choices: ["The jumps are +4, +4, +4, then +5 — growing by 4 would make the last number 21, not 22", "Rae is right — the numbers get bigger by about 4", "The pattern should grow by 5 every time"], answer: "The jumps are +4, +4, +4, then +5 — growing by 4 would make the last number 21, not 22",
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A row of the chart goes: 31, 32, 33, 34. Moving right adds 1. What number is 3 spots to the right of 34?",
    answer: "37",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Small star, big star, moon, small star, big star, moon, small star, __, __. (a) What is the core? (b) Fill the 2 gaps.",
    answer: "(a) Small star, big star, moon. (b) Big star, moon.", accept: ["small star, big star, moon; big star, moon", "Small star, big star, moon. Big star, moon."],
    hints: ["", "", ""],
  },
];
