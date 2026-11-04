// Lesson C10U05 L3 - transcribed from curriculum/content/C10U05-exponents.md
import type { PracticeItem } from "../u04";

export const C10U05L3_GOAL =
  "I can explain, from the pattern of powers, why a negative exponent means 'take the reciprocal,' evaluate powers with negative exponents by hand, rewrite expressions using only positive exponents, and explain why the base cannot be 0.";

export const C10U05L3_VOCAB = [
  { term: "Negative exponent", def: "an exponent below zero, as in 2^-3. The minus sign is an instruction about position (move the power to a denominator), not about the sign of the value." },
  { term: "Reciprocal", def: "the flipped fraction: the reciprocal of 3/4 is 4/3, and the reciprocal of 5 (that is, 5/1) is 1/5. A number times its reciprocal is 1." },
  { term: "Positive-exponent form", def: "this unit's canonical dress for a finished simplification: no negative exponents and no zero exponents remain." },
];

export const C10U05L3_TEACHING = {
  workedExample:
    "Write the powers of 2 in a column and keep the L2 step-down rule - each step down divides the value by the base: 2^3 = 8, 2^2 = 4, 2^1 = 2, 2^0 = 1. Next step down: 1 / 2 = 1/2, then 1/4, then 1/8. The pattern leaves no choice: 2^-1 = 1/2, 2^-2 = 1/4, 2^-3 = 1/8. And notice what those are: 1/2 = 1/2^1, 1/4 = 1/2^2, 1/8 = 1/2^3. That is the definition the pattern forces: a^-n = 1/a^n - a negative exponent moves the power into a denominator (equivalently: it takes the reciprocal of a^n). The restriction, explained: a != 0. At base 0 the pattern's engine - divide by the base at each step - is division by zero, and the definition would read 0^-1 = 1/0. There is no value, because division by zero is undefined. And the sign warning, said plainly: the minus on the exponent does not make the value negative. 2^-3 = 1/8, a small positive number. The minus sign is about position, not sign.",
  selfExplanation: {
    prompt: "Why is 2^-3 equal to 1/8 and not to -8?",
    choices: [
      "The pattern of powers steps down by dividing by 2 each time - 1, 1/2, 1/4, 1/8 - so a negative exponent signals the reciprocal; the value stays positive",
      "Negative exponents give small negative numbers, and -8 is close enough to the pattern",
    ],
    answer: "The pattern of powers steps down by dividing by 2 each time - 1, 1/2, 1/4, 1/8 - so a negative exponent signals the reciprocal; the value stays positive",
  },
  paired: "Evaluate 3^-2 -> 1/9 (pattern: 3^0 = 1, step down twice: 1/3, then 1/9; equivalently 1/3^2)",
  faded:
    "\"5^-2 = 1/5^___ = 1/___\" -> 2; 25",
};

