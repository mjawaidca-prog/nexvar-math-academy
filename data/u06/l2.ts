// Lesson U06 L2 - transcribed from curriculum/content/U06-L2-order-of-operations-powers.md
import type { PracticeItem } from "../u04";

export const U06L2_GOAL =
  "I can evaluate a power as repeated multiplication, and place powers in the order of operations: parentheses first, then powers, then x /, then + -.";

export const U06L2_VOCAB = [
  { term: "Power", def: "a number written with a base and exponent, like 3^2, naming repeated multiplication." },
  { term: "Base", def: "the number being multiplied, the 3 in 3^2." },
  { term: "Exponent", def: "the small raised number that counts how many times the base is used as a factor: the 2 in 3^2." },
  { term: "Squared / cubed", def: "the names for exponent 2 (3^2 is 'three squared') and exponent 3 (2^3 is 'two cubed')." },
];

export const U06L2_TEACHING = {
  workedExample:
    "Evaluate 4^2 + 5. Step 1: The power is a package: 4^2 means 4 x 4 = 16. Unpack it first among the operations. Step 2: The expression is now 16 + 5 = 21. In the expression tree, 4 and 4 join with x on the power branch (value 16); that branch joins 5 with + at the top. The exponent counts copies of the base as a factor - 4^2 is NOT 4 x 2.",
  selfExplanation: {
    prompt: "In 5^3, the exponent 3 tells us...",
    choices: [
      "Multiply 5 by 3",
      "Use 5 as a factor 3 times: 5 x 5 x 5",
      "Add 5 and 3",
    ],
    answer: "Use 5 as a factor 3 times: 5 x 5 x 5",
  },
  paired: "Evaluate 2^4 -> 16 (2 x 2 x 2 x 2 = 16)",
  faded:
    "\"10^2 - 40: the power is worth ___, so the value is ___\" -> 100; 60",
};

export const U06L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Evaluate: 6^2.",
    answer: "36",
    hints: [
      "The exponent counts copies of which number, used as a factor how many times?",
      "Expand on the tree branch: 6 x 6.",
      "6 x 6 = 36.",
    ],
    wrongFeedback:
      "The exponent counts copies of the base as a factor: 6^2 is 6 x 6 = 36 - not 6 x 2.",
    visual: {
      kind: "array", layout: "grid", rows: 6, cols: 6,
      caption: "6 squared drawn as a square: 6 rows of 6. The exponent 2 counts the side twice — across 6 and down 6 — so count all the cells.",
    },
  },
  {
    n: 2, type: "short",
    question: "Evaluate: 3^3 + 1.",
    answer: "28",
    hints: [
      "Which part is evaluated first - the power or the + 1?",
      "Unpack 3^3 as 3 x 3 x 3 on its branch.",
      "27 + 1 = 28.",
    ],
    wrongFeedback:
      "Unpack the power first: 3^3 = 3 x 3 x 3 = 27, then + 1 gives 28.",
  },
  {
    n: 3, type: "mc",
    question: "2^5 =",
    choices: ["10", "25", "32", "64"], answer: "32",
    hints: [
      "How many 2s are multiplied together?",
      "Expand step by step: 2 x 2 = 4, x 2 = 8, x 2 = 16, x 2 = 32.",
      "Five factors of 2 give 32. (10 is 2 x 5; 64 is 2^6 - one factor too many.)",
    ],
    wrongFeedback:
      "The exponent counts copies of the base as a FACTOR: 2^5 is 2 x 2 x 2 x 2 x 2 = 32. 2 x 5 would be 2 + 2 + 2 + 2 + 2 - repeated addition, a different operation.",
  },
  {
    n: 4, type: "short",
    question: "Evaluate: (4 - 1)^2.",
    answer: "9",
    hints: [
      "What outranks the power here?",
      "The tree builds (4 - 1) first: the base of this power is the group's value.",
      "(4 - 1) = 3; 3^2 = 9.",
    ],
    wrongFeedback:
      "Parentheses outrank powers. The group (4 - 1) becomes 3 FIRST, and then that 3 is squared: 9.",
  },
  {
    n: 5, type: "short",
    question: "A square garden has side length 9 m. Its area is found with the expression 9^2. What is the area?",
    answer: "81 m^2", accept: ["81", "81 m2"],
    hints: [
      "9^2 means 9 multiplied by what, how many times?",
      "Draw the square: 9 rows of 9 - the power counts the side twice.",
      "9 x 9 = 81 m^2.",
    ],
    wrongFeedback:
      "9^2 means the side used twice as a factor: 9 x 9 = 81 m^2 - not 9 x 2.",
    visual: {
      kind: "array", layout: "grid", rows: 9, cols: 9,
      caption: "The garden drawn as its square: 9 rows of 9 one-metre squares. The power 9^2 counts the side twice, so the area is the count of all the small squares.",
    },
  },
  {
    n: 6, type: "short",
    question: "Evaluate: 2 x 4^2.",
    answer: "32",
    hints: [
      "Powers before x: which branch is built first?",
      "4^2 unpacks to 16 on its branch; then the x joins 2 and 16.",
      "2 x 16 = 32.",
    ],
    wrongFeedback:
      "Powers before multiplication: 4^2 = 16 first, then 2 x 16 = 32.",
  },
  {
    n: 7, type: "mc",
    question: "Evaluate 5 + 3^2 x 2:",
    choices: ["128", "23", "34", "59"], answer: "23",
    hints: [
      "Rank the operations: power, x, +.",
      "3^2 = 9; then 9 x 2 = 18 on the middle branch.",
      "5 + 18 = 23. (128 comes from (5 + 3)^2 x 2 - parentheses that are not there.)",
    ],
    wrongFeedback:
      "Rank before you compute: power (9), then x (18), then + (23). Left-to-right reading is not the order.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Leo says: \"3^2 = 6, because 3 x 2 = 6.\" Find Leo's mistake and give the correct value of 3^2.",
    answer: "9", accept: ["3^2 = 3 x 3 = 9"],
    hints: [
      "Expand 3^2 the way U02 taught: write out the factors. How many 3s are there?",
      "Compare with 3 x 2: that is two 3s ADDED (3 + 3), not multiplied as factors.",
      "3^2 = 3 x 3 = 9.",
    ],
    wrongFeedback:
      "The exponent counts copies of the base as a FACTOR: 3^2 is 3 x 3 = 9. 3 x 2 would be 3 + 3 - repeated addition, a different operation.",
  },
  {
    n: 9, type: "short",
    question: "Evaluate: 100 - 5^2 x 3.",
    answer: "25",
    hints: [
      "Rank: power, x, -.",
      "5^2 = 25; then 25 x 3 = 75 on the branch that joins 100.",
      "100 - 75 = 25.",
    ],
    wrongFeedback:
      "Rank first: 5^2 = 25, then 25 x 3 = 75, then 100 - 75 = 25. Reading left to right changes the question.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - full order with power",
    question: "Evaluate: (3 + 2)^2 x 2 - 4.",
    answer: "46",
    hints: [
      "Rank all four stages present here: parentheses, power, x, -.",
      "Tree: (3 + 2) = 5 first; the power branch 5^2 = 25; then x 2; the - 4 sits at the top.",
      "25 x 2 = 50; 50 - 4 = 46.",
    ],
    wrongFeedback:
      "Four stages, in rank order: parentheses (3 + 2 = 5), the power (5² = 25), the multiplication (25 x 2 = 50), the subtraction (50 - 4 = 46).",
  },
];
