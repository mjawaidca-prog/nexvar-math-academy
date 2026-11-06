// Lesson G4U07 L2 - transcribed from curriculum/content/G4U07-equality-equations.md
import type { PracticeItem } from "../u04";

export const G4U07L2_GOAL =
  "I can build many different expressions that all have the same value, and I can check whether two expressions really are worth the same number.";

export const G4U07L2_VOCAB = [
  { term: "Value", def: "the number an expression works out to (review from L1)." },
  { term: "Equal value", def: "two expressions have equal value when they work out to the same number, even if they look completely different." },
];

export const G4U07L2_TEACHING = {
  workedExample:
    "The target number is 12. Build expressions worth 12. Road 1 (addition): 6 + 6 = 12. Road 2 (multiplication): 3 x 4 = 12. Road 3 (subtraction): 20 - 8 = 12. Road 4 (division): 24 / 2 = 12. Road 5 (two operations - use L1's rule): 2 x 3 + 6. Multiplication first: 2 x 3 = 6, then 6 + 6 = 12. Say it plainly: there are infinitely many expressions for the same number. Changing the operations and the numbers does not change the value - and the value is the only thing that decides whether two expressions match.",
  selfExplanation: {
    prompt: "Why do 3 x 4 and 20 - 8 count as expressions for the same number?",
    choices: [
      "They work out to the same value, 12",
      "They are built the same way - two numbers and one operation each",
      "Because 12 can only be made one way with each operation",
    ],
    answer: "They work out to the same value, 12",
  },
  paired: "Build an expression worth 15 that uses division -> sample: 30 / 2 (accept any expression whose value is 15 and that uses division)",
  faded:
    "\"An expression worth 20 that uses x: 5 x ___\" -> 4",
};

