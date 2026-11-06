// Lesson G4U10 L3 - transcribed from curriculum/content/G4U10-sequences.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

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
  visuals: {
    workedExample: {
      kind: "numberLine",
      min: -1, max: 15,
      points: [
        { value: 1, label: "1, 1 — the two starting terms" },
        { value: 2, label: "2" },
        { value: 3, label: "3" },
        { value: 5, label: "5" },
        { value: 8, label: "8" },
        { value: 13, label: "13", tone: "result" },
      ],
      jumps: [
        { from: 1, to: 2, label: "+1" },
        { from: 2, to: 3, label: "+1" },
        { from: 3, to: 5, label: "+2" },
        { from: 5, to: 8, label: "+3" },
        { from: 8, to: 13, label: "+5" },
      ],
      caption: "Fibonacci starts with two 1s. Each new term is the SUM of the two terms right before it — 1 + 1 = 2, 1 + 2 = 3, 2 + 3 = 5, 3 + 5 = 8, 5 + 8 = 13 — and each jump is itself an earlier term.",
    } satisfies VisualSpec,
    paired: {
      kind: "numberLine",
      min: 0, max: 15,
      points: [
        { value: 2, label: "2" },
        { value: 3, label: "3" },
        { value: 5, label: "5" },
        { value: 8, label: "8" },
        { value: 13, label: "13", tone: "result" },
      ],
      jumps: [
        { from: 2, to: 3, label: "+1" },
        { from: 3, to: 5, label: "+2" },
        { from: 5, to: 8, label: "+3" },
        { from: 8, to: 13, label: "+5" },
      ],
      caption: "Add the two terms right before: 5 + 8 = 13.",
    } satisfies VisualSpec,
  },
};

