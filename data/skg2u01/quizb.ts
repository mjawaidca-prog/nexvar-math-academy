// Quiz B - parallel retake form
// SK G2 SS2.2 non-standard units for measurement of mass.
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const SKG2U01_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Which unit would be a BAD choice for measuring the mass of a chair?",
    choices: ["A grain of rice", "A book", "A brick"],
    answer: "A grain of rice",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A backpack balances 14 cubes. A lunch kit balances 9 cubes. How many more cubes does the backpack balance?",
    answer: "5 cubes", accept: ["5"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "(a) A puppy measures 16 marbles. A kitten measures 11 big blocks. Can you tell which is heavier? Answer yes or no. (b) What must be the same before you can compare?",
    answer: "(a) No (b) The unit",
    accept: ["no; the unit", "No - the same unit must be used"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A cabbage balances 5 big cans. A cauliflower balances 8 big cans. A turnip balances 5 big cans. Write the order from lightest to heaviest.",
    answer: "Cabbage and turnip are equal and lightest; cauliflower is heaviest",
    accept: ["Cabbage = turnip, then cauliflower", "cabbage and turnip tie, then cauliflower", "Cabbage, turnip, cauliflower"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "A melon measures 30 small beads, then 10 large beads. The melon's mass did not change. Why did the count drop?",
    choices: [
      "Large beads are bigger units, so fewer are needed",
      "The melon dried out and got lighter",
      "Small beads cannot be used as units",
    ],
    answer: "Large beads are bigger units, so fewer are needed",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "One snow boot balances about 10 cubes. Estimate: about how many cubes would TWO matching snow boots balance?",
    answer: "About 20 cubes", accept: ["20", "about 20"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "To measure the mass of an orange, which is the BEST unit choice?",
    choices: ["A crumb", "A marble", "A watermelon"],
    answer: "A marble",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ana says: 'My dog is heavier than your cat. My dog balanced 25 grapes and your cat balanced 20 blocks, and 25 is more than 20.' What is wrong with Ana's claim?",
    answer: "The two measurements use different units, so the counts cannot be compared",
    accept: [
      "Different units cannot be compared",
      "She compared counts in different units - grapes and blocks are not the same size",
      "Both animals must be measured in the same unit first",
    ],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A spoon balances 1 cube. A fork balances 2 cubes. A knife balances 2 cubes. Which is the lightest?",
    answer: "The spoon", accept: ["spoon"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) You want to measure the mass of a heavy dictionary. Which is the better unit: a feather or a block? (b) Is the better unit the bigger one or the smaller one?",
    answer: "(a) A block (b) Bigger",
    accept: ["a block; bigger", "Block and bigger", "(a) Block (b) Bigger"],
    hints: ["", "", ""],
  },
];
