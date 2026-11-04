// Quiz B - parallel retake form
// Transcribed from curriculum/content/G5U07-ratios.md (outcome AB-G5-5N7)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G5U07_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A marble bag has 5 red marbles and 9 blue marbles. Write the ratio of red marbles to blue marbles.",
    answer: "5 : 9", accept: ["5:9"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "4 out of 8 pizza slices have pepperoni. Write the ratio of pepperoni slices to all the slices.",
    answer: "4 : 8", accept: ["4:8"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Write \"2 out of 3\" as a fraction.",
    answer: "2/3",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Write 1/5 as a decimal.",
    answer: "0.2",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Write 3 out of 4 as a percent.",
    answer: "75%", accept: ["75% (3/4 = 75/100)"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "9 out of 10 seeds sprouted. Write this relationship as a ratio and as a percent.",
    answer: "9 : 10; 90%", accept: ["9:10; 90%"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A garden has 6 tomato plants and 10 pepper plants. a) Write the ratio of tomato plants to pepper plants. b) Write the ratio of pepper plants to all the plants.",
    answer: "a) 6 : 10 b) 10 : 16", accept: ["6 : 10; 10 : 16", "6:10; 10:16"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Mia says: \"There are 5 girls and 10 boys, so the ratio of girls to all the children is 5 : 10.\" Find Mia's error and write the correct ratio.",
    answer: "5 : 15", accept: ["Mia used the boys (the other part) as the second number. The whole is 5 + 10 = 15 children. Correct ratio: 5 : 15.", "5:15"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "Which of these is the same relationship as 0.6?",
    choices: ["6%", "60%", "6/100", "0.06"], answer: "60%",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "13 out of 20 students ride bikes to school. Write this relationship all four ways: ratio, fraction, decimal, percent.",
    answer: "13 : 20; 13/20; 0.65; 65%", accept: ["13:20; 13/20; 0.65; 65%"],
    hints: ["", "", ""],
  },
];