export const G4U10L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "What is the next term in the Fibonacci sequence 2, 2, 4, 6, 10, 16, ___?",
    answer: "26",
    hints: [
      "What is the Fibonacci rule, in words?",
      "Look at the last two terms written: 10 and 16.",
      "The next term is the sum of those two: 10 + 16 - finish it.",
    ],
    wrongFeedback:
      "The Fibonacci rule uses no constant change - each term is the sum of the two terms right before it: 10 + 16 = 26.",
  },
  {
    n: 2, type: "short",
    question: "What is the next square number after 1, 4, 9, 16, ___?",
    answer: "25",
    visual: {
      kind: "array",
      layout: "grid", rows: 5, cols: 5,
      caption: "The square numbers are square arrays: 1 by 1, 2 by 2, 3 by 3, 4 by 4 — the next array is 5 by 5. Count its dots, or add the next odd increase, +9, to 16.",
    },
    hints: [
      "Picture the next square array: how many dots on each side?",
      "The arrays go 1x1, 2x2, 3x3, 4x4 - next is 5 by 5. Count it, or use the growth: the increases are +3, +5, +7, so next is +9.",
      "Either count the 5-by-5 array or add the next increase to 16 - both roads reach the same term.",
    ],
    wrongFeedback:
      "Square numbers grow by the odd increases: +3, +5, +7, then +9 - so 16 + 9 = 25, also the count of the 5-by-5 array.",
  },
  {
    n: 3, type: "mc",
    question: "The triangular numbers go 1, 3, 6, 10, ___. What comes next?",
    choices: ["12", "15", "20", "11"], answer: "15",
    visual: {
      kind: "array",
      layout: "grid", rowCounts: [1, 2, 3, 4, 5],
      caption: "The triangular numbers are triangle-shaped dot patterns, growing one row at a time. This triangle has a 5th row — count all its dots, or add the new row to the 10 dots of the 4-row triangle.",
    },
    hints: [
      "How much did the pattern grow each time so far?",
      "Increases: +2, +3, +4 - the increase grows by 1 each step.",
      "The next increase is +5: add it to 10 - choose the matching option.",
    ],
    wrongFeedback:
      "Triangular increases grow by 1 each step: +2, +3, +4, so the next increase is +5: 10 + 5 = 15.",
  },
  {
    n: 4, type: "short",
    question: "A dot triangle is built in rows. Row 1 has 1 dot, row 2 has 2 dots, row 3 has 3 dots, row 4 has 4 dots. How many dots are in the whole triangle? Then a 5th row of 5 dots is added - how many dots now?",
    answer: "10 dots; then 15 dots", accept: ["10; 15"],
    visual: {
      kind: "array",
      layout: "grid", rowCounts: [1, 2, 3, 4, 5], splitRow: 4,
      caption: "Rows of 1, 2, 3, 4 dots: the whole triangle holds the 4th triangular number. The blue row past the gold divider is the added 5th row of 5 dots — the new total is the old total plus that row.",
    },
    hints: [
      "The total is the sum of the rows. Add them in order.",
      "1 + 2 + 3 + 4 for the first total - notice it is the 4th triangular number.",
      "For the new total, add the new row's dots to your first total.",
    ],
    wrongFeedback:
      "Add the rows: 1 + 2 + 3 + 4 = 10 dots. Adding a 5th row adds its 5 dots: 10 + 5 = 15 dots.",
  },
  {
    n: 5, type: "short",
    question: "Find the missing Fibonacci term: 2, 3, 5, ___, 13.",
    answer: "8",
    visual: {
      kind: "numberLine",
      min: 0, max: 15,
      points: [
        { value: 2, label: "2" },
        { value: 3, label: "3" },
        { value: 5, label: "5" },
        { value: 8, label: "?", tone: "attention" },
        { value: 13, label: "13" },
      ],
      jumps: [{ from: 2, to: 3 }, { from: 3, to: 5 }],
      caption: "In Fibonacci, each term is built from the two right before it. The missing landing is the sum of 3 and 5 — and it must also build 13 together with 5.",
    },
    hints: [
      "In Fibonacci, where does each term come from?",
      "The missing term is the sum of the two before it: 3 + 5. Check forward: it must also work with 13.",
      "Compute 3 + 5, then verify: your answer + 5 should equal 13.",
    ],
    wrongFeedback:
      "Each Fibonacci term is the sum of the two terms before it: 3 + 5 = 8 - and the forward check agrees: 8 + 5 = 13.",
  },
  {
    n: 6, type: "short",
    question: "A square array has 6 dots on each side. How many dots are in the whole array - and so, is 36 a square number?",
    answer: "36 dots; yes, 36 is a square number", accept: ["36; yes", "36 dots, yes"],
    visual: {
      kind: "array",
      layout: "grid", rows: 6, cols: 6,
      caption: "A square array with 6 dots on each side: 6 rows of 6 dots. A total built as a square array is a square number.",
    },
    hints: [
      "Count the array: rows of how many, and how many rows?",
      "6 rows of 6 dots - an array count.",
      "Multiply 6 x 6; a total built as a square array is by definition a square number.",
    ],
    wrongFeedback:
      "Count the array: 6 rows of 6 dots is 6 x 6 = 36 dots. A total built as a square array IS a square number - so yes, 36 is one.",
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
    wrongFeedback:
      "Petals follow the Fibonacci rule - each count is the sum of the two before it: 8 + 13 = 21 petals.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Kim writes the square numbers starting at 4: 4, 9, 16, 25, 34. Find Kim's mistake and write the correct next square number after 25.",
    answer: "36",
    accept: ["The increases between square numbers are +5, +7, +9 - the odd numbers, growing by 2 each time. The next increase must be +11, so the correct term is 25 + 11 = 36 (also countable as the 6-by-6 array). Kim added 9 again, repeating the last increase.", "36 - Kim added 9, not 11"],
    visual: {
      kind: "numberLine",
      min: 0, max: 40,
      points: [
        { value: 4, label: "4" },
        { value: 9, label: "9" },
        { value: 16, label: "16" },
        { value: 25, label: "25" },
        { value: 36, label: "?", tone: "attention" },
        { value: 34, label: "34 — Kim's next square number", tone: "b", labelSide: "below" },
      ],
      jumps: [{ from: 4, to: 25, hops: 3 }],
      caption: "The increases between square numbers are the odd numbers: +5, +7, +9, so the next increase must be the next odd number, +11. Kim's jump from 25 is +9 — the increase he just used again. The true next landing is marked ?.",
    },
    hints: [
      "List Kim's increases: 9 - 4, 16 - 9, 25 - 16, 34 - 25. Do they follow the odd-number growth?",
      "The true increases go 5, 7, 9, then the next odd number.",
      "The correct next term = 25 + the next increase - or count the 6-by-6 array to check.",
    ],
    wrongFeedback:
      "The increases between square numbers are the odd numbers in order: +5, +7, +9, so next must be +11. Kim repeated +9, so his term came out short - the correct next square number is 36.",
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
    wrongFeedback:
      "Test the rule at the third term of each choice: only 4, 6, 10, 16 passes (4 + 6 = 10 and 6 + 10 = 16). The others multiply by a constant or add a constant - different rules.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Dot squares: Figure 1 has 1 dot (1 by 1). Figure 2 has 4 dots (2 by 2). Figure 3 has 9 dots (3 by 3). Figure 4 is a 4-by-4 array. How many dots are in Figure 4, and how many MORE dots is that than Figure 3?",
    answer: "16 dots; 7 more than Figure 3", accept: ["16; 7 more", "16 dots, 7 more"],
    visual: {
      kind: "array",
      layout: "grid", rows: 4, cols: 4,
      caption: "Figure 4 is a 4-by-4 array: count its dots in 4 rows of 4. Then compare with Figure 3's 9 dots — the difference is the next odd increase after +3 and +5.",
    },
    hints: [
      "Count the 4-by-4 array by rows.",
      "Then compare: Figure 4's total minus Figure 3's total.",
      "Compute the array count, then subtract 9 - your difference should be the next odd increase after +3 and +5.",
    ],
    wrongFeedback:
      "Figure 4 is the 4-by-4 array: 16 dots. The 'how many more' part is a subtraction: 16 - 9 = 7 more dots than Figure 3 - and 7 is the next odd increase after +3 and +5.",
  },
];
