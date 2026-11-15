// Lesson USG5U02 L1 - CCSS 5.OA.A.2: write simple expressions
import type { PracticeItem } from "../u04";
import type { USG5U02LessonData } from "./index";

export const USG5U02L1_GOAL =
  "I can write a simple expression that records a calculation described in words (5.OA.A.2), like writing \"add 8 and 7, then multiply by 2\" as 2 x (8 + 7). I can use parentheses to show what happens first.";

export const USG5U02L1_VOCAB = [
  { term: "Expression", def: "a record of a calculation using numbers and operation signs, like 2 x (8 + 7). It has no equals sign." },
  { term: "Parentheses", def: "the pair ( ) that groups numbers so that part is calculated first." },
  { term: "Sum", def: "the result of adding, and the name for an addition inside an expression: the sum of 8 and 7 is (8 + 7)." },
  { term: "Product", def: "the result of multiplying, and the name for a multiplication inside an expression: the product of 6 and 4 is (6 x 4)." },
];

export const USG5U02L1_TEACHING: USG5U02LessonData["teaching"] = {
  workedExample:
    "Record this calculation in symbols: \"add 8 and 7, then multiply by 2.\" Step 1 (first action): adding 8 and 7 is written 8 + 7. Step 2 (second action): the result is multiplied by 2, so the 2 goes outside - but the addition must happen FIRST, so wrap it in parentheses: 2 x (8 + 7). The parentheses are what make the expression match the words. Without them, 8 + 7 x 2 would multiply 7 by 2 first and record a different calculation. Check by evaluating: 2 x (8 + 7) = 2 x 15 = 30. Written the other way, (8 + 7) x 2, records the same calculation.",
  selfExplanation: {
    prompt: "Why does 2 x (8 + 7) need the parentheses to match \"add 8 and 7, then multiply by 2\"?",
    choices: [
      "Parentheses make expressions look longer",
      "They force the addition to happen before the multiplication",
      "They mean the 2 is added twice to both of the numbers inside them",
    ],
    answer: "They force the addition to happen before the multiplication",
  },
  paired:
    "\"Add 5 and 3, then multiply by 4\" -> the addition is (5 + 3), and it happens first, so the expression is 4 x (5 + 3). Evaluating: 4 x 8 = 32.",
  faded:
    "\"Multiply 9 by 3, then add 6\" -> the multiplication happens first on its own, so no parentheses are needed: ___ x ___ + ___\" -> 9; 3; 6",
};

