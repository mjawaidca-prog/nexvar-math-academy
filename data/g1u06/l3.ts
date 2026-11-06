// Lesson G1U06 L3 - transcribed from curriculum/content/G1U06-subtracting-within-20.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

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
      "They use the same three numbers",
    ],
    answer: "They undo each other",
  },
  paired: "14 - 8: think 8 + 6 = 14. -> 6",
  faded:
    "\"12 - 5: 5 + ___ = 12, so 12 - 5 = ___.\" -> 7; 7",
  visuals: {
    workedExample: {
      kind: "array",
      layout: "groups",
      clusters: [{ dots: [{ tone: "a", count: 6 }] }, { dots: [{ tone: "result", count: 7 }] }],
      joiner: "+",
      caption: "6 + 7 = 13. The sum you know answers the subtraction: 13 − 6 = 7.",
    } satisfies VisualSpec,
    paired: {
      kind: "array",
      layout: "groups",
      clusters: [{ dots: [{ tone: "a", count: 8 }] }, { dots: [{ tone: "result", count: 6 }] }],
      joiner: "+",
      caption: "8 + 6 = 14, so 14 − 8 = 6.",
    } satisfies VisualSpec,
  },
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
    wrongFeedback:
      "Think adding: 5 + 6 = 11, so 11 - 5 = 6.",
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
    wrongFeedback:
      "Think adding: 7 + 5 = 12, so 12 - 7 = 5.",
  },
  {
    n: 3, type: "mc",
    question: "Which sum helps you solve 14 - 6?",
    choices: ["6 + 8 = 14", "6 + 6 = 12", "14 + 6 = 20"], answer: "6 + 8 = 14",
    hints: [
      "The helping sum must end at 14.",
      "It must start with the number taken away, 6.",
      "Only one sum starts with 6 and ends at 14.",
    ],
    wrongFeedback:
      "The helping sum must start with 6 and end at 14: 6 + 8 = 14.",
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
    wrongFeedback:
      "Think adding: 9 + 7 = 16, so 16 - 9 = 7. There are 7 kids now.",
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
    wrongFeedback:
      "Check by adding: 9 + 8 = 17. The sum lands on 17, so yes, 17 - 8 = 9 is right.",
  },
  {
    n: 6, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question: "Max does 13 - 7. He thinks: 7 + 7 = 14, so the answer must be 7. What did Max do wrong?",
    choices: ["His sum ends at 14, not 13", "He is right — 13 - 7 = 7", "He should not use adding"], answer: "His sum ends at 14, not 13",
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
    wrongFeedback:
      "Think adding: 7 + 8 = 15, so 15 - 7 = 8.",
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
    wrongFeedback:
      "Let's check with adding. 9 + 9 = 18, so 18 - 9 = 9. There are 9 buns left.",
  },
];
