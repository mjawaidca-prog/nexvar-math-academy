// Lesson G3U07 L2 - transcribed from curriculum/content/G3U07-equality-equations.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G3U07L2_GOAL =
  "I can write an equation to match a sentence.";

export const G3U07L2_VOCAB = [
  { term: "Equation", def: "(from L1) a statement with an equal sign saying two sides have the same value." },
  { term: "Side", def: "one part of an equation: the left side is everything before the equal sign, the right side is everything after it." },
  { term: "Expression", def: "(from L1) numbers joined by one operation, with no equal sign." },
  { term: "Swap", def: "to trade places. The two sides of an equation can swap places and the equation still says the same thing, because both sides have the same value." },
];

export const G3U07L2_TEACHING = {
  workedExample:
    "Sentence: 'Nine is the same as six plus three.' Step 1: The sentence names a plain number first: 9. Step 2: 'Is the same as' becomes the equal sign: 9 = ... Step 3: The expression goes on the other side: 9 = 6 + 3. Now swap the sides: 6 + 3 = 9. It says exactly the same thing, because both sides are worth 9. The sides of an equation are interchangeable.",
  selfExplanation: {
    prompt: "Why do 9 = 6 + 3 and 6 + 3 = 9 say the same thing?",
    choices: [
      "Because both sides are worth 9 either way — swapping changes no value",
      "Because the bigger side must always go first",
    ],
    answer: "Because both sides are worth 9 either way — swapping changes no value",
  },
  paired: "Write the equation: 'Twenty is the same as four times five' -> 20 = 4 x 5",
  faded:
    "\"'Fifteen is the same as twenty take away ___' -> 15 = 20 - ___\" -> 5",
  visuals: {
    workedExample: {
      kind: "balance",
      left: { groups: [{ count: 9, tone: "a" }], label: "9" },
      right: { groups: [{ count: 6, tone: "a" }, { count: 3, tone: "b" }], label: "6 + 3" },
      tilt: "level",
      caption: "'Nine is the same as six plus three' — one pan holds 9, the other holds 6 + 3, and the beam agrees: 9 = 6 + 3. Swap the pans and it still agrees.",
    } satisfies VisualSpec,
  },
  teaching2: {
    workedExample:
      "Sentence: 'Six plus four is the same as five plus five.' Step 1: Build the first expression: 6 + 4. Step 2: 'Is the same as' becomes the equal sign. Step 3: Build the second expression: 6 + 4 = 5 + 5. Step 4: Check the claim before trusting it: 6 + 4 = 10 and 5 + 5 = 10. Same value, so the sentence was a true one to write.",
    selfExplanation: {
      prompt: "Before you write an expression = expression equation from a sentence, what should you check?",
      choices: [
        "That both expressions really do have the same value - otherwise the equation would not be true",
        "That both expressions use the same operation",
      ],
      answer: "That both expressions really do have the same value - otherwise the equation would not be true",
    },
    paired: "Write the equation: 'Three times four is the same as twenty take away eight' -> 3 x 4 = 20 - 8 (both sides worth 12)",
    faded:
      "\"8 + 7 = ___ + 9: the left side is worth 15, so the missing number makes 15 with 9\" -> 6",
  },
};

