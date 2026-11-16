// Quiz A - first attempt form
// ON G1 C2.1 "identify quantities that can change and quantities that always
// remain the same in real-life contexts."
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ONG1U03_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "What is a quantity?",
    choices: [
      "An amount of something you can count or measure",
      "A colour of a crayon",
      "The title of a storybook",
    ],
    answer: "An amount of something you can count or measure",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "The number of wheels on a bicycle. Does this quantity change or stay the same?",
    choices: ["It can change", "It stays the same at 2"],
    answer: "It stays the same at 2",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "There are 8 apples in a bowl. Ben eats one apple. The number of apples in the bowl - does it change or stay the same? Answer: change or stay the same.",
    answer: "It can change", accept: ["change", "changes", "it changes", "can change"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "The number of days in a week. Does this quantity change or stay the same?",
    choices: ["It stays the same at 7", "It can change"],
    answer: "It stays the same at 7",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "The amount of juice in a glass while Priya is drinking it. Does this quantity change or stay the same? Answer: change or stay the same.",
    answer: "It can change", accept: ["change", "changes", "it changes", "can change"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Which quantity always stays the same?",
    choices: [
      "The number of cars passing a house",
      "The number of sides on a triangle",
      "The number of birds in a tree",
    ],
    answer: "The number of sides on a triangle",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Cars keep driving past Liam's house all afternoon. The number of cars that have passed - does it change or stay the same?",
    choices: ["It can change", "It stays the same"],
    answer: "It can change",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - verdict",
    question: "Sam has 6 crayons in a closed box. He carries the box to school and shakes it on the way. Does the number of crayons in the box change or stay the same? Answer: change or stay the same.",
    answer: "It stays the same", accept: ["stay the same", "stays the same", "same"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "A puddle is drying in the sun. The amount of water in the puddle - does it change or stay the same?",
    choices: ["It stays the same", "It can change"],
    answer: "It can change",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "Which quantity always stays the same?",
    choices: [
      "The number of people on a bus",
      "The number of sides on a square",
      "The height of a growing puppy",
    ],
    answer: "The number of sides on a square",
    hints: ["", "", ""],
  },
];
