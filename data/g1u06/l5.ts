// Lesson G1U06 L5 - transcribed from curriculum/content/G1U06-subtracting-within-20.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G1U06L5_GOAL =
  "I can read a story, find the two numbers, and subtract to solve.";

export const G1U06L5_VOCAB = [
  { term: "Left", def: "how many stay after some go away." },
  { term: "How many more", def: "the gap between two groups." },
  { term: "Take away", def: "move some out of a group." },
];

export const G1U06L5_TEACHING = {
  workedExample:
    "\"There are 15 ducks on a pond. 6 ducks fly away. How many ducks are on the pond now?\" The story says \"fly away,\" so ducks leave. Subtract: 15 - 6 = 9. There are 9 ducks now. Say it plainly: first find the two numbers. Then ask: does something go away, or do groups join?",
  selfExplanation: {
    prompt: "How do you know this story is a subtraction?",
    choices: [
      "Some ducks leave the pond, so fewer are left",
      "The story has the word 'ducks' in it",
    ],
    answer: "Some ducks leave the pond, so fewer are left",
  },
  paired: "\"Sara has 13 balloons. 5 balloons pop. How many balloons does Sara have now?\" -> 13 - 5 = 8",
  faded:
    "\"There are 17 apples in a box. Tom takes 8 apples out. 17 - 8 = ___\" -> 9",
  visuals: {
    workedExample: { kind: "numberLine", min: 7, max: 17, start: 15, jumps: [{ from: 15, to: 9, hops: 6 }], caption: "15 ducks, and 6 fly away. Count back 6 hops from 15: land on 9." } satisfies VisualSpec,
    paired: { kind: "numberLine", min: 6, max: 15, start: 13, jumps: [{ from: 13, to: 8, hops: 5 }], caption: "13 balloons, 5 pop. Hop back 5 from 13: 8 balloons left." } satisfies VisualSpec,
  },
};

export const G1U06L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "There are 13 birds on a fence. 4 birds fly away. How many birds are on the fence now?",
    answer: "9 birds", accept: ["9"],
    hints: [
      "Find the two numbers in the story.",
      "Birds fly away. Subtract 13 - 4.",
      "Count back 4: 12, 11, 10, ___.",
    ],
    wrongFeedback:
      "Count back from 13: 12, 11, 10, 9. There are 9 birds now.",
  },
  {
    n: 2, type: "short",
    question: "Ben has 15 toy trucks. He gives 8 trucks to Eli. How many trucks does Ben have now?",
    answer: "7 trucks", accept: ["7"],
    hints: [
      "Ben's trucks go down by 8.",
      "Think addition: 8 + ___ = 15.",
      "8 + 7 = 15, so 15 - 8 = ___.",
    ],
    wrongFeedback:
      "Think adding: 8 + 7 = 15, so 15 - 8 = 7. Ben has 7 trucks now.",
  },
  {
    n: 3, type: "mc",
    question: "A baker makes 12 muffins. She sells 5 muffins. How many muffins are left?",
    choices: ["6", "7", "8"], answer: "7",
    hints: [
      "Muffins are sold, so they go away.",
      "Count back 5 from 12.",
      "Count back: 11, 10, 9, 8, ___.",
    ],
    wrongFeedback:
      "Count back from 12: 11, 10, 9, 8, 7. There are 7 muffins left.",
  },
  {
    n: 4, type: "short",
    question: "Zoe has 18 stickers. Mia has 11 stickers. How many more stickers does Zoe have?",
    answer: "7 more stickers", accept: ["7"],
    visual: { kind: "array", layout: "grid", rowCounts: [18, 11], caption: "Zoe's 18 stickers against Mia's 11. The part of Zoe's row that sticks out is how many more she has." } satisfies VisualSpec,
    hints: [
      "The story compares two groups.",
      "Match the rows: both have 11.",
      "Count Zoe's extra stickers past 11, up to 18: ___.",
    ],
    wrongFeedback:
      "Match the rows: both have 11. Count Zoe's extra stickers up to 18: 7 more.",
  },
  {
    n: 5, type: "short",
    question: "There are 20 kids in a line. 11 kids go inside. How many kids are in the line now?",
    answer: "9 kids", accept: ["9"],
    visual: { kind: "numberLine", min: 7, max: 21, start: 20, jumps: [{ from: 20, to: 9, hops: 11 }], caption: "20 kids in line, 11 go inside. Hop back 11 from 20: 9 kids stay in line." } satisfies VisualSpec,
    hints: [
      "Kids leave the line. Subtract from 20.",
      "Think adding: 11 + ___ = 20.",
      "11 + 9 = 20, so 20 - 11 = ___.",
    ],
    wrongFeedback:
      "Think adding: 11 + 9 = 20, so 20 - 11 = 9. There are 9 kids in the line now.",
  },
  {
    n: 6, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question: "Story: \"A class has 16 girls and 9 boys. How many more girls than boys are there?\" Sam adds the two numbers together. What did Sam do wrong?",
    choices: ["He added — \"how many more\" means subtract", "He is right — adding finds the gap", "He used the wrong two numbers"], answer: "He added — \"how many more\" means subtract",
    visual: { kind: "array", layout: "grid", rowCounts: [16, 9], caption: "\"How many more\" compares the groups — it does not join them. Line the rows up: 16 girls, 9 boys. The sticking-out part is the difference." } satisfies VisualSpec,
    hints: [
      "Does the story join the girls and boys?",
      "\"How many more\" finds a gap. Gaps are found by subtracting.",
      "Match the rows: 16 - 9 = ___.",
    ],
    wrongFeedback:
      "'How many more' is a comparing question. The groups never join - match them and count the extra.",
  },
  {
    n: 7, type: "short",
    question: "Ana bakes 14 cookies. Her family eats 6 cookies. How many cookies are left?",
    answer: "8 cookies", accept: ["8"],
    hints: [
      "Cookies are eaten, so they go away.",
      "Think addition: 6 + ___ = 14.",
      "6 + 8 = 14, so 14 - 6 = ___.",
    ],
    wrongFeedback:
      "Think adding: 6 + 8 = 14, so 14 - 6 = 8. There are 8 cookies left.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "There are 19 oranges in a bag. Dan takes out 10 oranges. How many oranges are in the bag now?",
    answer: "9 oranges", accept: ["9"],
    hints: [
      "Oranges are taken out. Subtract from 19.",
      "Count back 10 from 19.",
      "Count back by ones: 18, 17, 16, 15, 14, 13, 12, 11, 10, ___.",
    ],
    wrongFeedback:
      "Let's count back together, slowly. Start at 19 and count back 10: 18, 17, 16, 15, 14, 13, 12, 11, 10, 9. There are 9 oranges left.",
  },
];
