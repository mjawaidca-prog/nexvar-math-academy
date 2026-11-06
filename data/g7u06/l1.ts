// Lesson G7U06 L1 - transcribed from curriculum/content/G7U06-L1-expression-or-equation.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G7U06L1_GOAL =
  "I can explain the difference between an expression and an equation, and translate words into each one correctly.";

export const G7U06L1_VOCAB = [
  { term: "Expression", def: "a mathematical phrase built from numbers, variables and operations, with NO equals sign (e.g. 3x + 5). It names a value but does not claim anything." },
  { term: "Equation", def: "a mathematical statement with an equals sign, claiming the left side and the right side have the same value (e.g. 3x + 5 = 20)." },
  { term: "Variable", def: "a letter standing for a number that can change or is unknown (review from G7U05)." },
  { term: "Side", def: "one part of an equation: everything left of the equals sign is the left side; everything right of it is the right side." },
];

export const G7U06L1_TEACHING = {
  workedExample:
    "Two cards: 3x + 5 and 3x + 5 = 20. Step 1: Look for the equals sign. The first card has none. It is a phrase - it names a quantity (\"3 times a number, plus 5\") but claims nothing. It is an expression. Step 2: The second card has an equals sign. It makes a claim: \"3x + 5 has the same value as 20.\" A claim that two sides are equal is an equation. Step 3: The test never fails: equals sign present -> equation; absent -> expression. The variable is not the test - both cards have one. Say it plainly: an expression is a phrase; an equation is a sentence. A sentence can be true or false - and in this unit we will find the variable values that make equations true.",
  selfExplanation: {
    prompt: "What makes 3x + 5 = 20 an equation, while 3x + 5 is only an expression?",
    choices: [
      "The equals sign: the equation claims the two sides have the same value",
      "The equation is longer",
      "The equation has a variable on both sides of the equals sign",
    ],
    answer: "The equals sign: the equation claims the two sides have the same value",
  },
  paired: "Classify 7 - y. -> Expression (no equals sign; it names a value but claims nothing)",
  faded:
    "\"'A number plus 9' written in symbols is ___, and it is an ___\" -> n + 9; expression",
  visuals: {
    workedExample: {
      kind: "balance",
      left: { groups: [{ boxes: 3, boxLabel: "x" }, { count: 5 }], label: "3x + 5" },
      right: { groups: [{ count: 20 }], label: "20" },
      caption:
      "The second card, 3x + 5 = 20, as a balance: three x-boxes and 5 counters claim to weigh exactly the 20 on the right pan. That claim — two sides, one equals sign — is what makes it an equation. The first card, 3x + 5, has no right pan and makes no claim: an expression.",
    } satisfies VisualSpec,
  },
};

