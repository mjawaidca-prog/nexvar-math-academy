// Lesson U06 L1 - transcribed from curriculum/content/U06-L1-order-of-operations-parentheses.md
import type { PracticeItem } from "../u04";

export const U06L1_GOAL =
  "I can evaluate an expression by following the agreed order: parentheses first, then multiplication and division, then addition and subtraction - and I can explain why the order changes the answer.";

export const U06L1_VOCAB = [
  { term: "Expression", def: "a mathematical phrase of numbers and operations, like 5 + 3 x 4, with no equals sign." },
  { term: "Evaluate", def: "work out the value of an expression." },
  { term: "Parentheses", def: "the brackets ( ) that mark the part of an expression to do FIRST." },
];

export const U06L1_TEACHING = {
  workedExample:
    "Evaluate (5 + 3) x 4. Step 1: Parentheses first: 5 + 3 = 8. Step 2: Then multiply: 8 x 4 = 32. In the expression tree, the lowest branch joins 5 and 3 with + (because the parentheses group them); that branch's value, 8, then joins 4 with x at the top. Contrast: WITHOUT parentheses, 5 + 3 x 4 means multiply first: 3 x 4 = 12, then 5 + 12 = 17. Same numbers, same operations - different order, different answer (32 vs 17). The parentheses are instructions, not decoration.",
  selfExplanation: {
    prompt: "Parentheses in an expression tell us...",
    choices: [
      "Do this part first",
      "This part can be skipped",
      "They mark the part you do last",
    ],
    answer: "Do this part first",
  },
  paired: "Evaluate 2 x (6 - 3) -> 6 (parentheses: 6 - 3 = 3; then 2 x 3 = 6)",
  faded:
    "\"(10 - 4) x 3: parentheses give ___, then x 3 gives ___\" -> 6; 18",
};

