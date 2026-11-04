// Lesson U09 L5 - transcribed from curriculum/content/U09-L5-solving-with-functions.md
import type { PracticeItem } from "../u04";

export const U09L5_GOAL =
  "I can solve with a function in both directions: use the equation to find an output, and work backwards with inverse operations to find the input - including a two-operation equation with a starting number, undoing the steps in reverse order.";

export const U09L5_VOCAB = [
  { term: "Solve", def: "to find the unknown value in an equation: the input when you know the output, or the output when you know the input." },
  { term: "Inverse operation", def: "the operation that undoes another: division undoes multiplication, and subtraction undoes addition." },
  { term: "Two-operation function", def: "a function whose equation uses two operations, like C = 3k + 4: multiply first, then add the starting number." },
  { term: "Check by substituting", def: "after solving, put your answer back into the equation and make sure both sides match." },
];

export const U09L5_TEACHING = {
  workedExample:
    "A van travels 16 km each hour: d = 16t. Question: how long does a 96 km trip take? Step 1: You know the dependent value (d = 96) and want the independent value (t). Step 2: Forward, the equation multiplies t by 16. To undo multiplication, use the inverse operation: divide. t = 96 / 16 = 6 hours. Step 3: Check by substituting: 16 x 6 = 96. The table agrees: the row with output 96 has input 6, and the point (6, 96) sits on the graph.",
  selfExplanation: {
    prompt: "To solve 16t = 96 we divide by 16 because...",
    choices: [
      "Division is always the first step in solving",
      "Division is the inverse of multiplication - it undoes the x16",
    ],
    answer: "Division is the inverse of multiplication - it undoes the x16",
  },
  paired: "C = 7n (cost of n tickets at $7). If C = 63, find n. -> n = 63 / 7 = 9 tickets",
  faded:
    "\"m = 9b and m = 45. b = 45 / 9 = ___.\" -> 5",
};

export const U09L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "The equation is d = 14t. A trip covers d = 84 km. How many hours did it take?",
    answer: "6 hours", accept: ["6", "t = 6"],
    hints: [
      "You know the output and want the input - which direction are you solving?",
      "Forward the equation multiplies by 14, so undo with division: t = 84 / 14.",
      "84 / 14 = 6 hours. Check: 14 x 6 = 84.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Each shelf holds 8 books (B = 8s). A library has 56 books to shelve. How many shelves are needed?",
    answer: "7 shelves", accept: ["7", "s = 7"],
    hints: [
      "What are you asked for - books or shelves? Which letter is that?",
      "You know B = 56 and need s. Undo the x8 by dividing: s = 56 / 8.",
      "s = 7 shelves.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "For C = 5n, if C = 45, then n =",
    choices: ["225", "9", "40", "50"],
    answer: "9",
    hints: [
      "Which operation undoes x5?",
      "Divide the output by 5: 45 / 5. (One choice is the trap: multiplying again instead of undoing.)",
      "n = 9.",
    ],
  },
  {
    n: 4, type: "short",
    question: "A taxi fare is C = 3k + 4. What is the fare for a 12 km ride?",
    answer: "$40", accept: ["40", "C = 40", "$40.00"],
    hints: [
      "This is the forward direction. Which operation happens first in the equation?",
      "Multiply first: 3 x 12 = 36, then add the starting fee of 4.",
      "C = 36 + 4 = $40.",
    ],
  },
  {
    n: 5, type: "short",
    question: "A tomato plant's height is h = 2w + 5 (h in centimetres, w in weeks). How tall is the plant after 8 weeks?",
    answer: "21 cm", accept: ["21"],
    hints: [
      "What does the 5 in the equation stand for - when is it added?",
      "Substitute w = 8: multiply 2 x 8 first, then add the starting height 5.",
      "h = 16 + 5 = 21 cm.",
    ],
  },
  {
    n: 6, type: "short",
    question: "For the same plant (h = 2w + 5), the height is now h = 29 cm. How many weeks has it been growing?",
    answer: "12 weeks", accept: ["12", "w = 12"],
    hints: [
      "Going backwards: what was the last operation done to w going forward? Undo it first.",
      "Undo the +5: 29 - 5 = 24. Then undo the x2: 24 / 2.",
      "w = 12 weeks. Check: 2 x 12 + 5 = 29.",
    ],
  },
  {
    n: 7, type: "mc",
    question: "Which step undoes the multiplication in 4x = 28?",
    choices: ["Add 4", "Subtract 4", "Divide by 4", "Multiply by 4"],
    answer: "Divide by 4",
    hints: [
      "What operation is the equation doing to x?",
      "The inverse of multiplying by 4 is dividing by 4.",
      "x = 28 / 4 = 7, using the dividing step.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "For C = 6n with C = 42, Ana found n by multiplying: 42 x 6 = 252. Find her mistake and give the correct value of n.",
    answer: "7", accept: ["n = 7"],
    hints: [
      "Check Ana's answer by substituting it back into C = 6n. Does it give 42?",
      "Solving backwards means using the inverse operation, not repeating the forward one.",
      "n = 42 / 6 = 7.",
    ],
    wrongFeedback:
      "You multiplied again - that takes you further forward, not back. Solving backwards means undoing: division undoes multiplication. Always check by substituting your answer back in.",
  },
  {
    n: 9, type: "short",
    question: "A function's table shows: input 1 -> 5, 2 -> 9, 3 -> 13, 4 -> 17. Find the output when the input is 10.",
    answer: "41",
    hints: [
      "Find the pattern in words first: where does it start, and what is added each step?",
      "Outputs start at 5 for input 1 and grow by 4; as an equation: output = 4 x input + 1. Check on input 3: 4 x 3 + 1 = 13.",
      "For input 10: 4 x 10 + 1 = 41.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - solve backwards with two operations",
    question: "A water tank fills according to L = 5m + 10 (L is litres in the tank, m is minutes). The gauge shows 60 litres. For how many minutes has the tank been filling?",
    answer: "10 minutes", accept: ["10", "m = 10"],
    hints: [
      "Going backwards, undo the operations in reverse order. Which one was done last going forward?",
      "Undo the +10 first: 60 - 10 = 50. Then undo the x5: 50 / 5.",
      "m = 10 minutes. Check: 5 x 10 + 10 = 60.",
    ],
    wrongFeedback:
      "Going forward, the starting fee was added last, so going backward it must be undone first. Undo the steps in reverse order: subtract the fee, then divide.",
  },
];
