// Lesson G9U01 L3 - transcribed from curriculum/content/G9U01-real-numbers-sets.md
import type { PracticeItem } from "../u04";

export const G9U01L3_GOAL =
  "I can classify a number as rational or irrational from its decimal expansion, and order a mixed list of real numbers - fractions, decimals and square roots - from least to greatest.";

export const G9U01L3_VOCAB = [
  { term: "Terminating decimal", def: "a decimal that ends: 0.625, 3.5. Always rational." },
  { term: "Repeating decimal", def: "a decimal whose digits repeat in a block forever: 0.454545.... Always rational." },
  { term: "Decimal expansion", def: "the decimal form of a number, used to classify it: terminating or repeating -> rational; non-terminating and non-repeating -> irrational." },
  { term: "Perfect square", def: "a whole number that is the square of a whole number (1, 4, 9, 16, ...). Square roots of perfect squares are rational; square roots of other whole numbers are irrational." },
];

export const G9U01L3_TEACHING = {
  workedExample:
    "Classify 5/11 and 0.101001000100001... . Step 1: 5/11 = 0.454545... - the block \"45\" repeats forever. Repeating -> rational (consistent: 5/11 is already in a/b form). Step 2: 0.101001000100001... - the gaps between the 1s keep growing (one 0, then two, then three...). The pattern never settles into a repeating block and never ends -> irrational. Say it plainly: \"never ends\" is NOT the test. The test is \"never ends AND never repeats.\"",
  selfExplanation: {
    prompt: "Why is 0.333... rational even though its decimal never terminates?",
    choices: [
      "Because it repeats - a repeating decimal can always be written as a fraction (1/3)",
      "Because 0.333... is close to a whole number",
    ],
    answer: "Because it repeats - a repeating decimal can always be written as a fraction (1/3)",
  },
  paired: "Classify 0.202002000200002... (the block of zeros grows by one each time) -> Irrational - non-terminating and non-repeating.",
  faded:
    "\"7/9 = 0.777..., so 7/9 is ______ because its decimal ______.\" -> rational; repeats (the digit 7 repeats forever)",
};

