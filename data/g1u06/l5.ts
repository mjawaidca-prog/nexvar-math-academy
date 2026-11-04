// Lesson G1U06 L5 - transcribed from curriculum/content/G1U06-subtracting-within-20.md
import type { PracticeItem } from "../u04";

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
    prompt: "The story says 'fly away,' so I...",
    choices: [
      "Subtract",
      "Add",
    ],
    answer: "Subtract",
  },
  paired: "\"Sara has 13 balloons. 5 balloons pop. How many balloons does Sara have now?\" -> 13 - 5 = 8",
  faded:
    "\"There are 17 apples in a box. Tom takes 8 apples out. 17 - 8 = ___\" -> 9",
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
  },
  {
    n: 4, type: "short",
    question: "Zoe has 18 stickers. Mia has 11 stickers. How many more stickers does Zoe have?",
    answer: "7 more stickers", accept: ["7"],
    hints: [
      "The story compares two groups.",
      "Match the rows: both have 11.",
      "Count Zoe's extra stickers past 11, up to 18: ___.",
    ],
  },
  {
    n: 5, type: "short",
    question: "There are 20 kids in a line. 11 kids go inside. How many kids are in the line now?",
    answer: "9 kids", accept: ["9"],
    hints: [
      "Kids leave the line. Subtract from 20.",
      "Count back 11, or think: 11 + ___ = 20.",
      "11 + 9 = 20, so 20 - 11 = ___.",
    ],
  },
  {
    n: 6, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Story: \"A class has 16 girls and 9 boys. How many more girls than boys are there?\" Sam adds the two numbers together. What did Sam do wrong?",
    answer: "\"How many more\" compares the groups, so Sam should subtract, not add. 16 - 9 = 7 more girls", accept: ["16 - 9 = 7", "Sam should subtract, not add"],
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
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "There are 19 oranges in a bag. Dan takes out 10 oranges. How many oranges are in the bag now?",
    answer: "9 oranges", accept: ["9"],
    hints: [
      "Oranges are taken out. Subtract from 19.",
      "Count back 10 from 19.",
      "Land on ___: count back by ones to check.",
    ],
  },
];