export const C10U05L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Evaluate 2^-4.",
    answer: "1/16",
    hints: [
      "What does the minus sign on the exponent instruct - before you compute anything?",
      "Rewrite by the definition: 2^-4 = 1/2^4.",
      "The denominator is a power you know: 2^4 = 16 - assemble the fraction.",
    ],
    wrongFeedback: "If you got -16, the exponent's sign was read as the value's sign. The minus means reciprocal: 1/16, positive.",
  },
  {
    n: 2, type: "short",
    question: "Write 10^-2 as a decimal.",
    answer: "0.01", accept: ["1/100 = 0.01"],
    hints: [
      "First dress it as a fraction: 10^-2 = 1 over what power of 10?",
      "1/10^2 = 1/100.",
      "One hundredth as a decimal has its 1 in the second decimal place.",
    ],
    wrongFeedback: "If you wrote -100 or 0.1, recheck the count: the exponent 2 means the denominator is 10^2 = 100, so the decimal is 0.01, not 0.1.",
  },
  {
    n: 3, type: "short",
    question: "Evaluate (1/5)^-2.",
    answer: "25", accept: ["5^2 = 25"],
    hints: [
      "The base is a fraction less than 1 and the exponent is negative - before computing, predict: will the value be bigger or smaller than 1?",
      "Negative exponent: take the reciprocal of the whole base. The reciprocal of 1/5 is 5.",
      "Now apply the positive exponent: 5^2 is the last step.",
    ],
    wrongFeedback: "If you got 1/25, you kept the base and changed nothing but the exponent's sign. The flip is the point: (1/5)^-2 = 1/(1/25) = 25.",
  },
  {
    n: 4, type: "short",
    question: "Express x^-3 using a positive exponent.",
    answer: "1/x^3",
    hints: [
      "Read the definition backwards: what fraction has x^3 in its denominator and nothing upstairs but 1?",
      "a^-n = 1/a^n with a = x and n = 3.",
      "Write the fraction - that is the whole move.",
    ],
    wrongFeedback: "If you wrote -x^3 or 1/x^-3, the minus was treated as a sign on the value or left in place. Positive-exponent form means the power moves to the denominator with a positive count.",
  },
  {
    n: 5, type: "short",
    question: "A laboratory balance can measure masses as small as 10^-3 grams. Express 10^-3 as a decimal number and as a fraction.",
    answer: "0.001, that is, 1/1000", accept: ["1/1000 = 0.001", "0.001"],
    hints: [
      "Is 10^-3 a big mass or a tiny one? Let that sanity check guide the decimal places.",
      "By the definition, 10^-3 = 1/10^3; the denominator is 1000.",
      "One thousandth as a decimal puts the 1 in the third decimal place.",
    ],
    wrongFeedback: "If you wrote 0.1 or 0.03, count the denominator's zeros: 10^3 = 1000, so the decimal needs three places - 0.001.",
  },
  {
    n: 6, type: "short",
    question: "A photo file is compressed to 2^-2 of its original size. The original file is 64 MB. What is the compressed size?",
    answer: "16 MB", accept: ["16"],
    hints: [
      "\"Compressed to 2^-2 of the original\" - first, what fraction is 2^-2?",
      "2^-2 = 1/2^2 = 1/4, so the new size is one quarter of 64 MB.",
      "One division finishes it: 64 / 4.",
    ],
    wrongFeedback: "If you got -16 MB or 256 MB, the negative exponent misled you - it is a reciprocal, 1/4, and a compressed file must be smaller than the original.",
  },
  {
    n: 7, type: "mc",
    question: "Which expression is equal to 3^-3?",
    choices: ["-27", "-1/27", "1/27", "27"], answer: "1/27",
    hints: [
      "Settle the sign first: can a power of a positive base ever be negative?",
      "The minus instructs a reciprocal: 3^-3 = 1/3^3.",
      "The denominator is 27 - match the option that is positive with 27 downstairs.",
    ],
    wrongFeedback: "A and B both fail the sign test: powers of 3 are positive, whatever the exponent. D forgot the reciprocal. Only C survives both checks.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Jae writes 4^-2 = -16, explaining: \"The exponent is negative, so the answer is negative, and 4^2 = 16.\" Identify both errors and give the correct value.",
    answer: "Error 1: the sign of the exponent does not set the sign of the value - a power of a positive base is always positive. Error 2: a negative exponent means take the reciprocal, which Jae never did. Correct: 4^-2 = 1/4^2 = 1/16.",
    accept: ["4^-2 = 1/16", "Both errors identified; the correct value is 1/16"],
    hints: [
      "Attack the claim with the pattern: step 4^0 = 1 down twice, dividing by 4 each time - can you ever land below zero?",
      "The pattern gives 1/4, then 1/16 - both positive, both fractions. Compare with Jae's -16.",
      "State the correct value as a fraction with denominator 4^2 - and name the two distinct mistakes separately, because the gate requires both.",
    ],
    wrongFeedback: "Jae made two errors, not one: a wrong sign and a missing reciprocal. Fixing only one of them still leaves a wrong answer.",
  },
  {
    n: 9, type: "short",
    question: "Evaluate (3/4)^-2. Give the answer as a fraction in lowest terms.",
    answer: "16/9",
    hints: [
      "What does the negative exponent do to a fractional base before any squaring happens?",
      "The reciprocal of 3/4 is 4/3, and the exponent becomes positive: (4/3)^2.",
      "Square top and bottom separately: 4^2 over 3^2.",
    ],
    wrongFeedback: "If you got 9/16, that is (3/4)^2 - the flip never happened. If you got -16/9, a sign crept in that no step produced.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Simplify (x^-2)^3 * x^4. Give the answer in positive-exponent form, and state the restriction on x, with the reason.",
    answer: "1/x^2, with x != 0",
    accept: ["1/x^2 (x != 0)", "1/x^2 - the restriction is x != 0 because x^-2 means 1/x^2, which is undefined at 0"],
    hints: [
      "Two laws are stacked here - which one acts on the brackets first?",
      "The brackets give x^-6; a product law then combines it with x^4. Track only the exponent arithmetic: (-2 * 3) + 4.",
      "The combined exponent is -2; dress it positively, then ask which value of x the very first definition in this problem forbids.",
    ],
    wrongFeedback: "The exponent trail is (-2)(3) + 4 = -2, landing on x^-2 = 1/x^2. The gate also needs x != 0 with its reason: x^-2 means 1/x^2, and that fraction is undefined at 0.",
  },
];
