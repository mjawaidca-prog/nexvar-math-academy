// Lesson G4U07 L3 - transcribed from curriculum/content/G4U07-equality-equations.md
import type { PracticeItem } from "../u04";

export const G4U07L3_GOAL =
  "I can write an equation with one operation that tells the story of an unknown number - for adding, subtracting, multiplying, and dividing stories.";

export const G4U07L3_VOCAB = [
  { term: "Equation", def: "a mathematical statement with an equals sign, claiming the left side and the right side have the same value (e.g. n + 5 = 14)." },
  { term: "Unknown", def: "the number in a story that we do not know yet. We hold its place with a letter (like n) or a box." },
];

export const G4U07L3_TEACHING = {
  workedExample:
    "Story: \"A bag has some marbles. 5 more marbles are added. Now there are 14 marbles.\" Step 1: Hunt for the unknown: how many marbles were in the bag at the start? We do not know - call it n. Step 2: Follow the story in order: start with n, add 5, land on 14. Step 3: Write it with an equals sign: n + 5 = 14. One operation (+), one unknown, one equals sign. That is a Grade 4 equation. Second story, subtraction: \"After giving away 8 stickers, Jen has 17 stickers left.\" The unknown is the starting amount: n - 8 = 17. Say it plainly: the equation is the story rewritten in symbols - same order, same operation, with a letter standing where the unknown sits.",
  selfExplanation: {
    prompt: "In the story \"some marbles, 5 added, now 14,\" why does n stand at the START of the equation?",
    choices: [
      "The unknown is the starting amount - the story begins with it",
      "Letters always go first",
      "Because the answer, 14, must sit next to the letter",
    ],
    answer: "The unknown is the starting amount - the story begins with it",
  },
  paired: "Write the equation for: \"A number minus 6 is 13\" -> n - 6 = 13",
  faded:
    "\"'Some pencils, 9 more bought, now 25' in symbols: n + ___ = 25\" -> 9",
};

