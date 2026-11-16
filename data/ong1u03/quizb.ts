// Quiz B - parallel form
// ON G1 C2.1 "identify quantities that can change and quantities that always
// remain the same in real-life contexts."
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ONG1U03_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "What is a quantity?",
    choices: [
      "A sound an instrument makes",
      "An amount of something you can count or measure",
      "A place on a map",
    ],
    answer: "An amount of something you can count or measure",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "The number of legs on a spider. Does this quantity change or stay the same?",
    choices: ["It stays the same at 8", "It can change"],
    answer: "It stays the same at 8",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A string has 10 balloons. Two balloons pop. The number of balloons on the string - does it change or stay the same? Answer: change or stay the same.",
    answer: "It can change", accept: ["change", "changes", "it changes", "can change"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "The number of wheels on a tricycle. Does this quantity change or stay the same?",
    choices: ["It can change", "It stays the same at 3"],
    answer: "It stays the same at 3",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "The number of cookies on a plate after Dad takes two cookies off the plate. Does this quantity change or stay the same? Answer: change or stay the same.",
    answer: "It can change", accept: ["change", "changes", "it changes", "can change"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Which quantity always stays the same?",
    choices: [
      "The number of corners on a rectangle",
      "The number of fish in a pond",
      "The temperature of the air in winter",
    ],
    answer: "The number of corners on a rectangle",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "People get on and off a city bus at every stop. The number of people on the bus - does it change or stay the same?",
    choices: ["It stays the same", "It can change"],
    answer: "It can change",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - verdict",
    question: "Aisha has 4 sandwiches in her closed lunchbox. She walks to the park with the lunchbox in her backpack. Does the number of sandwiches in the lunchbox change or stay the same? Answer: change or stay the same.",
    answer: "It stays the same", accept: ["stay the same", "stays the same", "same"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "A snowman is melting on a warm day. The amount of snow in the snowman - does it change or stay the same?",
    choices: ["It can change", "It stays the same"],
    answer: "It can change",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "Which quantity always stays the same?",
    choices: [
      "The number of letters in the word cat",
      "The number of leaves on a tree",
      "The amount of sand in a sandcastle after rain",
    ],
    answer: "The number of letters in the word cat",
    hints: ["", "", ""],
  },
];
