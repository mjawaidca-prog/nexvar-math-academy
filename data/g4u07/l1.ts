// Lesson G4U07 L1 - transcribed from curriculum/content/G4U07-equality-equations.md
import type { PracticeItem } from "../u04";

export const G4U07L1_GOAL =
  "I can find the value of an expression by doing multiplication and division first, then addition and subtraction, working from left to right inside each pair.";

export const G4U07L1_VOCAB = [
  { term: "Expression", def: "a mathematical phrase built from numbers and operations, with NO equals sign (e.g. 5 + 3 x 4). It names a value." },
  { term: "Value", def: "the number an expression works out to when you calculate it." },
  { term: "Order of operations", def: "the agreed order everyone follows so an expression has only one value: x and / before + and -, left to right inside each pair." },
];

export const G4U07L1_TEACHING = {
  workedExample:
    "Find the value of 5 + 3 x 4. Step 1: Scan the expression. It has a + and a x. The order of operations says x and / are done BEFORE + and -. Step 2: Do the multiplication first: 3 x 4 = 12. The expression becomes 5 + 12. Step 3: Now add: 5 + 12 = 17. The value is 17. Warning, said plainly: a student who just marches left to right gets 5 + 3 = 8, then 8 x 4 = 32. That is a different answer - and it is wrong, because the x had a turn before the +. One expression must have one value, and the rule is what guarantees it.",
  selfExplanation: {
    prompt: "In 5 + 3 x 4, why do we multiply before we add?",
    choices: [
      "Because multiplication and division always go before addition and subtraction in the order of operations",
      "Because the multiplication is written last",
      "Because we always do the operation we see last, first",
    ],
    answer: "Because multiplication and division always go before addition and subtraction in the order of operations",
  },
  paired: "Find the value of 3 x 5 + 4 -> 19 (3 x 5 = 15 first, then 15 + 4 = 19)",
  faded:
    "\"20 - 8 / 4: first do 8 / 4 = ___; then the expression reads 20 - ___, and its value is ___\" -> 2; 2; 18",
};

