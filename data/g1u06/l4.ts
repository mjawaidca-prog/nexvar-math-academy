// Lesson G1U06 L4 - transcribed from curriculum/content/G1U06-subtracting-within-20.md
import type { PracticeItem } from "../u04";

export const G1U06L4_GOAL =
  "I can add or subtract 0, and I know that swapping numbers changes a subtraction.";

export const G1U06L4_VOCAB = [
  { term: "Zero", def: "none; nothing there." },
  { term: "Order", def: "which number comes first." },
  { term: "Swap", def: "trade places." },
];

export const G1U06L4_TEACHING = {
  workedExample:
    "7 dots sit on a mat. Add 0 dots: still 7 dots. 7 + 0 = 7. Take away 0 dots: still 7 dots. 7 - 0 = 7. Say it plainly: adding nothing or taking away nothing leaves the number the same. And if you take away ALL of a group, nothing is left: 9 - 9 = 0.",
  selfExplanation: {
    prompt: "Adding 0...",
    choices: [
      "Keeps the number the same",
      "Makes the number bigger",
    ],
    answer: "Keeps the number the same",
  },
  paired: "12 + 0 = 12 and 12 - 0 = 12",
  faded:
    "\"15 - 0 = ___ and 0 + 15 = ___.\" -> 15; 15",
};

export const G1U06L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "11 + 0 = ___",
    answer: "11",
    hints: [
      "You add nothing to 11.",
      "The group does not change.",
      "11 + 0 = ___.",
    ],
  },
  {
    n: 2, type: "short",
    question: "14 - 0 = ___",
    answer: "14",
    hints: [
      "You take nothing away from 14.",
      "The group does not change.",
      "14 - 0 = ___.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "8 - 8 = ___",
    choices: ["8", "1", "0"], answer: "0",
    hints: [
      "You take away ALL 8 dots.",
      "Count what is left on the mat.",
      "Nothing is left: 8 - 8 = ___.",
    ],
  },
  {
    n: 4, type: "short",
    question: "Ben has 13 marbles. He loses 0 marbles. How many marbles does Ben have?",
    answer: "13 marbles", accept: ["13"],
    hints: [
      "Ben loses nothing.",
      "His group does not change.",
      "13 - 0 = ___.",
    ],
  },
  {
    n: 5, type: "short",
    question: "6 + 9 = 15. What is 9 + 6?",
    answer: "15",
    hints: [
      "Adding can swap its numbers.",
      "The parts are the same: 6 and 9.",
      "The sum stays ___.",
    ],
  },
  {
    n: 6, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Nia does 5 - 9. She says, \"I can swap the numbers: 9 - 5 = 4, so my answer is 4 too.\" What is Nia wrong about?",
    answer: "Subtraction cannot swap. You cannot take 9 away from only 5 dots. 9 - 5 = 4 is a different problem", accept: ["Subtraction cannot swap", "You cannot take 9 away from only 5 dots"],
    hints: [
      "Try it with dots: put out 5 dots.",
      "Now try to take away 9 dots. Can you?",
      "Taking away more than you have cannot be done, so the swap does not ___.",
    ],
    wrongFeedback:
      "Adding can swap - the parts just join in a different order. Subtracting cannot swap: you cannot take away more than you have.",
  },
  {
    n: 7, type: "short",
    question: "0 + 17 = ___",
    answer: "17",
    hints: [
      "You start with nothing and add 17.",
      "Or swap: adding can swap.",
      "17 + 0 = ___.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Sam has 16 points in a game. He gives away all 16 points. How many points does Sam have now?",
    answer: "0 points", accept: ["0"],
    hints: [
      "Sam gives away ALL of his points.",
      "Take 16 away from 16.",
      "Nothing is left: 16 - 16 = ___.",
    ],
  },
];
