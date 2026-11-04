// Lesson G8U01 L2 - transcribed from curriculum/content/G8U01-rational-operations.md (Lesson L2)
import type { PracticeItem } from "../u04";

export const G8U01L2_GOAL =
  "I can add and subtract any two rational numbers - fractions, mixed numbers, decimals, negatives - by choosing one shared form, and I can check the sign and size of my answer before I trust it.";

export const G8U01L2_VOCAB = [
  { term: "Additive inverse", def: "the number that cancels a number to zero: the additive inverse of 3/4 is -3/4. Subtracting any number means adding its additive inverse." },
  { term: "Common denominator", def: "a shared name for the size of the parts; adding fractions means counting parts of the SAME size (from Grade 6-7, now applied to signed rationals)." },
  { term: "Difference", def: "the result of a subtraction; for signed numbers it can be negative, and that is a real answer, not an error." },
];

export const G8U01L2_TEACHING = {
  workedExample:
    "-3/4 + 1/6. Step 1: Choose one form - fractions. The parts are different sizes (quarters, sixths), so rewrite with a common denominator: LCD 12. -3/4 = -9/12 and 1/6 = 2/12. Step 2: Count signed twelfths on the line: start at -9/12, move RIGHT 2/12 (adding a positive): land on -7/12. The bar model agrees: 9 negative twelfths with 2 cancelled by positives leaves 7 negative twelfths. Step 3: Predict-then-check: the negative addend has the bigger magnitude (9/12 > 2/12), so a negative answer near -3/4 is reasonable: -3/4 + 1/6 = -7/12. Say it plainly: Grade 7's rules did not change - common denominators for the parts, Grade 6's magnitude comparison for the sign. Rational addition is both skills at once.",
  selfExplanation: {
    prompt: "In -3/4 + 1/6, why is the sum negative?",
    choices: [
      "The negative addend has the larger magnitude (3/4 > 1/6), so after the parts cancel, negative parts remain",
      "A sum is negative whenever a negative number appears anywhere in it",
    ],
    answer: "The negative addend has the larger magnitude (3/4 > 1/6), so after the parts cancel, negative parts remain",
  },
  paired: "5/8 + (-1/2) -> -1/2 = -4/8, so 5/8 - 4/8 = 1/8",
  faded:
    "\"-2/5 + 3/10: in tenths, -2/5 = -4/10, so -4/10 + 3/10 = ___.\" -> -1/10",
};

export const G8U01L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "-5/6 + 1/3 = ___",
    answer: "-1/2",
    hints: [
      "Which addend has the bigger magnitude - so what sign will the sum have?",
      "Rewrite 1/3 in sixths on the bar and count signed sixths from -5/6.",
      "-5/6 + 2/6 = __/6 - then simplify the fraction.",
    ],
  },
  {
    n: 2, type: "short",
    question: "3/4 + (-7/8) = ___",
    answer: "-1/8",
    hints: [
      "Rewrite 3/4 in eighths first - which magnitude is bigger, 6/8 or 7/8?",
      "On the line from 6/8, adding -7/8 moves left past zero by a little.",
      "6/8 + (-7/8) = __/8, with the sign of the bigger magnitude.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "-2.4 + 1.9 = ?",
    choices: ["-4.3", "-0.5", "0.5", "-1.5"], answer: "-0.5",
    hints: [
      "Different signs - do the magnitudes add or partly cancel?",
      "On the line: start at -2.4 and move right 1.9; do you cross zero?",
      "The magnitudes differ by 2.4 - 1.9 - attach the sign of the bigger magnitude and choose.",
    ],
    wrongFeedback:
      "Option A (-4.3) adds the magnitudes - the same-sign move in the wrong place.",
  },
  {
    n: 4, type: "short",
    question: "5/6 - 3/4 = ___",
    answer: "1/12",
    hints: [
      "What common denominator serves sixths and quarters?",
      "In twelfths on the bar: shade 10/12, remove 9/12.",
      "10/12 - 9/12 = __/12.",
    ],
  },
  {
    n: 5, type: "short",
    question: "A submarine is at -48.5 m. It rises 15.75 m. What is its new position?",
    answer: "-32.75 m", accept: ["-32.75", "-32.75 metres"],
    hints: [
      "Rising is a positive move from a negative start - write the addition.",
      "On the vertical line: start at -48.5, move up 15.75 - are you above or below the surface?",
      "Different signs: subtract the magnitudes (48.5 - 15.75) and keep the sign of the bigger magnitude.",
    ],
  },
  {
    n: 6, type: "short",
    question: "1 2/3 + (-2 1/4) = ___",
    answer: "-7/12",
    hints: [
      "Predict the sign: which mixed number has the bigger magnitude?",
      "As improper fractions with denominator 12: 5/3 = 20/12 and 2 1/4 = 27/12 on the line.",
      "20/12 + (-27/12) = __/12.",
    ],
  },
  {
    n: 7, type: "short",
    question: "-3/5 - (-1/4) = ___",
    answer: "-7/20",
    hints: [
      "Subtracting a negative - what does it become?",
      "In twentieths: -3/5 = -12/20; adding 1/4 = 5/20 moves right from -12/20.",
      "-12/20 + 5/20 = __/20.",
    ],
    wrongFeedback:
      "Subtracting a number means adding its additive inverse. Subtracting -1/4 adds +1/4 - the move on the line is to the RIGHT.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ravi computes -2/3 + 1/4 and writes -1/7: \"I added straight across - numerators together (-2 + 1 = -1), denominators together (3 + 4 = 7).\" Find Ravi's mistake and write the correct sum.",
    answer: "-5/12", accept: ["Adding straight across changes the size of the parts - denominators are never added. Correct: LCD 12: -8/12 + 3/12 = -5/12."],
    hints: [
      "Sanity check Ravi's value: -2/3 is about -0.67, and we ADD a positive 0.25, so the sum should be only a little bigger than -0.67 - about -0.42. Ravi's -1/7 is about -0.14, far too big; the method, not the arithmetic, is wrong.",
      "Thirds and quarters are different sizes of part - rewrite both in twelfths on the bar before touching numerators.",
      "-2/3 = -8/12 and 1/4 = 3/12 - now count signed twelfths.",
    ],
    wrongFeedback:
      "You added the denominators. The denominator names the size of the parts - adding them changes the parts themselves. Rewrite both fractions with a common denominator, then work with the numerators only.",
  },
  {
    n: 9, type: "short",
    question: "A bank account is overdrawn at -$25.50. A deposit of $40.25 is made. What is the new balance?",
    answer: "$14.75", accept: ["14.75"],
    hints: [
      "A deposit is a positive move - write the addition and predict whether the balance ends positive.",
      "On the line from -25.50, jump right 40.25 - you pass zero; by how much?",
      "Different magnitudes: 40.25 - 25.50, with the sign of the bigger magnitude.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "-5/8 - 7/12 = ___",
    answer: "-29/24 = -1 5/24", accept: ["-1 5/24", "-29/24"],
    hints: [
      "Subtracting a positive from a negative - the answer moves further from zero in which direction, so what do the magnitudes do?",
      "In twenty-fourths on the line: -5/8 = -15/24, and subtracting 7/12 = 14/24 is a further jump left.",
      "-15/24 - 14/24 = __/24 - then write it as a mixed number.",
    ],
  },
];
