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
    choices: ["2, 4, 6, 8", "3, 6, 9, 12", "5, 15, 25, 35", "20, 18, 16, 14"], answer: "5, 15, 25, 35",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Eli looks at: kite, balloon, kite, balloon, kite, cup. He says, \"The core kite, balloon keeps going to the end.\" Why is Eli wrong?",
    answer: "The pattern breaks at the last element. If the core kept going, the sixth element would be balloon; it is cup. A core must match every spot to the end.",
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
    answer: "(a) Big dot, little dot. (b) Little dot. (c) Size (big to little).", accept: ["big dot, little dot; little dot; size"],
    hints: ["", "", ""],
  },
];