export const G3U07L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Write the equation: \"12 is the same as 7 plus 5.\"",
    answer: "12 = 7 + 5", accept: ["7 + 5 = 12"],
    hints: [
      "Which part of the sentence is a plain number, and which part is an expression?",
      "Put the plain number first, then the sign for 'is the same as.'",
      "After the equal sign, write the expression for '7 plus 5.'",
    ],
    wrongFeedback:
      "The plain number goes on one side: 12. 'Is the same as' is the equal sign. The expression 7 + 5 goes on the other side.",
  },
  {
    n: 2, type: "short",
    question: "Write the equation: \"Six times three is the same as 18.\"",
    answer: "6 x 3 = 18", accept: ["18 = 6 x 3"],
    hints: [
      "This time the expression comes first in the sentence. What is it?",
      "'Six times three' is a multiplication: write it with the x sign.",
      "Expression, then =, then the number the sentence ends with.",
    ],
    wrongFeedback:
      "Build the expression first: six times three is 6 x 3. Then the equal sign, then 18.",
  },
  {
    n: 3, type: "short",
    question: "Write the equation: \"Five plus eight is the same as twenty minus seven.\"",
    answer: "5 + 8 = 20 - 7", accept: ["20 - 7 = 5 + 8"],
    hints: [
      "How many expressions does this sentence have?",
      "Build the left one: five plus eight. Build the right one: twenty minus seven.",
      "Join them with = - then check both are worth 13.",
    ],
    wrongFeedback:
      "Two expressions this time: 5 + 8 on one side, 20 - 7 on the other. Check: both are worth 13.",
  },
  {
    n: 4, type: "short",
    question: "Rewrite this equation with the sides swapped: 9 = 14 - 5",
    answer: "14 - 5 = 9",
    hints: [
      "What are the two sides, exactly as written?",
      "The sides trade places as whole blocks - do not change anything inside them.",
      "Write the old right side first, then =, then the old left side.",
    ],
    wrongFeedback:
      "Swapping means the whole left side and the whole right side trade places. Nothing inside a side changes.",
  },
  {
    n: 5, type: "mc",
    question: "Which equation matches the sentence \"24 is the same as 30 take away 6\"?",
    choices: ["24 = 30 + 6", "30 - 6 = 24", "24 - 6 = 30", "30 = 24 - 6"], answer: "30 - 6 = 24",
    hints: [
      "Translate the sentence in order: '30 take away 6' is which expression?",
      "The sentence can be written with the expression first. Look for 30 - 6 joined to 24 by an equal sign.",
      "A) uses the wrong operation. C) and D) subtract from the wrong starting number.",
    ],
    wrongFeedback:
      "A) adds instead of taking away. C) and D) move the numbers to wrong sides. B) says exactly '30 take away 6 is 24' - and 30 - 6 really is 24.",
  },
  {
    n: 6, type: "mc",
    question: "Which equation matches the sentence \"Eight plus nine is the same as ten plus seven\"?",
    choices: ["8 + 9 = 10 - 7", "8 + 10 = 9 + 7", "8 + 9 = 10 + 7", "9 + 10 = 8 + 7"], answer: "8 + 9 = 10 + 7",
    hints: [
      "Translate the left expression and the right expression separately.",
      "Only one option has 8 + 9 on one side and 10 + 7 on the other.",
      "A) changes a plus to a minus; B) and D) shuffle the numbers into different pairs.",
    ],
    wrongFeedback:
      "Translate piece by piece: eight plus nine -> 8 + 9; ten plus seven -> 10 + 7. Only C) keeps every piece. (Check: both sides worth 17.)",
  },
  {
    n: 7, type: "short",
    question: "Mia put 14 apples into 2 baskets, with the same number in each basket. Write an equation that shows the two baskets together equal 14.",
    answer: "7 + 7 = 14", accept: ["14 = 7 + 7", "2 x 7 = 14"],
    hints: [
      "The two baskets hold the SAME number. What is 14 shared into 2 equal parts?",
      "Each basket is one expression part: basket + basket = 14.",
      "The equal share is 7, so write 7 + 7 with = 14.",
    ],
    wrongFeedback:
      "Each basket holds the same number: 14 shared into 2 equal parts is 7 and 7. The equation adds the two baskets: 7 + 7 = 14.",
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ben wrote 8 = 3 + 4 for the sentence \"Eight is the same as three plus four.\" What is Ben's error?",
    choices: ["His expression is worth 7, not 8, so the equation is false", "The number must always go on the right side", "He should have used multiplication"], answer: "His expression is worth 7, not 8, so the equation is false",
    hints: [
      "Value Ben's expression first. What is 3 + 4?",
      "Ben's sides are worth 8 and 7. The match failed on value, not on shape.",
      "3 + 4 = 7, not 8 - so the equation Ben wrote is false. That value mismatch is the error.",
    ],
    wrongFeedback:
      "Writing an equation is a claim. Value the expression before you trust the match: 3 + 4 = 7, not 8.",
  },
  {
    n: 9, type: "short",
    question: "Write the equation: \"Forty is the same as five times eight.\"",
    answer: "40 = 5 x 8", accept: ["5 x 8 = 40"],
    hints: [
      "Which is the plain number here?",
      "'Five times eight' - write the multiplication.",
      "Number, =, expression. Then check: is 5 x 8 really 40?",
    ],
    wrongFeedback:
      "The plain number is 40. The expression is five times eight: 5 x 8. (Check: 5 x 8 = 40.)",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Write an equation with an expression on BOTH sides: \"Nine plus six is the same as three times five.\"",
    answer: "9 + 6 = 3 x 5", accept: ["3 x 5 = 9 + 6"],
    hints: [
      "Build each side from its own words - do not value anything yet.",
      "Left: nine plus six. Right: three times five.",
      "Join with =. Then prove it: both sides should be worth 15.",
    ],
    wrongFeedback:
      "The gate needs both sides built: 9 + 6 on one side, 3 x 5 on the other. Check the claim: both sides are worth 15.",
  },
];
