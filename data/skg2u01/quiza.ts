// Quiz A - first attempt form
// SK G2 SS2.2 non-standard units for measurement of mass.
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const SKG2U01_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "What does it mean to measure the mass of a rock 'in cubes'?",
    choices: [
      "Count how many cubes balance the rock on a balance",
      "Stack cubes on top of the rock",
      "See how long the rock is in cubes",
    ],
    answer: "Count how many cubes balance the rock on a balance",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A water bottle balances 8 cubes. A thermos balances 3 cubes. How many more cubes does the water bottle balance?",
    answer: "5 cubes", accept: ["5"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "For a fair mass measurement, all the units on the pan must be...",
    choices: ["The same unit", "As different as possible", "Heavier than the object"],
    answer: "The same unit",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A hat balances 3 marbles. A scarf balances 7 marbles. Which is heavier: the hat or the scarf?",
    answer: "The scarf", accept: ["scarf"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "A toy measures 12 paper clips, then 5 big washers. Why is the second count smaller?",
    choices: [
      "Washers are bigger units, so fewer are needed",
      "The toy got lighter",
      "Paper clips cannot measure mass",
    ],
    answer: "Washers are bigger units, so fewer are needed",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A red ball balances 6 blocks. A blue ball also balances 6 blocks. What can you say about their masses?",
    answer: "They have the same mass", accept: ["the same mass", "equal", "the same"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "You know a shoe balances about 6 cubes. A heavy winter boot is much heavier than the shoe. Which is the best estimate for the boot in cubes?",
    choices: ["About 2 cubes", "About 7 cubes", "About 20 cubes"],
    answer: "About 20 cubes",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Taj measures a plant pot. He puts 4 blocks and 3 spoons on the pan and says, 'The pot's mass is 7.' What is Taj's mistake?",
    answer: "He mixed two different units",
    accept: [
      "He used two different units",
      "The units must all be the same",
      "Blocks and spoons cannot be counted together as one unit",
    ],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A frog toy balances 5 buttons. A duck toy balances 8 buttons. A fish toy balances 6 buttons. Which toy is the heaviest?",
    answer: "The duck toy", accept: ["duck toy", "the duck"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) A pencil balances 2 paper clips. A ruler balances 5 paper clips. Which is heavier? (b) How many more paper clips does the heavier one balance?",
    answer: "(a) The ruler (b) 3 paper clips",
    accept: ["the ruler; 3 paper clips", "Ruler and 3", "(a) Ruler (b) 3"],
    hints: ["", "", ""],
  },
];