export const USG5U02L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Write an expression for: the sum of 9 and 5.",
    answer: "9 + 5", accept: ["9+5", "(9 + 5)"],
    hints: [
      "\"Sum\" tells you the operation.",
      "A sum adds the two numbers named.",
      "Write the two numbers with a + sign between them.",
    ],
    wrongFeedback:
      "The sum of 9 and 5 is written 9 + 5. A product (9 x 5) would record multiplying, not adding.",
  },
  {
    n: 2, type: "short",
    question: "Write an expression for: multiply 6 by 4, then add 3.",
    answer: "6 x 4 + 3", accept: ["6x4+3", "(6 x 4) + 3", "4 x 6 + 3"],
    hints: [
      "Which action happens first?",
      "The multiplication happens first, so it needs no parentheses.",
      "Write the product, then + 3 after it.",
    ],
    wrongFeedback:
      "The multiplication comes first in the words, so the expression is 6 x 4 + 3. Writing 6 x (4 + 3) would add before multiplying - a different calculation.",
  },
  {
    n: 3, type: "mc",
    question: "Which expression records: add 8 and 7, then multiply by 2?",
    choices: ["8 + 7 x 2", "2 x (8 + 7)", "2 + 8 x 7", "8 x 7 + 2"], answer: "2 x (8 + 7)",
    hints: [
      "The addition must happen before the multiplication.",
      "Only one choice wraps the addition in parentheses.",
      "Look for the choice where (8 + 7) is grouped and then multiplied.",
    ],
    wrongFeedback:
      "The words say add first, then multiply, so the addition must be grouped: 2 x (8 + 7). In 8 + 7 x 2 the multiplication happens first, which records different words.",
  },
  {
    n: 4, type: "short",
    question: "Write an expression for: subtract 5 from 12, then divide the result by 7.",
    answer: "(12 - 5) / 7", accept: ["(12-5)/7", "(12 - 5) / 7 = 1"],
    hints: [
      "The subtraction happens first, and its result is then divided.",
      "A result that is used by the next step needs parentheses.",
      "Group (12 - 5), then write / 7 after the group.",
    ],
    wrongFeedback:
      "The subtraction result is divided, so the subtraction must be grouped: (12 - 5) / 7. Without parentheses, 12 - 5 / 7 divides 5 by 7 first - a different calculation.",
  },
  {
    n: 5, type: "short",
    question: "Write an expression for: double the sum of 6 and 4.",
    answer: "2 x (6 + 4)", accept: ["2x(6+4)", "(6 + 4) x 2", "2(6 + 4)"],
    hints: [
      "\"Double\" means multiply by 2. What is being doubled?",
      "The whole sum (6 + 4) is doubled, not just one number in it.",
      "Group the sum, then multiply the group by 2.",
    ],
    wrongFeedback:
      "The sum itself is doubled, so the sum is grouped first: 2 x (6 + 4). Writing 2 x 6 + 4 doubles only the 6. Check: 2 x (6 + 4) = 20.",
  },
  {
    n: 6, type: "short",
    question: "Write an expression for: half of the sum of 10 and 6.",
    answer: "(10 + 6) / 2", accept: ["(10+6)/2", "1/2 x (10 + 6)", "(10 + 6) / 2 = 8"],
    hints: [
      "\"Half of\" an amount means dividing that amount by 2.",
      "The amount here is the whole sum (10 + 6), so group it.",
      "Group the sum, then divide the group by 2.",
    ],
    wrongFeedback:
      "Half is taken of the whole sum, so the sum is grouped: (10 + 6) / 2. Writing 10 + 6 / 2 halves only the 6. Check: (10 + 6) / 2 = 8.",
  },
  {
    n: 7, type: "mc",
    question: "Which expression records: divide 18 by 3, then subtract 2?",
    choices: ["18 / (3 - 2)", "(18 - 2) / 3", "18 / 3 - 2", "3 / 18 - 2"], answer: "18 / 3 - 2",
    hints: [
      "Which action happens first in the words?",
      "The division happens first, so it needs no parentheses.",
      "Look for 18 / 3 written first, with the subtraction after it.",
    ],
    wrongFeedback:
      "The division comes first in the words and needs no grouping: 18 / 3 - 2. The choices with parentheses change the order - (18 - 2) / 3 subtracts first, which records different words.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ben records \"add 4 and 9, then multiply by 3\" as 4 + 9 x 3. His expression multiplies before adding, so it records the wrong calculation. What is the value of the CORRECT expression?",
    answer: "39", accept: ["39 dollars", "$39"],
    hints: [
      "Write the correct expression first: the addition must be grouped.",
      "The correct expression is (4 + 9) x 3.",
      "Add inside the parentheses first: 13 x 3.",
    ],
    wrongFeedback:
      "The correct expression groups the addition: (4 + 9) x 3 = 13 x 3 = 39. Ben's 4 + 9 x 3 = 4 + 27 = 31 multiplies first, which is why his expression records different words.",
  },
  {
    n: 9, type: "short",
    question: "Write an expression for: 5 more than the product of 7 and 3.",
    answer: "7 x 3 + 5", accept: ["7x3+5", "3 x 7 + 5", "(7 x 3) + 5"],
    hints: [
      "\"The product of 7 and 3\" is one chunk. \"5 more than\" adds to that chunk.",
      "Write the product first, then add 5 to it.",
      "The product needs no parentheses because it is calculated first anyway.",
    ],
    wrongFeedback:
      "The product of 7 and 3 is 7 x 3, and 5 more than it is 7 x 3 + 5. Writing 7 x (3 + 5) would multiply 7 by a sum - a different calculation.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "(a) Write an expression for: add 11 and 4, then multiply by 2. (b) What is its value?",
    answer: "(a) 2 x (11 + 4) (b) 30", accept: ["2 x (11 + 4); 30", "(11 + 4) x 2; 30", "(a) (11 + 4) x 2. (b) 30"],
    hints: [
      "(a) The addition happens first, so group it. (b) Evaluate the grouped expression.",
      "(a) Group (11 + 4) and multiply the group by 2. (b) 11 + 4 = 15, then double it.",
      "(b) 2 x 15.",
    ],
    wrongFeedback:
      "(a) The addition must be grouped so it happens first: 2 x (11 + 4). (b) 2 x 15 = 30. Without parentheses, 11 + 4 x 2 = 19, which records a different calculation.",
  },
];