export const G9U01L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Classify 0.363636... as rational or irrational, and say why.",
    answer: "Rational", accept: ["Rational - the block \"36\" repeats forever"],
    hints: [
      "Read the digits in chunks - do you see the same block twice?",
      "0.36 36 36... - the decimal is built from one repeated block.",
      "A decimal made of a single repeating block is the signature of a fraction.",
    ],
    wrongFeedback:
      "'Never ends' is not enough for irrational. Look for a repeating block: 36, 36, 36... - repeating means rational.",
  },
  {
    n: 2, type: "short",
    question: "Classify 0.101001000100001... as rational or irrational, and say why.",
    answer: "Irrational", accept: ["Irrational - it never terminates and the zeros grow (1, 2, 3, ... of them), so no block ever repeats"],
    hints: [
      "Count the zeros between the 1s: one, then two, then three - what happens next?",
      "For 'repeating', the SAME block must recur; here the gap grows every time.",
      "Never ends + the pattern never repeats = the irrational signature.",
    ],
    wrongFeedback:
      "A pattern that keeps CHANGING is not a repeating block. Repeating means the same block forever, like 0.454545....",
  },
  {
    n: 3, type: "mc",
    question: "Which number is irrational?",
    choices: ["√25", "0.8333...", "√7", "14/7"], answer: "√7",
    hints: [
      "Evaluate or expand each option before judging.",
      "√25 = 5 exactly; 0.8333... repeats; 14/7 = 2.",
      "The only option left is a root of a non-perfect square.",
    ],
    wrongFeedback:
      "A: √25 = 5. B: repeats the digit 3 - rational. D: 14/7 = 2. Only √7 (7 not a perfect square) has a non-repeating, non-terminating decimal.",
  },
  {
    n: 4, type: "short",
    question: "Write 7/9 as a decimal, then classify it.",
    answer: "0.777..., rational", accept: ["0.777... (0.7 repeating), rational", "0.777...", "0.7 repeating; rational"],
    hints: [
      "Do the division 7 ÷ 9 and watch the remainders.",
      "The remainder 7 keeps coming back, so the digit 7 repeats forever: 0.777....",
      "A fraction's decimal always terminates or repeats - either way it is rational.",
    ],
    wrongFeedback:
      "Divide: 7 ÷ 9 = 0.777... - the same digit forever. Repeating decimals are rational; indeed it came from a fraction.",
  },
  {
    n: 5, type: "short",
    question: "Three jugs hold √2 L, 1.4 L and 3/2 L. Order the amounts from least to greatest.",
    answer: "1.4 L < √2 L < 3/2 L", accept: ["1.4, √2, 3/2", "1.4 L, √2 L, 3/2 L"],
    hints: [
      "Which of the three is not already a decimal? Convert it.",
      "√2 ≈ 1.414 and 3/2 = 1.5; now all three are decimals.",
      "1.4 < 1.414 < 1.5 decides the order.",
    ],
    wrongFeedback:
      "Convert all three to decimals before comparing: 1.4, about 1.414, 1.5. Comparing the written forms directly is how √2 gets misplaced.",
  },
  {
    n: 6, type: "short",
    question: "Order from least to greatest: -2.5, -√4, -2.25.",
    answer: "-2.5, -2.25, -√4", accept: ["-2.5 < -2.25 < -√4", "-2.5, -2.25, -2"],
    hints: [
      "Evaluate the disguise first: what is -√4 as a plain number?",
      "-√4 = -2. Plot -2.5, -2.25, -2 mentally: negatives order in reverse.",
      "Furthest left (most negative) is -2.5; -2 is nearest zero, so it is greatest.",
    ],
    wrongFeedback:
      "Evaluate first: -√4 = -2. Then remember negative ordering flips: the number with the largest absolute value is the SMALLEST.",
  },
  {
    n: 7, type: "mc",
    question: "How do 22/7 and π compare?",
    choices: ["22/7 < π", "22/7 = π", "22/7 > π", "They cannot be compared"], answer: "22/7 > π",
    hints: [
      "Get both decimals to at least 4 places.",
      "π ≈ 3.1416; 22/7 ≈ 3.1429. Compare digit by digit from the thousandths.",
      "They first differ at 3.141... vs 3.142... - the fraction is slightly larger.",
    ],
    wrongFeedback:
      "22/7 is only an APPROXIMATION of π, not π itself - and the approximation is slightly too big. Compute both decimals to see it.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Tomás says: \"0.121212... is irrational because its decimal never ends.\" Find Tomás's mistake and give the correct classification.",
    answer: "Mistake: non-terminating alone does not make a number irrational. 0.121212... repeats the block \"12\", so it is rational (it equals 12/99 = 4/33)", accept: ["Rational", "0.121212... is rational - it repeats"],
    hints: [
      "What are the TWO requirements for a decimal to be irrational?",
      "0.121212... fails one of them: the block '12' repeats.",
      "A repeating decimal is always a fraction (this one is 4/33) - so the classification flips.",
    ],
    wrongFeedback:
      "The irrational test has TWO parts: never terminates AND never repeats. Tomás used only the first part. This decimal repeats, so it is a fraction in disguise.",
  },
  {
    n: 9, type: "short",
    question: "Between which two consecutive integers does √10 lie? Which one is it closer to?",
    answer: "Between 3 and 4; closer to 3", accept: ["3 and 4; closer to 3", "Between 3 and 4, closer to 3 (√10 ≈ 3.16)"],
    hints: [
      "Which perfect squares bracket 10?",
      "9 and 16 give 3 < √10 < 4.",
      "10 sits 1 above 9 but 6 below 16, so √10 hugs the lower end.",
    ],
    wrongFeedback:
      "Bracket with perfect squares first: 3² = 9 and 4² = 16. Then compare distances: 10 is much nearer 9 than 16.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Order from least to greatest: 1.7, √3, 5/3, 1.75.",
    answer: "5/3, 1.7, √3, 1.75", accept: ["5/3 < 1.7 < √3 < 1.75"],
    hints: [
      "Convert 5/3 and √3 to decimals to 3 places.",
      "5/3 ≈ 1.667; √3 ≈ 1.732 (since 1.73² ≈ 2.99).",
      "Line them up: 1.667 < 1.7 < 1.732 < 1.75.",
    ],
    wrongFeedback:
      "Convert everything: 5/3 ≈ 1.667 and √3 ≈ 1.732. The trap is placing √3 by its 'look' - it actually lands between 1.7 and 1.75.",
  },
];
