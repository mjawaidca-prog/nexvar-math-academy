// Lesson G3U04 L1 - transcribed from curriculum/content/G3U04-multiply-divide-sense.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G3U04L1_GOAL =
  "I can build a product from equal groups. I can say how many groups, how many in each group, and how many in all - and write it with the x sign.";

export const G3U04L1_VOCAB = [
  { term: "Equal groups", def: "groups that all hold the same number of things. One multiplication sentence can only describe groups that are equal — if the groups are not equal, you need addition, or a multiplication for each different group size." },
  { term: "Factor", def: "one of the numbers being multiplied. In 4 x 6, the factors are 4 and 6." },
  { term: "Product", def: "the result of a multiplication: the total in all the groups." },
  { term: "Multiply", def: "to join equal groups into one total. The sign is x, read \"times\" or \"groups of.\"" },
];

export const G3U04L1_TEACHING = {
  workedExample:
    "There are 4 bags. Each bag holds 6 marbles. How many marbles in all? Step 1 (name the parts): groups = 4. In each group = 6. We want the total. Step 2 (write it): 4 groups of 6 -> 4 x 6. Step 3 (find the total): count the groups of 6: 6, 12, 18, 24. Product = 24. Say it plainly: the first factor counts the groups. The second factor counts what is in each group. The product counts everything.",
  selfExplanation: {
    prompt: "In 4 x 6, the 4 and the 6 tell different things because...",
    choices: [
      "4 counts groups; 6 counts each group. Swapping swaps the picture, not the total.",
      "The bigger number always goes second",
    ],
    answer: "4 counts groups; 6 counts each group. Swapping swaps the picture, not the total.",
  },
  paired: "5 shelves hold 7 books each: groups 5, in each 7 -> 5 x 7 = 35",
  faded:
    "\"3 boxes hold 8 crayons each: groups 3, in each 8 -> 3 x 8 = ___\" -> 24",
  visuals: {
    workedExample: { kind: "array", layout: "grid", rows: 4, cols: 6, caption: "4 groups of 6: 4 × 6 = 24 marbles." } satisfies VisualSpec,
    paired: { kind: "array", layout: "grid", rows: 5, cols: 7, caption: "5 shelves of 7 books: 5 × 7 = 35." } satisfies VisualSpec,
  },
};

