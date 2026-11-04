// Lesson G8U01 L1 - transcribed from curriculum/content/G8U01-rational-operations.md (Lesson L1)
import type { PracticeItem } from "../u04";

export const G8U01L1_GOAL =
  "I can recognize a rational number in any of its forms - integer, fraction, terminating decimal, repeating decimal - place it on the number line, and find another rational number between any two rationals.";

export const G8U01L1_VOCAB = [
  { term: "Rational number", def: "any number that can be written as a quotient a/b of integers with b not equal to 0. Every integer is rational (-4 = -4/1), and so is every terminating or repeating decimal." },
  { term: "Terminating decimal", def: "a decimal that ends: 5/8 = 0.625 and then stops." },
  { term: "Repeating decimal", def: "a decimal whose digits fall into a block that repeats forever, written with a bar over the block: 1/3 = 0.333... The bar is what makes it rational - the pattern never breaks." },
  { term: "Density", def: "between any two rational numbers there is always another rational number, so there are infinitely many rationals between any two. The number line has no gaps you can point to between rationals." },
];

export const G8U01L1_TEACHING = {
  workedExample:
    "Classify and place four numbers: 0.75, -3, 2/5, 0.333... Step 1: Test each against the definition - can it be written as a/b of integers, with b not 0? 0.75 = 3/4, rational. -3 = -3/1, rational (every integer is). 2/5 is already a quotient. 0.333... = 1/3 - its digits repeat, so it is a fraction in disguise. Step 2: Place them on a number line pre-segmented from -4 to 1 in quarters: -3 sits on the integer mark -3; 2/5 = 0.4 sits just left of the 1/2 mark; 0.333... = 1/3 sits just left of 2/5 (0.333... < 0.4); 0.75 sits on the 3/4 mark. Order on the line: -3, 1/3, 2/5, 0.75. Bar model alongside: one whole bar cut into quarters shows 3/4 = 0.75 as the same point the line shows - two representations, one number. Say it plainly: \"rational\" is not a form, it is a family test - if a number can be written as a quotient of integers, it belongs, whatever it looks like.",
  selfExplanation: {
    prompt: "Why is 0.333... rational even though its decimal never ends?",
    choices: [
      "Its digits repeat in a fixed block, so it equals the fraction 1/3 - a quotient of integers",
      "Every decimal is rational, no matter its pattern",
    ],
    answer: "Its digits repeat in a fixed block, so it equals the fraction 1/3 - a quotient of integers",
  },
  paired: "Write 9/10 as a decimal, and write -12 as a quotient. -> 0.9; -12/1, so -12 is rational.",
  faded:
    "\"0.6 as a fraction: 0.6 = 6/10, and dividing numerator and denominator by 2 gives ___.\" -> 3/5",
};