export const U06L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Evaluate: (8 + 2) x 4.",
    answer: "40",
    hints: [
      "Which part is wrapped in parentheses?",
      "Draw the tree: (8 + 2) is the low branch - its value feeds the x.",
      "8 + 2 = 10; 10 x 4 = 40.",
    ],
    wrongFeedback:
      "Parentheses first: 8 + 2 = 10, then 10 x 4 = 40. Multiplying before the parentheses answers a different expression.",
  },
  {
    n: 2, type: "short",
    question: "Evaluate: 12 - 4 x 2.",
    answer: "4",
    hints: [
      "No parentheses - which operation has stronger glue, - or x?",
      "The tree joins 4 and 2 with x first: cover the subtraction until that branch is done.",
      "4 x 2 = 8; 12 - 8 = 4.",
    ],
    wrongFeedback:
      "Multiplication binds tighter than subtraction: 4 x 2 = 8 first, then 12 - 8 = 4. Reading left to right changes the question.",
  },
  {
    n: 3, type: "mc",
    question: "Evaluate 6 x (5 - 2):",
    choices: ["24", "18", "28", "12"], answer: "18",
    hints: [
      "Parentheses first - what is inside them worth?",
      "5 - 2 = 3 on the low branch of the tree.",
      "6 x 3 = 18. (24 comes from doing 6 x 5 - 2 in the wrong grouping; 12 from 6 x 2.)",
    ],
    wrongFeedback:
      "The parentheses are the first instruction, always. (5 - 2) builds the difference first: 6 x 3 = 18 - skipping them changes the question itself.",
  },
  {
    n: 4, type: "short",
    question: "Evaluate: 30 / (2 + 3).",
    answer: "6",
    hints: [
      "The divisor is inside parentheses - what must happen before any dividing?",
      "The tree's low branch is 2 + 3 = 5.",
      "30 / 5 = 6.",
    ],
    wrongFeedback:
      "The divisor is grouped: 2 + 3 = 5 first, then 30 / 5 = 6. Dividing 30 by 2 first ignores the parentheses.",
  },
  {
    n: 5, type: "short",
    question: "Sam buys 3 bags. Each bag holds 5 apples and 2 oranges. How many pieces of fruit does Sam buy in all? Write the expression you use.",
    answer: "21 pieces of fruit", accept: ["3 x (5 + 2) = 21"],
    hints: [
      "What must be counted first - the fruit in ONE bag, or all the bags?",
      "One bag: 5 + 2, grouped in parentheses; then x 3 bags on the tree.",
      "5 + 2 = 7; 3 x 7 = 21.",
    ],
    wrongFeedback:
      "Count one bag first: 5 + 2 = 7 pieces, grouped in parentheses - then 3 bags: 3 x (5 + 2) = 21 pieces of fruit in all.",
    visual: {
      kind: "array", layout: "groups",
      clusters: [
        { dots: [{ tone: "a", count: 5 }, { tone: "b", count: 2 }] },
        { dots: [{ tone: "a", count: 5 }, { tone: "b", count: 2 }] },
        { dots: [{ tone: "a", count: 5 }, { tone: "b", count: 2 }] },
      ],
      joiner: "+",
      caption: "Three bags, drawn as three groups. Each group is one bag: 5 apples and 2 oranges. Count ONE bag first — that count is what the parentheses hold — then combine the 3 bags.",
    },
  },
  {
    n: 6, type: "short",
    question: "Evaluate: 18 / 3 + 4 x 2.",
    answer: "14",
    hints: [
      "Which operations outrank the + here?",
      "Two strong branches first: 18 / 3 and 4 x 2; the + joins their values last.",
      "6 + 8 = 14.",
    ],
    wrongFeedback:
      "Do the strong operations first: 18 / 3 = 6 and 4 x 2 = 8; the + joins them last: 6 + 8 = 14.",
  },
  {
    n: 7, type: "mc",
    question: "In the expression (9 - 3) x 2 + 5, what is the FIRST step?",
    choices: ["2 + 5", "9 - 3", "3 x 2", "9 x 2"], answer: "9 - 3",
    hints: [
      "What outranks everything else in the order?",
      "Find the parentheses and do what is inside them.",
      "First step: 9 - 3 = 6.",
    ],
    wrongFeedback:
      "Parentheses outrank everything: the first step inside (9 - 3) x 2 + 5 is 9 - 3. Nothing outside the brackets is touched first.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Eva evaluates 4 + 6 x 2 and gets 20, by adding 4 + 6 first and then multiplying by 2. Find Eva's mistake and give the correct value.",
    answer: "16", accept: ["Multiplication comes before addition: 6 x 2 = 12, then 4 + 12 = 16"],
    hints: [
      "In the expression tree for 4 + 6 x 2, which pair is joined on the lower branch - 4 + 6, or 6 x 2?",
      "x outranks +: build the 6 x 2 branch first.",
      "6 x 2 = 12; 4 + 12 = 16.",
    ],
    wrongFeedback:
      "Expressions are not read like sentences. Multiplication and division bind tighter than addition and subtraction - 4 + 6 x 2 is 4 + 12, not 10 x 2.",
  },
  {
    n: 9, type: "short",
    question: "A class earns 40 points on Monday and 20 points on Tuesday. The total is split equally among 5 teams. Write the expression with parentheses and evaluate it.",
    answer: "12 points per team", accept: ["(40 + 20) / 5 = 12"],
    hints: [
      "What must be totalled before anything can be split?",
      "The sum goes in parentheses on the tree's low branch; the / 5 sits on top.",
      "40 + 20 = 60; 60 / 5 = 12.",
    ],
    wrongFeedback:
      "Total first, split second: (40 + 20) / 5 - the sum sits in parentheses on the low branch, then 60 / 5 = 12 points per team.",
    visual: {
      kind: "array", layout: "grid", rows: 5, cols: 12,
      rowLabels: ["Team 1", "Team 2", "Team 3", "Team 4", "Team 5"],
      caption: "The total, 40 + 20 = 60 points, split into 5 equal rows — one row for each team. The split is fair, so count the points in one row: that is each team's share.",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - full order",
    question: "Evaluate: 5 x (13 - 8) + 6.",
    answer: "31",
    hints: [
      "Rank the three operations here: parentheses, x, +. Which goes first, second, last?",
      "Tree: (13 - 8) is the low branch = 5; then 5 x 5; the + 6 joins at the very top.",
      "13 - 8 = 5; 5 x 5 = 25; 25 + 6 = 31.",
    ],
    wrongFeedback:
      "Rank before you compute: parentheses first (13 - 8 = 5), then the multiplication (5 x 5 = 25), then the addition (25 + 6 = 31). Working left to right through mixed levels is the one move this unit bans.",
  },
];