export const G4U07L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find the value of 4 + 2 x 5.",
    answer: "14",
    hints: [
      "Which operation has the first turn in this expression?",
      "The x goes before the +: work out 2 x 5 first, then write the expression again with the product in its place.",
      "Your expression is now 4 + 10 - one addition is left to do.",
    ],
    wrongFeedback: "Stop and compare: 30 comes from adding first. The x takes its turn before the +: 2 x 5 = 10, then 4 + 10.",
  },
  {
    n: 2, type: "short",
    question: "Find the value of 9 x 3 - 6.",
    answer: "21",
    hints: [
      "Scan: which operation is in the multiply/divide pair?",
      "Multiply first: 9 x 3 = 27. The expression is now 27 - 6.",
      "One subtraction is left: 27 - 6.",
    ],
    wrongFeedback: "Stop and compare: the value is less than 27 - the - 6 still needs its turn after 9 x 3 = 27.",
  },
  {
    n: 3, type: "mc",
    question: "Find the value of 20 - 2 x 6.",
    choices: ["8", "108", "12"], answer: "8",
    hints: [
      "Ignore the look of the numbers - which operation does the rule send first?",
      "Do the x part on its own: 2 x 6 = 12. Now the expression reads 20 - 12.",
      "One subtraction remains: 20 - 12.",
    ],
    wrongFeedback: "B came from marching left to right; C is only the multiplication half-finished. x first, then finish the subtraction.",
  },
  {
    n: 4, type: "short",
    question: "Find the value of 24 / 6 x 3.",
    answer: "12",
    hints: [
      "Both operations live in the same pair - what decides their order?",
      "Left to right: start with the operation on the left, 24 / 6 = 4.",
      "The expression is now 4 x 3 - one multiplication is left.",
    ],
    wrongFeedback: "Stop and compare: 18 comes from multiplying 6 x 3 first. Inside the x and / pair, work left to right: 24 / 6 = 4, then 4 x 3 = 12.",
  },
  {
    n: 5, type: "short",
    question: "Find the value of 12 - 4 + 3.",
    answer: "11",
    hints: [
      "Both operations are in the +/- pair - how do we order them?",
      "Start on the left: 12 - 4 = 8.",
      "The expression is now 8 + 3 - finish it.",
    ],
    wrongFeedback: "Stop and compare: if you got 5, you glued 4 + 3 together first: 12 - 7 = 5. Inside a pair, always left to right: 12 - 4 = 8, then 8 + 3 = 11.",
  },
  {
    n: 6, type: "short",
    question: "Sara buys 3 packs of stickers with 6 stickers in each pack, and then 4 loose stickers. How many stickers does she have in all? Write the expression you use.",
    answer: "22 stickers", accept: ["3 x 6 + 4 = 22", "22"],
    hints: [
      "Which part of the story is a multiplication - the packs, or the loose stickers?",
      "The packs give 3 x 6 = 18 stickers; the loose 4 are added after. Your expression is 3 x 6 + 4.",
      "You have 18 + 4 to add - one step left.",
    ],
    wrongFeedback: "Stop and compare: the packs must be counted first - 3 x 6 = 18 - and the 4 loose stickers added after.",
  },
  {
    n: 7, type: "short",
    question: "Find the value of 30 / 5 + 3 x 2.",
    answer: "12",
    hints: [
      "How many multiply/divide parts are hiding in this expression?",
      "There are two: 30 / 5 = 6 and 3 x 2 = 6. Both go before the +.",
      "The expression is now 6 + 6 - finish the addition.",
    ],
    wrongFeedback: "Stop and compare: both multiply/divide parts go before the +: 30 / 5 = 6 and 3 x 2 = 6, then 6 + 6 = 12. Marching left to right through all four numbers skips them out of turn.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Leo finds the value of 6 + 4 x 3 by adding first: 6 + 4 = 10, then 10 x 3 = 30. Find Leo's mistake and give the correct value.",
    answer: "18", accept: ["The correct value is 18", "Leo added before multiplying. The order of operations sends x before +: 4 x 3 = 12, then 6 + 12 = 18. The correct value is 18."],
    hints: [
      "Check Leo's steps against the rule: which operation should have gone first?",
      "The x part is 4 x 3 = 12, and it must be done before the +. Rewrite the expression as 6 + 12.",
      "One addition remains - and it is not 30.",
    ],
    wrongFeedback: "Leo's steps look tidy, but tidy is not the test - the rule is. x before +, every time.",
  },
  {
    n: 9, type: "short",
    question: "A baker fills 2 boxes with 8 muffins in each box, and 5 muffins are left on a tray. How many muffins did the baker make in all? Write the expression you use.",
    answer: "21 muffins", accept: ["2 x 8 + 5 = 21", "21"],
    hints: [
      "Which part of the story groups muffins equally - that part is the multiplication.",
      "The boxes hold 2 x 8 = 16 muffins; the tray's 5 are added last: 2 x 8 + 5.",
      "You have 16 + 5 left to add.",
    ],
    wrongFeedback: "Stop and compare: boxes first, tray last - 2 x 8 = 16, then + 5.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Find the value of 5 x 4 - 16 / 4.",
    answer: "16", accept: ["16 - x and / first (5 x 4 = 20 and 16 / 4 = 4), then 20 - 4 = 16"],
    hints: [
      "Before touching + or -, list every multiply/divide part in the expression.",
      "There are two: 5 x 4 = 20 and 16 / 4 = 4. The expression becomes 20 - 4.",
      "One subtraction is left - finish it and name the order you used.",
    ],
    wrongFeedback: "This item is the whole lesson in one line: clear every x and / first, then the -. If your order had - before /, redo it in rule order.",
  },
];
