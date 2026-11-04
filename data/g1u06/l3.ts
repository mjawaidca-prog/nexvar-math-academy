// Lesson G1U06 L3 - transcribed from curriculum/content/G1U06-subtracting-within-20.md
import type { PracticeItem } from "../u04";

export const G1U06L3_GOAL =
  "I can use a sum I know to find a difference.";

export const G1U06L3_VOCAB = [
  { term: "Undo", def: "to go back to how things were." },
  { term: "Related", def: "belonging to the same family of facts." },
  { term: "Check", def: "use adding to test a subtraction." },
];

export const G1U06L3_TEACHING = {
  workedExample:
    "13 - 6. Think addition: 6 + ? = 13. 6 + 7 = 13, so the missing part is 7. 13 - 6 = 7. Say it plainly: addition and subtraction undo each other. A sum you know can answer a subtraction.",
  selfExplanation: {
    prompt: "Addition helps with subtraction because...",
    choices: [
      "They undo each other",
      "They use the same sign",
    ],
    answer: "They undo each other",
  },
  paired: "14 - 8: think 8 + 6 = 14. -> 6",
  faded:
    "\"12 - 5: 5 + ___ = 12, so 12 - 5 = ___.\" -> 7; 7",
};

export const G1U06L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "11 - 5 = ___ (Think: 5 + ___ = 11.)",
    answer: "6",
    hints: [
      "Flip it into a sum: 5 + ___ = 11.",
      "Count on from 5 to 11.",
      "5 + 6 = 11, so 11 - 5 = ___.",
    ],
  },
  {
    n: 2, type: "short",
    question: "12 - 7 = ___",
    answer: "5",
    hints: [
      "Think: 7 + ___ = 12.",
      "Count on from 7 to 12.",
      "7 + 5 = 12, so 12 - 7 = ___.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "Which sum helps you solve 14 - 6?",
    choices: ["6 + 8 = 14", "6 + 6 = 12", "14 + 6 = 20"], answer: "6 + 8 = 14",
    hints: [
      "The helping sum must end at 14.",
      "It must start with the number taken away, 6.",
      "Only one sum starts with 6 and ends at ___.",
    ],
  },
  {
    n: 4, type: "short",
    question: "There are 16 kids in a class. 9 kids go home. How many kids are in the class now?",
    answer: "7 kids", accept: ["7"],
    hints: [
      "Think: 9 + ___ = 16.",
      "Count on from 9 to 16.",
      "9 + 7 = 16, so 16 - 9 = ___.",
    ],
  },
  {
    n: 5, type: "short",
    question: "Use adding to check: Is 17 - 8 = 9 right? (yes / no)",
    answer: "Yes", accept: ["yes", "Yes. 9 + 8 = 17"],
    hints: [
      "Add the answer to the number taken away.",
      "Add 9 + 8.",
      "9 + 8 = 17. Did you land on the starting number?",
    ],
  },
  {
    n: 6, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Max does 13 - 7. He thinks: 7 + 7 = 14, so the answer must be 7. What did Max do wrong?",
    answer: "Max's helping sum ends at 14, but it must end at 13. 7 + 6 = 13, so 13 - 7 = 6", accept: ["13 - 7 = 6", "Max's helping sum ends at 14, but it must end at 13"],
    hints: [
      "Look at the number Max must land on: 13.",
      "His sum lands on 14. That is too far.",
      "Find the sum that ends at 13: 7 + 6 = ___.",
    ],
    wrongFeedback:
      "The helping sum must END at the starting number of the subtraction. Check the end before you use it.",
  },
  {
    n: 7, type: "short",
    question: "15 - 7 = ___",
    answer: "8",
    hints: [
      "Think: 7 + ___ = 15.",
      "Count on from 7 to 15.",
      "7 + 8 = 15, so 15 - 7 = ___.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A baker makes 18 buns. He sells 9 buns. How many buns are left?",
    answer: "9 buns", accept: ["9"],
    hints: [
      "Think: 9 + ___ = 18.",
      "Count on from 9 to 18.",
      "9 + 9 = 18, so 18 - 9 = ___.",
    ],
  },
];
