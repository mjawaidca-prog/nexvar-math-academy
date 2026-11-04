// Lesson G1U06 L1 - transcribed from curriculum/content/G1U06-subtracting-within-20.md
import type { PracticeItem } from "../u04";

export const G1U06L1_GOAL =
  "I can take away to find how many are left, and compare to find how many more.";

export const G1U06L1_VOCAB = [
  { term: "Subtract", def: "to take away, or to compare two groups." },
  { term: "Difference", def: "how many are left, or how many more." },
  { term: "Take away", def: "move some out of a group." },
  { term: "Minus sign (-)", def: "the sign that means subtract." },
];

export const G1U06L1_TEACHING = {
  workedExample:
    "12 dots sit on a mat. Cross out 4 dots. Count the dots that are left: 8. 12 - 4 = 8. The difference is 8. Say it plainly: subtracting can mean taking some away. What stays is the answer.",
  selfExplanation: {
    prompt: "We subtract here because...",
    choices: [
      "Some dots are taken away",
      "More dots are added",
    ],
    answer: "Some dots are taken away",
  },
  paired: "11 dots. Cross out 3 dots. -> 11 - 3 = 8",
  faded:
    "\"14 dots. Cross out 5 dots. Count the dots left: ___\" -> 9",
};

export const G1U06L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "10 - 4 = ___",
    answer: "6",
    hints: [
      "Start with 10 dots in your head.",
      "Cross out 4 dots.",
      "Count what is left: start at 10, take away 4 - ___.",
    ],
  },
  {
    n: 2, type: "short",
    question: "13 - 5 = ___",
    answer: "8",
    hints: [
      "Start with 13 dots.",
      "Cross out 5 dots, one at a time.",
      "Count the left-over dots: ___.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "11 - 6 = ___",
    choices: ["4", "5", "6"], answer: "5",
    hints: [
      "Start at 11 and take away 6.",
      "Count back: 10, 9, 8, 7, 6, 5.",
      "You land on ___.",
    ],
  },
  {
    n: 4, type: "short",
    question: "Sara has 14 crayons. She gives 6 crayons to Sam. How many crayons does Sara have now?",
    answer: "8 crayons", accept: ["8"],
    hints: [
      "Sara's crayons go down by 6.",
      "Start at 14 and count back 6.",
      "Count back: 13, 12, 11, 10, 9, ___.",
    ],
  },
  {
    n: 5, type: "short",
    question: "Tom has 15 cards. Kim has 10 cards. How many more cards does Tom have?",
    answer: "5 more cards", accept: ["5"],
    hints: [
      "Match the two rows in your head.",
      "Count Tom's extra cards past 10.",
      "From 10 to 15 is ___ more.",
    ],
  },
  {
    n: 6, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Ben does 12 - 5. He counts back: 12, 11, 10, 9, 8. He says 8 are left. What did Ben do wrong?",
    answer: "Ben counted the starting number 12 as the first step back. The 5 steps back are 11, 10, 9, 8, 7. 12 - 5 = 7", accept: ["12 - 5 = 7", "Ben counted the starting number 12 as the first step back"],
    hints: [
      "Stand on 12. Do not count the 12.",
      "Each step back lands on a NEW number.",
      "Step back 5 times: 11, 10, 9, 8, ___.",
    ],
    wrongFeedback:
      "Stand ON the number. A step back must land on a new number. Count the steps, not the numbers you touch.",
  },
  {
    n: 7, type: "short",
    question: "A full ten frame has 10 dots. 3 dots are crossed out. How many dots are not crossed out?",
    answer: "7 dots", accept: ["7"],
    hints: [
      "The frame starts with 10 dots.",
      "3 dots are crossed out.",
      "Count the dots with no cross: ___.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "There are 17 birds in a tree. 8 birds fly away. How many birds are in the tree now?",
    answer: "9 birds", accept: ["9"],
    hints: [
      "The birds go down by 8.",
      "Start at 17 and count back 8.",
      "Count back: 16, 15, 14, 13, 12, 11, 10, ___.",
    ],
  },
];
