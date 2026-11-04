// Lesson G8U02 L2 - transcribed from curriculum/content/G8U02-roots-irrationals.md (Lesson L2)
import type { PracticeItem } from "../u04";

export const G8U02L2_GOAL =
  "I can list the perfect squares to 144, write any square number as repeated multiplication and as a power, and explain why a positive number has two square roots, zero has one, and a negative number has none (in the real numbers).";

export const G8U02L2_VOCAB = [
  { term: "Perfect square", def: "a number that is a whole number times itself: 36 = 6 x 6. The perfect squares within 144 are 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144." },
  { term: "Square root", def: "the number that, multiplied by itself, gives the number under the sign: the square root of 36 is 6 because 6 x 6 = 36." },
  { term: "Principal square root", def: "the positive square root, the one the √ sign names: √36 = 6 (never -6). The negative root is written -√36 = -6." },
  { term: "Radicand", def: "the number under the radical sign: in √36, the radicand is 36." },
];

export const G8U02L2_TEACHING = {
  workedExample:
    "Is 72 a perfect square? Step 1: Run the family list: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144. Step 2: 72 is not on the list. 8^2 = 64 < 72 < 81 = 9^2, and there is no whole number between 8 and 9 - so no whole number multiplies by itself to give 72. Step 3: 72 is a non-perfect square. And a non-perfect square still has an exact \"repeated multiplication\" form: 72 = √72 x √72 = (√72)^2 - the product of two identical IRRATIONAL numbers (this is the curriculum's definition of a non-perfect square). Say it plainly: every positive number n can be written as a power two ways in this unit - perfect squares as whole-number powers (64 = 8^2), non-perfect squares as radical powers (72 = (√72)^2).",
  selfExplanation: {
    prompt: "Why is 49 a perfect square but 50 not?",
    choices: [
      "49 = 7 x 7 with whole-number factors; 50 would need a factor between 7 and 8 (7^2 = 49, 8^2 = 64), and no whole number lives there",
      "49 is odd and 50 is even",
    ],
    answer: "49 = 7 x 7 with whole-number factors; 50 would need a factor between 7 and 8 (7^2 = 49, 8^2 = 64), and no whole number lives there",
  },
  paired: "Classify 121, and write it as repeated multiplication and as a power. -> Perfect square: 121 = 11 x 11 = 11^2.",
  faded:
    "\"144 = ___ x ___ = ___^2, so 144 is a ___________ square.\" -> 12; 12; 12; perfect",
};

