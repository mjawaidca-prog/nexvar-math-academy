// Quiz A - first attempt form
// Transcribed from curriculum/content/G5U07-ratios.md (outcome AB-G5-5N7)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G5U07_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A shelf has 7 board games and 4 card games. Write the ratio of board games to card games.",
    answer: "7 : 4", accept: ["7:4"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "9 out of 12 pieces of fruit in a basket are apples. Write the ratio of apples to all the fruit.",
    answer: "9 : 12", accept: ["9:12"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Write \"5 out of 6\" as a fraction.",
    answer: "5/6",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Write 7/10 as a decimal.",
    answer: "0.7",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Write 2 out of 5 as a percent.",
    answer: "40%", accept: ["40% (2/5 = 40/100)"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "7 out of 10 students ride the bus. Write this relationship as a ratio and as a percent.",
    answer: "7 : 10; 70%", accept: ["7:10; 70%"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A pet store has 8 puppies and 12 kittens. a) Write the ratio of puppies to kittens. b) Write the ratio of kittens to all the animals.",
    answer: "a) 8 : 12 b) 12 : 20", accept: ["8 : 12; 12 : 20", "8:12; 12:20"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Leo says: \"There are 4 red pens and 8 blue pens, so the ratio of red pens to all the pens is 4 : 8.\" Find Leo's error and write the correct ratio.",
    answer: "4 : 12", accept: ["Leo used the blue pens (the other part) as the second number. The whole is 4 + 8 = 12 pens. Correct ratio: 4 : 12.", "4:12"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "Which of these is the same relationship as 30%?",
    choices: ["3/100", "0.03", "30/100", "3.0"], answer: "30/100",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "16 out of 20 students finished their homework. Write this relationship all four ways: ratio, fraction, decimal, percent.",
    answer: "16 : 20; 16/20; 0.8; 80%", accept: ["16:20; 16/20; 0.8; 80%"],
    hints: ["", "", ""],
  },
];
