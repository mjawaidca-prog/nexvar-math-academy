// Lesson G1U06 L1 - transcribed from curriculum/content/G1U06-subtracting-within-20.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G1U06L1_GOAL =
  "I can take away to find how many are left.";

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
      "The dots are moved into two groups",
    ],
    answer: "Some dots are taken away",
  },
  paired: "11 dots. Cross out 3 dots. -> 11 - 3 = 8",
  faded:
    "\"14 dots. Cross out 5 dots. Count the dots left: ___\" -> 9",
  visuals: {
    workedExample: { kind: "array", layout: "grid", rows: 3, cols: 4, crossedRows: 1, caption: "12 dots on the mat. The crossed-out row is the 4 dots taken away. Count the dots that are left: 8." } satisfies VisualSpec,
    paired: { kind: "array", layout: "grid", rowCounts: [4, 4, 3], crossedRows: 1, caption: "11 dots. Cross out 3 dots — the crossed row. Count what is left." } satisfies VisualSpec,
  },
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
    wrongFeedback:
      "Let's count back together: start at 10, take away 4. 9, 8, 7, 6. 10 - 4 = 6.",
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
    wrongFeedback:
      "Cross out 5 dots, one at a time. Count the dots left, slowly: there are 8.",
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
    wrongFeedback:
      "Count back from 11, one step at a time: 10, 9, 8, 7, 6, 5. You land on 5.",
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
    wrongFeedback:
      "Count back from 14: 13, 12, 11, 10, 9, 8. Sara has 8 crayons now.",
  },
  {
    n: 5, type: "short",
    question: "Tom has 15 cards. Kim has 10 cards. How many more cards does Tom have?",
    answer: "5 more cards", accept: ["5"],
    visual: { kind: "array", layout: "grid", rowCounts: [15, 10], caption: "Tom's 15 cards in one row, Kim's 10 in the other. The part of Tom's row that sticks out past Kim's row is how many more cards he has." } satisfies VisualSpec,
    hints: [
      "Match the two rows in your head.",
      "Count Tom's extra cards past 10.",
      "From 10 to 15 is ___ more.",
    ],
    wrongFeedback:
      "Match the cards in two rows. Tom has 5 extra cards past 10. 15 - 10 = 5.",
  },
  {
    n: 6, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question: "Ben does 12 - 5. He counts back: 12, 11, 10, 9, 8. He says 8 are left. What did Ben do wrong?",
    choices: ["He counted 12 as a step back", "He is right — 12 - 5 = 8", "He took away too many steps"], answer: "He counted 12 as a step back",
    visual: { kind: "numberLine", min: 5, max: 13, start: 12, jumps: [{ from: 12, to: 7, hops: 5 }], caption: "Count back 5 from 12 — do not count 12 itself as a hop: 11, 10, 9, 8, 7. Ben counted the start, so he stopped one hop too soon." } satisfies VisualSpec,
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
    question: "A ten frame has 10 dots. 3 dots are crossed out. How many dots are left?",
    answer: "7 dots", accept: ["7"],
    hints: [
      "The frame starts with 10 dots.",
      "3 dots are crossed out.",
      "Count the dots with no cross: ___.",
    ],
    wrongFeedback:
      "The frame has 10 dots. 3 are crossed out. Count the dots with no cross: 7.",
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
    wrongFeedback:
      "Let's count back together, slowly. Start at 17: 16, 15, 14, 13, 12, 11, 10, 9. There are 9 birds left.",
  },
];
