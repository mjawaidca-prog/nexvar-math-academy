// Lesson U06 L3 - transcribed from curriculum/content/U06-L3-like-terms.md
import type { PracticeItem } from "../u04";

export const U06L3_GOAL =
  "I can simplify an expression by combining like terms - adding or subtracting the coefficients of terms with the same variable - while constants stay separate.";

export const U06L3_VOCAB = [
  { term: "Variable", def: "a letter that stands for a number, like x or n." },
  { term: "Term", def: "one piece of an expression, separated by + or -: in 5x + 3, the terms are 5x and 3." },
  { term: "Coefficient", def: "the number multiplied by a variable in a term: in 5x, the coefficient is 5." },
  { term: "Like terms", def: "terms with exactly the same variable (or no variable at all): 3x and 2x are like terms; 3x and 3 are NOT." },
];

export const U06L3_TEACHING = {
  workedExample:
    "Simplify 3x + 2x. Step 1: Read it with arrows: 3 arrows of length x, then 2 more arrows of length x, end to end. Step 2: Count the arrows: 5 arrows of length x in total. Step 3: 3x + 2x = 5x. The coefficients add (3 + 2); the variable does not change. Combining like terms is counting - x stays x, and we never write x^2 here, because nothing was multiplied.",
  selfExplanation: {
    prompt: "3x + 2x = 5x because...",
    choices: [
      "We add the coefficients and keep the same variable",
      "We add the coefficients and drop the variable",
      "We multiply the coefficients and keep the variable",
    ],
    answer: "We add the coefficients and keep the same variable",
  },
  paired: "Simplify 9b - 4b -> 5b (9 arrows of b, remove 4: 5 left)",
  faded:
    "\"6n + ___n = 11n\" -> 5",
};

export const U06L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Simplify: 5x + 8x.",
    answer: "13x",
    hints: [
      "Same variable on both terms? Then what gets added?",
      "Arrows: 5 x-arrows + 8 x-arrows, counted end to end.",
      "5 + 8 = 13, variable unchanged: 13x.",
    ],
    wrongFeedback:
      "Same variable, so the coefficients add and x stays x: 5 + 8 = 13 - 13x.",
  },
  {
    n: 2, type: "short",
    question: "Simplify: 12y - 5y.",
    answer: "7y",
    hints: [
      "Like terms combine by their coefficients - add or subtract here?",
      "12 y-arrows with 5 removed.",
      "12 - 5 = 7: 7y.",
    ],
    wrongFeedback:
      "Like terms combine by coefficient: 12 - 5 = 7, variable unchanged - 7y.",
  },
  {
    n: 3, type: "mc",
    question: "Simplify 3a + 4 + 2a:",
    choices: ["9a", "5a + 4", "9", "5a"], answer: "5a + 4",
    hints: [
      "Sort the terms into piles first: which terms have the variable a?",
      "a-pile: 3a + 2a = 5a; constant pile: 4 stays.",
      "5a + 4. (9a merges the constant into the a's - the classic error; 5a loses the constant.)",
    ],
    wrongFeedback:
      "The 4 has no a. Constants and a-terms are different piles - 3a + 4 + 2a = 5a + 4, with the 4 still there.",
  },
  {
    n: 4, type: "short",
    question: "Simplify: 7n + 2n + 6.",
    answer: "9n + 6", accept: ["9n+6"],
    hints: [
      "How many piles are there, and which terms go in each?",
      "n-pile: 7n + 2n; constant: 6.",
      "9n + 6.",
    ],
    wrongFeedback:
      "Two piles: the n-terms combine (7n + 2n = 9n) and the constant 6 stays on its own pile - 9n + 6.",
  },
  {
    n: 5, type: "short",
    question: "A farmer packs eggs into trays that hold x eggs each. He fills 3 trays on Monday and 5 identical trays on Tuesday. Write a simplified expression for the total number of eggs packed.",
    answer: "8x eggs", accept: ["8x"],
    hints: [
      "Each day's eggs are 'trays x x' - write both days as terms first.",
      "Monday 3x arrows, Tuesday 5x arrows - same variable, one pile.",
      "3x + 5x = 8x.",
    ],
    wrongFeedback:
      "Both days are x-terms, one pile: 3x + 5x = 8x eggs.",
  },
  {
    n: 6, type: "short",
    question: "Simplify: 15t - 9t + 2.",
    answer: "6t + 2", accept: ["6t+2"],
    hints: [
      "Which terms combine, and which term is left standing alone?",
      "t-pile: 15t - 9t; the constant 2 has no t and waits.",
      "6t + 2.",
    ],
    wrongFeedback:
      "The t-terms combine (15t - 9t = 6t); the constant 2 has no t and stays - 6t + 2.",
  },
  {
    n: 7, type: "mc",
    question: "Which pair are like terms?",
    choices: ["4x and 4y", "6 and 6x", "3a and 8a", "2x and 2"], answer: "3a and 8a",
    hints: [
      "Like terms need EXACTLY the same variable - or both no variable. Test each pair.",
      "One pair has two different variables; two pairs mix a constant with a variable term.",
      "Only 3a and 8a match: same variable a, different coefficients.",
    ],
    wrongFeedback:
      "x and y stand for possibly different numbers. Unlike variables are different piles and cannot merge - like terms need exactly the same variable.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sam simplifies 6x + 4 and writes 10x. Find Sam's mistake and give the correct simplified form.",
    answer: "6x + 4", accept: ["6x + 4 is already simplified", "6x+4"],
    hints: [
      "Sort Sam's terms into piles. How many piles are there really?",
      "Arrows vs blocks: 6 x-arrows and 4 unit blocks are different kinds of length - can they merge into one count of x?",
      "They cannot. Correct form: 6x + 4.",
    ],
    wrongFeedback:
      "The 4 has no x. Constants and x-terms are different piles - 6x + 4 is already as simple as it gets.",
  },
  {
    n: 9, type: "short",
    question: "A ribbon is cut into three pieces: one x cm long, a second x cm long, and a third 3x cm long. Write a simplified expression for the total length of ribbon.",
    answer: "5x cm", accept: ["5x"],
    hints: [
      "Write each piece as a term - note a lone x has coefficient 1.",
      "Three piles? No - all three terms share the variable x: one pile of arrows.",
      "1 + 1 + 3 = 5 arrows: 5x cm.",
    ],
    wrongFeedback:
      "All three pieces share the variable x - remember a lone x is 1x: 1x + 1x + 3x = 5x cm.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - full simplify",
    question: "Simplify completely: 9k - 4k + 7 - 2.",
    answer: "5k + 5", accept: ["5k+5"],
    hints: [
      "Two piles here - name them before touching anything.",
      "k-pile: 9k - 4k. Constant pile: 7 - 2. Simplify each on its own.",
      "5k + 5.",
    ],
    wrongFeedback:
      "Simplify pile by pile: the k-pile gives 9k - 4k = 5k; the constant pile gives 7 - 2 = 5. Different piles never merge: 5k + 5.",
  },
];