// Teacher note (G4U07-F3): the open-build items in this lesson (n1, n2, n4, n6, n9, n10)
// accept the enumerated likely builds below. Any other correct build still fails
// exact-match grading - these items need expression evaluation, not string matching.
export const G4U07L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Build an expression that uses multiplication and has value 24.",
    answer: "4 x 6", accept: ["4 x 6", "3 x 8", "2 x 12", "6 x 4", "8 x 3", "12 x 2", "24 x 1", "1 x 24"],
    hints: [
      "You need two numbers whose product is 24 - which factor pairs do you know?",
      "Think of the 4 times table: 4 x 6 lands exactly on 24.",
      "Write the pair as an expression and check it multiplies to 24.",
    ],
    wrongFeedback: "Check your product: multiply your two numbers. If the answer is not 24, pick a factor pair of 24 instead.",
  },
  {
    n: 2, type: "short",
    question: "Build an expression that uses subtraction and has value 7.",
    answer: "15 - 8", accept: ["10 - 3", "20 - 13", "15 - 8", "8 - 1", "9 - 2", "12 - 5", "14 - 7", "11 - 4"],
    hints: [
      "Start from the target: you need a bigger number minus a smaller one, landing on 7.",
      "Pick a start number, say 15 - you must take away enough to leave 7.",
      "15 take away 8 leaves 7 - write it as an expression and check.",
    ],
    wrongFeedback: "Subtract your numbers and check the landing spot. The difference must be exactly 7.",
  },
  {
    n: 3, type: "mc",
    question: "Which expression has the same value as 5 x 4?",
    choices: ["26 - 6", "18 + 4", "40 / 4", "9 + 9"], answer: "26 - 6",
    hints: [
      "First, what is the target value - work out 5 x 4.",
      "The target is 20. Now calculate each option's value; only one lands on 20. Option C lands on 10, so it is out.",
      "Check the subtraction option carefully: 26 - 6 - does it land on 20?",
    ],
    wrongFeedback: "Do not match by looks. Calculate every option's value and compare with 20.",
  },
  {
    n: 4, type: "short",
    question: "Build an expression that uses BOTH x and + and has value 18.",
    answer: "4 x 4 + 2", accept: ["3 x 5 + 3", "4 x 4 + 2", "2 x 8 + 2", "3 x 4 + 6", "2 x 6 + 6", "5 x 3 + 3", "2 x 7 + 4", "6 x 2 + 6"],
    hints: [
      "Use L1's rule: the x part will be done first, so choose a product a little below 18, then add the rest.",
      "Try 4 x 4 = 16. You are 2 short of 18.",
      "Add the missing 2 to your product and write the full expression.",
    ],
    wrongFeedback: "Calculate your expression with the order of operations (x first). If it does not land on 18, adjust the + part.",
  },
  {
    n: 5, type: "short",
    question: "True or false: 30 / 5 and 2 x 3 have the same value.",
    answer: "True", accept: ["True - 30 / 5 = 6 and 2 x 3 = 6"],
    hints: [
      "What must you calculate before you can answer?",
      "Both values separately: the division first, then the multiplication.",
      "Both values land on the same number, 6 - so the statement is...",
    ],
    wrongFeedback: "Stop and compare the values, not the looks: 30 / 5 = 6 and 2 x 3 = 6.",
  },
  {
    n: 6, type: "short",
    question: "In a board game you need exactly 36 points to finish. Tom scores 36 with 4 x 9. Write a DIFFERENT expression that also makes exactly 36.",
    answer: "6 x 6", accept: ["40 - 4", "30 + 6", "72 / 2", "6 x 6", "3 x 12", "12 x 3", "2 x 18", "18 x 2"],
    hints: [
      "Tom used a factor pair of 36 - is there another factor pair?",
      "36 is also 6 x 6, or you can build it with + or - from a nearby round number.",
      "Write your expression and multiply/subtract it out to prove it lands on 36.",
    ],
    wrongFeedback: "Check your expression's value - and check it is not just Tom's 4 x 9 rewritten as 9 x 4.",
  },
  {
    n: 7, type: "mc",
    question: "Which expression does NOT have value 16?",
    choices: ["8 + 8", "2 x 8", "20 - 6", "32 / 2"], answer: "20 - 6",
    hints: [
      "Calculate all four values - three will agree, one will not.",
      "A, B and D each land on 16. The odd one out is a subtraction.",
      "Work out 20 - 6 and compare it with 16.",
    ],
    wrongFeedback: "Stop and compare every value: 8 + 8, 2 x 8, and 32 / 2 all land on 16. Only one option misses - work out 20 - 6.",
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Priya says 3 x 6 and 20 - 4 are expressions for the same number \"because they are built the same way - two numbers and one operation each.\" What is the correct verdict?",
    choices: [
      "Not equal - 3 x 6 = 18 and 20 - 4 = 16",
      "Equal - both are built the same way",
      "Equal - both values are even numbers",
    ],
    answer: "Not equal - 3 x 6 = 18 and 20 - 4 = 16",
    hints: [
      "What is the only fair test for \"same number\"?",
      "Calculate each expression on its own: the multiplication and the subtraction.",
      "One lands on 18 and the other on 16 - so your verdict is...",
    ],
    wrongFeedback: "How an expression is built proves nothing about its value. If the two values differ, the expressions differ - say so and show both values.",
  },
  {
    n: 9, type: "short",
    question: "A class party needs exactly 28 cups. Write TWO different expressions that each give 28.",
    answer: "4 x 7 and 35 - 7", accept: ["4 x 7 and 35 - 7", "20 + 8 and 56 / 2", "35 - 7 and 4 x 7", "56 / 2 and 20 + 8", "4 x 7 and 20 + 8", "35 - 7 and 56 / 2", "2 x 14 and 30 - 2"],
    hints: [
      "Pick one operation for your first road - which numbers land on 28 with it?",
      "28 is in the 4 and 7 times tables, or you can come down from 35 by subtracting.",
      "Write one road, calculate it, then build a second road with a different operation.",
    ],
    wrongFeedback: "Each road must be checked: calculate both expressions. Two copies of the same idea (4 x 7 and 7 x 4) count as one road.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Build an expression with value 40 that uses x, +, AND -.",
    answer: "6 x 5 + 14 - 4 = 40", accept: ["6 x 5 + 14 - 4", "8 x 4 + 10 - 2", "5 x 6 + 12 - 2", "4 x 8 + 9 - 1", "7 x 5 + 8 - 3", "9 x 4 + 6 - 2", "10 x 3 + 15 - 5", "3 x 9 + 15 - 2"],
    hints: [
      "Plan backwards from 40: start with a x part, then adjust with + and - (which are done last, left to right).",
      "Try 6 x 5 = 30 as your base. You need + and - steps that take 30 up to 40 and use both signs.",
      "One route: add 14, then subtract 4 - write the whole expression and run it in rule order to check where it lands.",
    ],
    wrongFeedback: "Prove it: run your expression through the order of operations (x first, then +/- left to right). If it does not land exactly on 40, change the + or - amounts, not the x.",
  },
];