export const G4U07L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Write an equation for: \"Some apples plus 7 more apples make 19 apples.\" Use n for the unknown.",
    answer: "n + 7 = 19",
    hints: [
      "What is unknown in this story - the start, the change, or the end?",
      "The unknown start is n; the story adds 7 and lands on 19. Write it in story order.",
      "Your equation is n, then + 7, then = and the landing number.",
    ],
    wrongFeedback: "Stop and compare with the story: the equals sign points at where the story lands - 19. The start is n, the change is + 7.",
  },
  {
    n: 2, type: "short",
    question: "Write an equation for: \"A number minus 9 is 15.\"",
    answer: "n - 9 = 15",
    hints: [
      "Which operation does \"minus\" name?",
      "The unknown number comes first, then the minus part, then what it equals.",
      "n, then - 9, then = 15.",
    ],
    wrongFeedback: "An equation needs the unknown, the operation, AND the equals sign with the result - all three parts.",
  },
  {
    n: 3, type: "mc",
    question: "\"Four times a number is 28\" written as an equation is:",
    choices: ["n + 4 = 28", "n x 4 = 28", "n - 4 = 28", "n x 28 = 4"], answer: "n x 4 = 28",
    accept: ["4 x n = 28"],
    hints: [
      "\"Times\" names which operation? Eliminate the + and - options first.",
      "Between the two x options, one has the result in the wrong seat: the story lands on 28.",
      "The unknown times 4 lands on 28 - that is option...",
    ],
    wrongFeedback: "D puts 28 inside the action and lands on 4 - the story says the landing number is 28.",
  },
  {
    n: 4, type: "short",
    question: "Write an equation for: \"A number shared into 5 equal groups gives 4 in each group.\"",
    answer: "n / 5 = 4",
    hints: [
      "Sharing into equal groups is which operation?",
      "The total is the unknown n; it is shared by 5; each group gets 4.",
      "n, then / 5, then = and the size of each group.",
    ],
    wrongFeedback: "Stop and compare: the story shares INTO 5 groups OF 4 - n / 5 = 4. Check which number names the groups.",
  },
  {
    n: 5, type: "short",
    question: "Mia had some ribbons. She bought 6 more. Now she has 21 ribbons. Write an equation for the story.",
    answer: "n + 6 = 21",
    hints: [
      "What is unknown - how many Mia started with, bought, or ended with?",
      "Start unknown n, story adds the 6 she bought, lands on the 21 she has now.",
      "Write it in that order with an equals sign before the landing number.",
    ],
    wrongFeedback: "Keep story order: start, change, landing. The 21 is where the story lands, so it sits alone after the equals sign.",
  },
  {
    n: 6, type: "short",
    question: "After paying $6 for lunch, Ana has $11 left. Write an equation for how much money Ana started with.",
    answer: "n - 6 = 11",
    hints: [
      "The unknown is the starting amount. Did it grow or shrink in the story?",
      "It shrank by the $6 she paid, landing on $11. Subtraction carries the story.",
      "n, then minus the lunch money, then = and what is left.",
    ],
    wrongFeedback: "Stop and compare: paying for lunch takes money away, so the story runs n - 6 = 11, not n + 6.",
  },
  {
    n: 7, type: "mc",
    question: "Which story matches the equation n x 6 = 42?",
    choices: [
      "A number plus 6 equals 42",
      "There are 6 rows with the same number of chairs in each row, and 42 chairs in all",
      "A number take away 6 equals 42",
      "A number shared into 6 equal groups gives 42 in each group",
    ],
    answer: "There are 6 rows with the same number of chairs in each row, and 42 chairs in all",
    hints: [
      "Read the equation's operation first: what does x 6 claim about the story?",
      "x 6 means \"6 equal groups of n.\" Option D is a sharing story - that would be /, not x.",
      "Only one option describes 6 equal groups building up to a total of 42.",
    ],
    wrongFeedback: "D names a sharing action, so its equation is n / 6 = 42 - not n x 6. This lesson writes the equation that names the story's action: building equal groups is x, sharing a total into groups is /. Only the rows story builds 6 equal groups of n up to 42.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "For the story \"Lena had some shells. She found 12 more. Now she has 30 shells,\" Noah writes the equation 12 + 30 = n. Write the correct equation.",
    answer: "n + 12 = 30", accept: ["Noah added the \"found\" shells to the final total - his equation claims the start was 12 + 30 = 42, but the story says Lena ENDS with 30. The unknown start plus the 12 found lands on 30: n + 12 = 30."],
    hints: [
      "In the story, is 30 the start, the change, or the landing number?",
      "30 is where the story lands, so 30 belongs alone after the equals sign. The start is the unknown, and the change is +12.",
      "Rearrange Noah's numbers into story order: unknown, + 12, = 30.",
    ],
    wrongFeedback: "An equation must be the story in symbols - start, change, landing. Noah's version tells a different story: starting at 12 and ending at 42.",
  },
  {
    n: 9, type: "short",
    question: "A rope n metres long is cut into 3 equal pieces. Each piece is 8 m long. Write an equation for the story.",
    answer: "n / 3 = 8",
    hints: [
      "Cutting a total length into equal pieces is which operation?",
      "The unknown total n is divided into 3 pieces, and the story lands on the piece size, 8.",
      "n, then / 3, then = the piece length.",
    ],
    wrongFeedback: "Stop and compare: this lesson asks for the story's own equation - the cutting action is division: n / 3 = 8. (3 x 8 = n would be the solving step, not the story's equation.)",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Five friends share some grapes equally. Each friend gets 9 grapes. Write an equation for the story. Use n for the total number of grapes.",
    answer: "n / 5 = 9, where n is the total number of grapes the friends started with", accept: ["n / 5 = 9"],
    hints: [
      "What is being shared, and is that amount known or unknown?",
      "The grapes total is unknown; it is shared by 5 friends; the landing number is each friend's share, 9.",
      "Your equation divides the unknown by the number of friends - then finish by naming what n counts.",
    ],
    wrongFeedback: "The grapes total is unknown; it is shared by 5 friends and lands on 9 each: n / 5 = 9.",
  },
];