export const G8U01L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Write -7 as a fraction.",
    answer: "-7/1",
    hints: [
      "What denominator turns any integer into a quotient of integers?",
      "On the line, -7 sits exactly on an integer mark - a quotient's denominator can name \"one whole piece.\"",
      "Write -7 over the denominator that changes nothing: -7/__",
    ],
  },
  {
    n: 2, type: "short",
    question: "Write 5/8 as a decimal.",
    answer: "0.625",
    hints: [
      "A fraction bar means division - what is 5 / 8?",
      "Use the bar model: 5/8 is 5 of 8 equal parts; in thousandths the bar has 625 of 1000 parts.",
      "Divide: 8 into 5.000 - the division ends (terminates) after three decimal places; write what you get.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "Which number is NOT rational?",
    choices: ["0.121212... (the block 12 repeats)", "-9/4", "0.1010010001... (the gaps between the 1s keep growing: 0, 00, 000, ...)", "3.7"], answer: "0.1010010001... (the gaps between the 1s keep growing: 0, 00, 000, ...)",
    hints: [
      "For each choice, ask: can it be written as a/b of integers?",
      "A repeats a fixed block; B is already a quotient; D terminates. C's digits never settle into a repeating block.",
      "A decimal is rational exactly when it terminates or repeats a fixed block - find the one choice that does neither.",
    ],
  },
  {
    n: 4, type: "short",
    question: "Which is greater, -2/3 or -3/4?",
    answer: "-2/3",
    hints: [
      "Both are negative - for negatives, which one is closer to zero?",
      "On the line: -2/3 is about -0.667 and -3/4 = -0.75. Which point is further right?",
      "Convert both to twelfths (-8/12 and -9/12) and compare the positions - the one further right is greater.",
    ],
    wrongFeedback:
      "For negative numbers, bigger magnitude means further LEFT, so smaller. Compare positions on the line, not magnitudes alone.",
  },
  {
    n: 5, type: "short",
    question: "Order from least to greatest: -1.2, 3/4, 0, -0.5.",
    answer: "-1.2, -0.5, 0, 3/4", accept: ["-1.2 < -0.5 < 0 < 3/4"],
    hints: [
      "Sort by sign first: which numbers are below zero, which above?",
      "On the line, -1.2 is left of -1 and -0.5 is halfway between -1 and 0.",
      "Place all four on the line from left to right: the two negatives in size order, then 0, then the positive.",
    ],
  },
  {
    n: 6, type: "short",
    question: "Write 0.777... as a fraction in simplest form.",
    answer: "7/9",
    hints: [
      "The repeating block is a single digit - ninths are the family whose decimals repeat one digit. What is 1/9 as a decimal?",
      "On the line, 0.777... sits at 7 x (1/9).",
      "1/9 = 0.111..., so seven of those make 0.777... - write 7 over the matching denominator.",
    ],
  },
  {
    n: 7, type: "short",
    question: "Find one rational number between 1/2 and 3/5.",
    answer: "11/20", accept: ["11/20 (any rational strictly between 1/2 and 3/5 is correct)"],
    hints: [
      "The two numbers are close - rewriting them with a bigger denominator opens up space between them.",
      "In twentieths on the line: 1/2 = 10/20 and 3/5 = 12/20 - there is a twentieth mark between them.",
      "Name the mark that sits between 10/20 and 12/20.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Jae says: \"0.123123123... is irrational, because its decimal never ends.\" Find Jae's mistake and state what the number really is, as a fraction.",
    answer: "Rational - it equals 41/333", accept: ["Never-ending is not the test - repeating is. The block \"123\" repeats forever, so the decimal is rational: 0.123123... = 123/999 = 41/333.", "41/333"],
    hints: [
      "Read the digits aloud: 123, 123, 123... Does the pattern ever break?",
      "Compare with 1/3 = 0.333...: it never ends either, yet it is a fraction.",
      "A repeating block of length 3 means the number equals 123 over three 9s - simplify that fraction.",
    ],
    wrongFeedback:
      "Ending is not the test - repeating is. If a fixed block of digits repeats forever, the number is a fraction in disguise, like 0.123123... = 41/333. Irrational decimals never repeat any block.",
  },
  {
    n: 9, type: "short",
    question: "Write 7/11 as a decimal, using bar notation.",
    answer: "0.6363...", accept: ["0.63 repeating", "0.636363..."],
    hints: [
      "Divide 7 by 11 - watch the remainders, not just the digits.",
      "After two digits the same remainder returns, so the same two digits must repeat.",
      "Carry out 7.000 / 11 until the pair of digits repeats, then put the bar over that pair.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Find one rational number between -1/4 and -1/5, and explain why there are infinitely many rationals between them.",
    answer: "-9/40", accept: ["-9/40 - the average: (-1/4 + -1/5) / 2 = (-9/20) / 2 = -9/40 = -0.225, between -0.25 and -0.20; between any two rationals there is always another (e.g. their average), and that can be repeated forever, so there are infinitely many"],
    hints: [
      "First write both as decimals - which interval on the line are you aiming inside?",
      "Averaging two numbers always lands exactly between them - average -0.25 and -0.20.",
      "(-1/4 + -1/5) = -9/20; now take half of -9/20 and check it sits between the two endpoints on the line.",
    ],
  },
];