export const G7U06L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Is 4x + 9 an expression or an equation?",
    answer: "An expression", accept: ["Expression"],
    hints: [
      "Apply the one test from this lesson - what are you looking for?",
      "Scan 4x + 9 for an equals sign. There is none.",
      "No equals sign, no claim - an expression.",
    ],
    wrongFeedback:
      "There is no equals sign in 4x + 9 - nothing is claimed to equal anything. It names a value: an expression.",
  },
  {
    n: 2, type: "short",
    question: "Is 4x + 9 = 25 an expression or an equation?",
    answer: "An equation", accept: ["Equation"],
    hints: [
      "Same test: is something claimed to be equal to something else?",
      "The equals sign claims 4x + 9 has the same value as 25.",
      "A claim of equality - an equation.",
    ],
    wrongFeedback:
      "The equals sign claims 4x + 9 has the same value as 25. A claim of equality is an equation.",
  },
  {
    n: 3, type: "mc",
    question: "Which of these is an equation?",
    choices: ["7n - 3", "7n - 3 = 18", "7n", "3 + 7n"], answer: "7n - 3 = 18",
    hints: [
      "Run the equals-sign test on all four options.",
      "A, C and D are phrases - no equals sign anywhere. Only B claims two sides are equal.",
      "B is the equation.",
    ],
    wrongFeedback:
      "Run the equals-sign test on each option: only 7n - 3 = 18 has an equals sign claiming two sides are equal. The others are phrases.",
  },
  {
    n: 4, type: "short",
    question: "Write an expression for \"5 more than a number, m.\"",
    answer: "m + 5", accept: ["m+5"],
    hints: [
      "\"More than\" signals which operation - and is anything claimed to be equal?",
      "No equality word appears, so you are building a phrase: the number, then + 5.",
      "m + 5.",
    ],
    wrongFeedback:
      "'5 more than m' is the phrase m + 5. Nothing is claimed to be equal, so it stays an expression - no equals sign is added.",
  },
  {
    n: 5, type: "short",
    question: "Write an equation for: \"A class of s students is split into 4 equal groups, and each group has 6 students.\"",
    answer: "s/4 = 6", accept: ["s/4=6"],
    hints: [
      "\"Split into 4 equal groups\" is division - of what, by what? And what word makes this an equation rather than an expression?",
      "s split into 4 groups is s/4; \"each group HAS 6\" claims equality with 6.",
      "s/4 = 6.",
    ],
    wrongFeedback:
      "s split into 4 equal groups is s/4, and 'each group has 6' claims equality with 6: s/4 = 6 - an equation.",
  },
  {
    n: 6, type: "mc",
    question: "\"Twice a number is 14\" written in symbols is:",
    choices: ["2n", "2n = 14", "n + 2 = 14", "14 - 2"], answer: "2n = 14",
    hints: [
      "Two parts: translate \"twice a number,\" then translate \"is.\"",
      "\"Twice a number\" is 2n (an expression); \"is\" adds the equals sign and the 14.",
      "2n = 14.",
    ],
    wrongFeedback:
      "'Twice a number' is 2n, and the word 'is' makes it a claim: 2n = 14. Writing only 2n drops the claim and leaves an expression.",
  },
  {
    n: 7, type: "short",
    question: "Classify x/3.",
    answer: "An expression - it has no equals sign, so it names a value without claiming anything",
    accept: ["An expression", "Expression - no equals sign", "An expression, because it has no equals sign"],
    hints: [
      "What test settles every classification question in this lesson?",
      "x/3 contains a variable and an operation but no equals sign.",
      "Expression: a phrase, not a claim.",
    ],
    wrongFeedback:
      "x/3 has a variable and an operation but no equals sign - it names a value without claiming anything. An expression.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Ben says: \"6y + 2 = 20 is an expression because it has a variable.\" Find Ben's mistake. Is a variable what makes something an expression?",
    answer: "Ben's test is wrong: 6y + 2 = 20 has an equals sign, so it is an equation; the equals sign is the test, not the variable",
    accept: ["It is an equation - the equals sign is the test, not the variable", "An equation", "It is an equation"],
    hints: [
      "What single feature decides expression vs equation?",
      "Cover the variable with your thumb: \"6_ + 2 = 20\" still has an equals sign making a claim.",
      "It is an equation. The expression here would be just the left side: 6y + 2.",
    ],
    wrongFeedback:
      "A variable proves nothing - expressions and equations both use variables. Cover everything except the equals sign: is there one? That decides.",
  },
  {
    n: 9, type: "short",
    question: "Translate into symbols and classify: \"Three times a number, decreased by 4, equals 23.\"",
    answer: "3n - 4 = 23 - an equation",
    accept: ["3n - 4 = 23", "3n-4=23; equation", "3n - 4 = 23, an equation"],
    hints: [
      "Build the phrase first: \"three times a number, decreased by 4.\"",
      "That phrase is 3n - 4. The word \"equals\" then attaches = 23.",
      "3n - 4 = 23, an equation because it claims the phrase has the value 23.",
    ],
    wrongFeedback:
      "'Three times a number, decreased by 4' is 3n - 4, and the word 'equals' attaches the claim: 3n - 4 = 23 - an equation.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - sorting all four kinds",
    question: "Sort these four into expressions and equations: (a) 9 - 2k  (b) 9 - 2k = 5  (c) 15 = 3t  (d) 3t + 15. Which ones are equations?",
    answer: "Equations: (b) and (c). Expressions: (a) and (d)",
    accept: ["(b) and (c)", "b and c", "Equations are b and c"],
    hints: [
      "Run the equals-sign test on each item separately.",
      "(a) no equals sign; (b) has one; (d) no equals sign. Item (c) is the tricky one - where is its equals sign?",
      "(c) 15 = 3t has an equals sign (the equation is just written value-first), so it is an equation. Equations: (b) and (c).",
    ],
    wrongFeedback:
      "15 = 3t is an equation written value-first. Equality reads the same in both directions.",
  },
];