export const G3U04L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "There are 5 groups of 6 counters. Write the multiplication and find the product.",
    answer: "5 x 6 = 30", accept: ["30", "5x6=30"],
    hints: [
      "How many groups? How many in each group? Which number goes first in the multiplication?",
      "Draw or picture 5 circles with 6 dots in each.",
      "Count by 6s five times: 6, 12, 18, 24, 30.",
    ],
    wrongFeedback:
      "Multiplication joins equal groups: the first number counts the groups, the second counts what is in each group. 5 groups of 6 is 5 x 6 — count the groups of 6 (6, 12, 18, 24, 30) to find the product. Adding 5 + 6 would join two piles instead of repeating one pile size.",
  },
  {
    n: 2, type: "short",
    question: "6 x 7 = ___",
    answer: "42",
    hints: [
      "Read it as groups: 6 groups of what?",
      "Skip count by 7 six times, one count for each group.",
      "7, 14, 21, 28, 35, 42 - the last count is the product.",
    ],
    wrongFeedback:
      "6 x 7 means 6 groups of 7. Skip count by 7 six times — 7, 14, 21, 28, 35, 42 — and track the counts as you go. Stopping one count early lands on 35, and adding 6 + 7 skips the groups altogether.",
  },
  {
    n: 3, type: "mc",
    question: "Which multiplication matches \"6 bags with 5 apples in each bag\"?",
    choices: ["6 + 5", "6 x 5", "6 - 5", "5 + 5"], answer: "6 x 5",
    hints: [
      "The story has equal groups - which sign joins equal groups into a total?",
      "Options A and D add; option C subtracts. Only one option multiplies.",
      "Match the groups (6) and the in-each (5) to the factors.",
    ],
    wrongFeedback:
      "The story is about equal groups, so the matching sentence must multiply: groups first, then the in-each number. Adding the two numbers (6 + 5) joins two piles — it does not build 6 groups of 5.",
  },
  {
    n: 4, type: "short",
    question: "A picture shows 7 rows of chairs with 4 chairs in each row. How many chairs are there?",
    answer: "28",
    visual: { kind: "array", layout: "grid", rows: 7, cols: 4, caption: "7 rows of 4 chairs: 28 — this is the picture the question describes." },
    hints: [
      "Rows are groups here. How many groups, and how many in each?",
      "Write it: 7 x 4.",
      "Count by 4s seven times to reach the product.",
    ],
    wrongFeedback:
      "Rows are groups here: 7 groups with 4 in each is 7 x 4. Count by 4s seven times to reach 28. Adding 7 + 4 counts the rows and one row's chairs as though they were two piles side by side.",
  },
  {
    n: 5, type: "short",
    question: "There are 8 tables in a classroom. Each table has 4 students. How many students are there in all?",
    answer: "32 students", accept: ["32"],
    visual: { kind: "array", layout: "grid", rows: 8, cols: 4, caption: "8 tables of 4 students: 32." },
    hints: [
      "Are the groups equal? How many groups, and how many in each?",
      "Write the multiplication with the groups first.",
      "Skip count by 4 eight times.",
    ],
    wrongFeedback:
      "Name the parts first: groups = 8 tables, in each = 4 students. Equal groups multiply: 8 x 4. Skip count by 4 eight times to reach the total.",
  },
  {
    n: 6, type: "short",
    question: "Mia has 3 boxes. She puts 9 pencils in each box. How many pencils does Mia have in all?",
    answer: "27 pencils", accept: ["27"],
    hints: [
      "Name the groups and the in-each number before computing.",
      "3 x 9: count by 9s three times.",
      "9, 18, 27 - the last count is the total.",
    ],
    wrongFeedback:
      "3 boxes with 9 in each is 3 groups of 9. Count by 9s three times: 9, 18, 27. The counts must match the boxes — stopping at two counts (18) leaves a whole box uncounted.",
  },
  {
    n: 7, type: "short",
    question: "6 x 6 = ___",
    answer: "36",
    hints: [
      "6 groups of 6. Count by 6s and keep track of the counts on your fingers.",
      "6, 12, 18, 24, 30 - one more count to go.",
      "The sixth count is the product.",
    ],
    wrongFeedback:
      "6 x 6 is 6 groups of 6. Count by 6s and keep track on your fingers: the sixth count is the product, 36. Five counts (30) is one whole group short.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Leo says: \"4 x 6 means 4 + 6, so 4 x 6 = 10.\" Find Leo's mistake and give the correct product.",
    answer: "24", accept: ["The x sign does not mean add the two numbers. 4 x 6 means 4 equal groups of 6: 6 + 6 + 6 + 6 = 24. Correct product: 24."],
    hints: [
      "Leo's 10 would be right for which number sentence?",
      "Draw Leo's two readings: 4 + 6 is one pile of 4 and one pile of 6. 4 x 6 is four piles of 6. Which picture has more?",
      "Count the four groups of 6 to find the real product.",
    ],
    wrongFeedback:
      "x is not a fancy plus sign. 4 x 6 builds four groups of six - count the picture. Plus joins two piles; times repeats one pile size over and over.",
  },
  {
    n: 9, type: "short",
    question: "A spider has 8 legs. How many legs do 5 spiders have in all?",
    answer: "40 legs", accept: ["40"],
    hints: [
      "Each spider is a group of 8 legs. How many groups?",
      "Write it: 5 x 8.",
      "Count by 8s five times.",
    ],
    wrongFeedback:
      "Each spider is one group of 8 legs, and there are 5 groups: 5 x 8. Count by 8s five times — 8, 16, 24, 32, 40.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "There are 7 packs of markers. Each pack has 8 markers. Write the multiplication and find the product.",
    answer: "7 x 8 = 56", accept: ["56", "7x8=56"],
    visual: { kind: "array", layout: "grid", rows: 7, cols: 8, caption: "7 packs of 8 markers: 56." },
    hints: [
      "Name the groups and the in-each number out loud before writing anything.",
      "Skip count by 8 seven times, tracking each count.",
      "8, 16, 24, 32, 40, 48, 56 - the seventh count is the product.",
    ],
    wrongFeedback:
      "Groups = 7 packs, in each = 8 markers, so the sentence is 7 x 8. Skip count by 8 seven times and track each count — the seventh count is the product.",
  },
];
