// Lesson C10U05 L4 - transcribed from curriculum/content/C10U05-exponents.md
import type { PracticeItem } from "../u04";

export const C10U05L4_GOAL =
  "I can explain why a^(1/n) must mean the nth root of a, convert between rational exponents and radicals in both directions, evaluate unit-fraction powers of perfect powers by hand, and state - with the reason - when an even index forbids a negative base.";

export const C10U05L4_VOCAB = [
  { term: "Radical", def: "the root sign together with everything it governs: in the cube root of 8, the whole expression is a radical." },
  { term: "Radicand", def: "the number under the radical sign (the 8 in the cube root of 8). In power form it is the base." },
  { term: "Index", def: "the small number in the notch of the radical that says which root (the 3 in the cube root of 8). For square roots the index 2 is understood and not written. In power form the index becomes the denominator of the exponent." },
  { term: "Rational exponent", def: "an exponent that is a fraction, as in a^(1/n). This lesson's are the unit fractions 1/n; L5 takes up the general form a^(m/n)." },
];

export const C10U05L4_TEACHING = {
  workedExample:
    "Ask: what must 9^(1/2) mean? Step 1: Suppose the power-of-a-power law (L2) is going to keep working for fractional exponents. Then (9^(1/2))^2 must equal 9^((1/2) * 2) = 9^1 = 9. Step 2: So 9^(1/2) is a number whose square is 9. That number is 3. Therefore 9^(1/2) = 3 - and 'the number whose square is 9' is exactly what the square root of 9 means. Step 3: Same argument with thirds: (8^(1/3))^3 must equal 8^1 = 8, and 2^3 = 8, so 8^(1/3) = 2 - the cube root of 8. The definition the laws force: a^(1/n) = the nth root of a. The mapping to memorize is the one the proof labels: the denominator of the exponent is the index of the root. Read it both ways, every time: power form to radical form and radical form to power form.",
  selfExplanation: {
    prompt: "Why must 16^(1/4) mean the fourth root of 16, rather than 16 / 4?",
    choices: [
      "The exponent laws force it: (16^(1/4))^4 must give back 16, and 2^4 = 16, so 16^(1/4) = 2",
      "Fractions in exponents are just a notation for dividing by the denominator",
      "Because a^(1/n) means a divided into n equal parts",
    ],
    answer: "The exponent laws force it: (16^(1/4))^4 must give back 16, and 2^4 = 16, so 16^(1/4) = 2",
  },
  paired: "Evaluate 27^(1/3) -> 3 (the number whose cube is 27)",
  faded:
    "\"32^(1/5): you need a number whose ___ power is 32; since 2^___ = 32, the value is ___\" -> fifth; 5; 2",
};