export const G8U02L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Express 81 as repeated multiplication and as a power.",
    answer: "81 = 9 x 9 = 9^2", accept: ["9 x 9 = 9^2", "81 = 9^2"],
    hints: [
      "Which whole number, times itself, gives 81?",
      "Build the square-area model: a square of area 81 - count its side from the perfect-square family list (1, 4, 9, ..., 64, 81, ...).",
      "The family list hits 81 at the 9th position: 9 x 9, written as the power 9^2.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Classify 96 as a perfect square or a non-perfect square, with a reason.",
    answer: "Non-perfect square", accept: ["Non-perfect square - 9^2 = 81 < 96 < 100 = 10^2, and no whole number sits between 9 and 10, so nothing whole squares to 96"],
    hints: [
      "Between which two neighbours on the perfect-square list does 96 fall?",
      "The list near 96 reads ...81, 100... - the gap between consecutive squares contains no whole-number side lengths.",
      "81 < 96 < 100 brackets 96 strictly between two consecutive squares, which settles it.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "Which number is a perfect square?",
    choices: ["60", "64", "72", "80"], answer: "64",
    hints: [
      "Run each option against the family list to 144.",
      "60 and 72 and 80 all sit strictly between 49-64-81 landmarks without landing on one; only one option IS a landmark.",
      "64 = 8 x 8 appears on the list; the others fall between list entries.",
    ],
  },
  {
    n: 4, type: "short",
    question: "Write 20 as a product of two identical numbers, and then as a power.",
    answer: "20 = √20 x √20 = (√20)^2", accept: ["√20 x √20 = (√20)^2"],
    hints: [
      "20 is not a perfect square - so the identical factors can't be whole numbers. What symbol names \"the number that squares to 20\"?",
      "On the square-area model, the square of area 20 has some side length s with s x s = 20 - that side is named with a radical.",
      "The side is √20, so the repeated multiplication is √20 x √20 and the power form is (√20)^2.",
    ],
  },
  {
    n: 5, type: "short",
    question: "A square photograph has area 100 cm2. What is its side length, and what is its perimeter?",
    answer: "Side = 10 cm; perimeter = 40 cm", accept: ["10 cm; 40 cm", "Side 10 cm, perimeter 40 cm"],
    hints: [
      "Side first: which perfect square is 100, and what is its root?",
      "The square-area model: area 100 -> side is the root; perimeter is that side counted four times.",
      "100 = 10 x 10, so the side is 10 cm; four sides give 4 x 10 = 40 cm.",
    ],
  },
  {
    n: 6, type: "short",
    question: "Solve x^2 = 49, giving the complete solution.",
    answer: "x = 7 or x = -7 (x = ±7)", accept: ["±7", "7 and -7"],
    hints: [
      "How many solutions should you expect for a positive radicand - and did you find all of them?",
      "On the number line, solutions come in a mirrored pair, equally far from 0 on both sides.",
      "7^2 = 49 and (-7)^2 = 49 - the pair ±7 is complete.",
    ],
  },
  {
    n: 7, type: "mc",
    question: "√121 = ?",
    choices: ["-11", "11", "±11", "60.5"], answer: "11",
    hints: [
      "What does the √ sign, by convention, select from the pair of roots?",
      "The pair for 121 is {11, -11}; the principal root is the positive member - the sign never names both (that's what ± is for).",
      "11 x 11 = 121 and the principal root is positive, so √121 is the single value 11.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Jada solves x^2 = 16 and writes \"x = 4, because √16 = 4.\" Her root is right but her solution is incomplete. Explain what she mixed up and give the complete solution.",
    answer: "x = ±4", accept: ["Jada confused the principal root with the solution set. √16 = 4 is correct - the symbol names only the positive root. But the equation x^2 = 16 asks for EVERY number whose square is 16, and (-4)^2 = 16 as well. Complete solution: x = ±4."],
    hints: [
      "Two different questions are hiding here: \"what is √16?\" and \"which numbers square to 16?\" Answer each separately.",
      "Check the mirror point on the number line: does -4 square to 16 too?",
      "(-4) x (-4) = +16, so -4 is a second solution the symbol √16 never claimed to name.",
    ],
    wrongFeedback:
      "√16 = 4 - one value, the principal root. ± is a separate symbol: you write x = ±4 when an EQUATION has both solutions. The radical alone never carries the minus.",
  },
  {
    n: 9, type: "short",
    question: "How many real square roots does -25 have? Justify your answer.",
    answer: "None", accept: ["None. Squaring a real number never gives a negative: positive x positive is positive, negative x negative is positive, and 0^2 = 0. So no real number squares to -25."],
    hints: [
      "Try candidates: what is (-5)^2? What is 5^2?",
      "Every square on the number line lands at 0 or on the positive side - the square-area model can't have negative area.",
      "Both 5^2 and (-5)^2 equal +25; the sign of the input disappears, so -25 is unreachable.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A square has area 30 cm2. (a) Write its exact side length. (b) Is that side length rational or irrational? Justify both answers.",
    answer: "(a) √30 cm. (b) Irrational", accept: ["(a) √30 cm. (b) Irrational - 30 is a non-perfect square (5^2 = 25 < 30 < 36 = 6^2), so √30 is a non-terminating, non-repeating decimal (about 5.477), which is the irrational family."],
    hints: [
      "The side is \"the number that squares to 30\" - how do we write a number we can't evaluate to a whole number?",
      "Bracket the area on the square-area model: 25 < 30 < 36 puts the side strictly between 5 and 6, never landing on a whole number.",
      "Between consecutive perfect squares, the root is irrational and is named exactly with the radical: √30.",
    ],
  },
];
