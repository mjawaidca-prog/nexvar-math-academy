// Lesson G4U10 L3 - transcribed from curriculum/content/G4U10-sequences.md
import type { PracticeItem } from "../u04";

export const G4U10L3_GOAL =
  "I can continue and explain three famous sequences - Fibonacci (each term is the sum of the two before it), triangular numbers, and square numbers - by describing in words how each term is built from the ones before.";

export const G4U10L3_VOCAB = [
  { term: "Fibonacci sequence", def: "the sequence 1, 1, 2, 3, 5, 8, 13, ... where each term is the sum of the two terms right before it. It shows up in nature, for example in petal counts and pinecone spirals." },
  { term: "Triangular numbers", def: "the numbers 1, 3, 6, 10, 15, ...: the total dots in triangle-shaped dot patterns that grow by one row at a time." },
  { term: "Square numbers", def: "the numbers 1, 4, 9, 16, 25, ...: the total dots in square arrays." },
  { term: "Pattern rule (in words)", def: "a sentence that says how to build the next term, such as \"add the two terms before it.\" In this grade, rules are always sentences, never formulas." },
];

export const G4U10L3_TEACHING = {
  workedExample:
    "Build the Fibonacci sequence: 1, 1, 2, 3, 5, 8, ... Step 1: It starts with two terms: 1, 1. Step 2: Every term after that is the SUM of the two terms right before it: 1 + 1 = 2; 1 + 2 = 3; 2 + 3 = 5; 3 + 5 = 8. Step 3: Next term: 5 + 8 = 13. Say it plainly: Fibonacci is neither arithmetic (gaps: 0, 1, 1, 2, 3 - not constant) nor geometric (multipliers not constant). It has its own rule, in words: \"add the two terms before it.\" Nature uses it - petal counts and pinecone spirals often follow these numbers.",
  selfExplanation: {
    prompt: "To find the next Fibonacci term, you...",
    choices: [
      "Add the constant change",
      "Add the two terms right before it",
    ],
    answer: "Add the two terms right before it",
  },
  paired: "Continue: 2, 3, 5, 8, ___ -> 13 (5 + 8)",
  faded:
    "\"Fibonacci: 1, 1, 2, 3, 5, 8, 13, ___. The missing term is 8 + ___ = ___\" -> 13; 21",
};

export const G4U10L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "What is the next term in the Fibonacci sequence 1, 1, 2, 3, 5, 8, ___?",
    answer: "13",
    hints: [
      "What is the Fibonacci rule, in words?",
      "Look at the last two terms written: 5 and 8.",
      "The next term is the sum of those two: 5 + 8 - finish it.",
    ],
  },
  {
    n: 2, type: "short",
    question: "What is the next square number after 1, 4, 9, 16, ___?",
    answer: "25",
    hints: [
      "Picture the next square array: how many dots on each side?",
      "The arrays go 1x1, 2x2, 3x3, 4x4 - next is 5 by 5. Count it, or use the growth: the increases are +3, +5, +7, so next is +9.",
      "Either count the 5-by-5 array or add the next increase to 16 - both roads reach the same term.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "The triangular numbers go 1, 3, 6, 10, ___. What comes next?",
    choices: ["12", "15", "20", "11"], answer: "15",
    hints: [
      "How much did the pattern grow each time so far?",
      "Increases: +2, +3, +4 - the increase grows by 1 each step.",
      "The next increase is +5: add it to 10 - choose the matching option.",
    ],
  },
  {
    n: 4, type: "short",
    question: "A dot triangle is built in rows. Row 1 has 1 dot, row 2 has 2 dots, row 3 has 3 dots, row 4 has 4 dots. How many dots are in the whole triangle? Then a 5th row of 5 dots is added - how many dots now?",
    answer: "10 dots; then 15 dots", accept: ["10; 15"],
    hints: [
      "The total is the sum of the rows. Add them in order.",
      "1 + 2 + 3 + 4 for the first total - notice it is the 4th triangular number.",
      "For the new total, add the new row's dots to your first total.",
    ],
  },
  {
    n: 5, type: "short",
    question: "Find the missing Fibonacci term: 2, 3, 5, ___, 13.",
    answer: "8",
    hints: [
      "In Fibonacci, where does each term come from?",
      "The missing term is the sum of the two before it: 3 + 5. Check forward: it must also work with 13.",
      "Compute 3 + 5, then verify: your answer + 5 should equal 13.",
    ],
  },
  {
    n: 6, type: "short",
    question: "A square array has 6 dots on each side. How many dots are in the whole array - and so, is 36 a square number?",
    answer: "36 dots; yes, 36 is a square number", accept: ["36; yes", "36 dots, yes"],
    hints: [
      "Count the array: rows of how many, and how many rows?",
      "6 rows of 6 dots - an array count.",
      "Multiply 6 x 6; a total built as a square array is by definition a square number.",
    ],
  },
  {
    n: 7, type: "short",
    question: "A flower's petals follow the Fibonacci numbers. One flower has 3 petals, the next has 5, then 8, then 13. How many petals does the next flower in this pattern have?",
    answer: "21 petals", accept: ["21"],
    hints: [
      "Which two numbers build the next Fibonacci term?",
      "The last two terms are 8 and 13.",
      "Add the two terms before the missing one: 8 + 13 - finish it.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Kim writes the square numbers: 1, 4, 9, 16, 24. Find Kim's mistake and write the correct next square number.",
    answer: "25",
    accept: ["The increases between square numbers are +3, +5, +7 - the odd numbers, growing by 2 each time. The next increase must be +9, so the next square number is 16 + 9 = 25 (also countable as the 5-by-5 array). Kim added 8, breaking the growth pattern."],
    hints: [
      "List Kim's increases: 4 - 1, 9 - 4, 16 - 9, 24 - 16. Do they follow the odd-number growth?",
      "The true increases go 3, 5, 7, then the next odd number.",
      "The correct next term = 16 + the next increase - or count the 5-by-5 array to check.",
    ],
  },
  {
    n: 9, type: "mc",
    question: "Which sequence follows the Fibonacci rule (each term is the sum of the two terms before it)?",
    choices: ["2, 4, 8, 16", "4, 6, 10, 16", "3, 6, 9, 12", "5, 10, 20, 40"], answer: "4, 6, 10, 16",
    hints: [
      "Test the rule on the third term of each choice: is it the sum of the two before?",
      "A and D multiply (geometric); C adds 3 (arithmetic).",
      "One choice passes 4 + 6 = 10 and 6 + 10 = 16 - find it.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Dot squares: Figure 1 has 1 dot (1 by 1). Figure 2 has 4 dots (2 by 2). Figure 3 has 9 dots (3 by 3). Figure 4 is a 4-by-4 array. How many dots are in Figure 4, and how many MORE dots is that than Figure 3?",
    answer: "16 dots; 7 more than Figure 3", accept: ["16; 7 more", "16 dots, 7 more"],
    hints: [
      "Count the 4-by-4 array by rows.",
      "Then compare: Figure 4's total minus Figure 3's total.",
      "Compute the array count, then subtract 9 - your difference should be the next odd increase after +3 and +5.",
    ],
  },
];