export const C10U05L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Evaluate 64^(1/3).",
    answer: "4",
    hints: [
      "What question is the exponent 1/3 asking: 'what number, raised to which power, gives 64?'",
      "Denominator 3 means cube root: hunt a small number whose cube is 64.",
      "Try the small cubes in order: 2^3 = 8, 3^3 = 27, 4^3 is the next one to test.",
    ],
    wrongFeedback: "If you divided 64 by 3, the fraction was read as an instruction to divide. 1/3 in an exponent is a root: the denominator names the root, not a divisor.",
  },
  {
    n: 2, type: "short",
    question: "Evaluate (1/16)^(1/2).",
    answer: "1/4",
    hints: [
      "The answer is a fraction - which fraction, squared, gives 1/16?",
      "Root the top and the bottom separately: the square root of 1 is 1; hunt the square root of 16.",
      "4^2 = 16, so the bottom of the answer is 4 - assemble the fraction.",
    ],
    wrongFeedback: "If you got 1/8, you halved 16 - a square root is not a halving. The root must square back to 1/16: check (1/8)^2 = 1/64, not 1/16.",
  },
  {
    n: 3, type: "short",
    question: "Express 5^(1/3) as a radical.",
    answer: "the cube root of 5", accept: ["cube root of 5"],
    hints: [
      "Which part of the exponent becomes the index?",
      "The denominator 3 is the index; the base 5 is the radicand.",
      "Write the radical with 3 in the notch.",
    ],
    wrongFeedback: "If you wrote the square root of 5, the denominator was misread - the denominator is the index, and here it is 3, not the unwritten 2.",
  },
  {
    n: 4, type: "short",
    question: "Express the cube root of -27 as a power, then evaluate it.",
    answer: "(-27)^(1/3) = -3",
    hints: [
      "Radical to power: what exponent corresponds to a cube root?",
      "The power form is (-27)^(1/3); now ask: is a negative allowed here - what is the index's parity?",
      "The index is odd, so hunt a negative cube: (-3)^3 = -27 settles it.",
    ],
    wrongFeedback: "If you answered 'no real value,' the even-index wall was applied to an odd index. Cubing preserves sign, so negative numbers do have cube roots.",
  },
  {
    n: 5, type: "short",
    question: "A square has area 144 cm^2. Write the side length as a power of 144, then evaluate it.",
    answer: "144^(1/2) = 12 cm",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "square",
          sideLabels: ["?", "?", "?", "?"],
          areaLabel: "144 cm²",
        },
      ],
      caption:
        "The square as given: its area is 144 cm², so each side is the number whose square is 144. Write that side as a power of 144 first — the exponent is this lesson's notation for the root — then evaluate it.",
    },
    hints: [
      "Side and area of a square are linked by which operation - and what undoes it?",
      "The side is the square root of 144; in this lesson's notation that is 144 raised to the 1/2.",
      "Hunt the number whose square is 144: 12^2 is the candidate to verify.",
    ],
    wrongFeedback: "If you wrote 72, the area was halved - a root is not a half. The side must square back to the area: 72^2 is not 144, 12^2 = 144.",
  },
  {
    n: 6, type: "short",
    question: "A cube-shaped water tank holds 512 litres, and 1 litre fills a cube 1 dm on edge, so the tank's volume is 512 dm^3. Express the tank's edge length using a rational exponent, then evaluate it.",
    answer: "512^(1/3) = 8 dm",
    hints: [
      "Edge and volume of a cube: which root undoes a cubing?",
      "The edge is the cube root of 512 - in power form, 512 to the one-third.",
      "Hunt the small cubes: 8^3 = 512 is the candidate to verify.",
    ],
    wrongFeedback: "If you used the power 1/2, that undoes a square - volume is built by cubing the edge, so the cube root (power 1/3) is the tool.",
  },
  {
    n: 7, type: "mc",
    question: "What is the value of 81^(1/4)?",
    choices: ["20.25", "4", "3", "9"], answer: "3",
    hints: [
      "Translate before computing: 81^(1/4) asks for which root of 81?",
      "The fourth root: a number whose fourth power is 81.",
      "Test the small candidates: 2^4 = 16, 3^4 is next.",
    ],
    wrongFeedback: "A divided; D stopped at the square root (the square root of 81 is 9, but the exponent says fourths). The denominator of the exponent is the index - here 4.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Sofia evaluates 8^(1/3) by computing 8 / 3, about 2.67. Identify her error and give the correct value, with the reasoning that proves it.",
    answer: "8^(1/3) = 2",
    accept: ["Sofia read the fractional exponent as a division instruction. The exponent 1/3 denotes the cube root: 8^(1/3) = 2, proved by the law that forces the meaning - (8^(1/3))^3 must equal 8, and 2^3 = 8 (while 2.67^3 is about 19, not 8).", "Her error: a fractional exponent is a root, not a division; the correct value is 2"],
    hints: [
      "Apply Sofia's own number as a test: does 2.67 cubed give back 8?",
      "The forcing argument: the true value v must satisfy v^3 = 8. Hunt the small cube that works.",
      "2^3 = 8 exactly - state the value and the failed check for 2.67.",
    ],
    wrongFeedback: "An exponent - whole or fractional - never means 'divide by me.' The denominator of a rational exponent names a root; prove any candidate by raising it back.",
  },
  {
    n: 9, type: "short",
    question: "Exactly one of (-25)^(1/2) and (-125)^(1/3) has a real value. Say which one, evaluate it, and explain the other one's failure in one sentence.",
    answer: "(-125)^(1/3) = -5, since (-5)^3 = -125 and odd indices keep the sign. (-25)^(1/2) has no real value: squaring any real number gives a non-negative result, never -25.",
    accept: ["(-125)^(1/3) = -5; (-25)^(1/2) has no real value", "(-125)^(1/3) = -5; (-25)^(1/2) is not real"],
    hints: [
      "Sort by index parity first: which index is even, which is odd?",
      "The even index on a negative base hits the wall; the odd index proceeds - hunt its cube.",
      "(-5)^3 is the candidate cube to verify for the surviving expression.",
    ],
    wrongFeedback: "If you rejected both, the even-index wall was over-applied; if you accepted both, remember what squaring does to signs: negative * negative = positive, so a square is never negative - but a cube keeps its sign.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A student claims (-36)^(1/2) = -6, arguing: \"(-6)^2 is 36, so -6 is the square root of -36.\" Take the claim apart: state what (-6)^2 actually equals, state the restriction on a in a^(1/n) when n is even, and then evaluate (-27)^(1/3) as the contrasting case.",
    answer: "(-6)^2 = 36; for even n, a >= 0 is required; (-27)^(1/3) = -3",
    accept: ["(-6)^2 = +36, not -36 - squaring erases the sign, so -6 is a square root of +36, and no real number squares to -36 at all. The restriction: for even n, a^(1/n) is real only when a >= 0. In contrast (-27)^(1/3) = -3, because the index 3 is odd and (-3)^3 = -27.", "(-6)^2 = 36; a >= 0 for even n; (-27)^(1/3) = -3"],
    hints: [
      "Check the student's arithmetic before his logic: multiply (-6) * (-6) carefully, watching the signs.",
      "His product is +36 - so his premise hands him a root of the wrong number. Now state the general rule his error illustrates: even index, negative base.",
      "Finish with the contrast: for the cube root of -27 the index is odd - find the number whose cube is -27.",
    ],
    wrongFeedback: "The claim dies at its first step: (-6)^2 = +36. A square root of -36 would need a number whose square is negative, and squaring never produces a negative. The gate requires the restriction stated and the odd-index contrast evaluated.",
  },
];
