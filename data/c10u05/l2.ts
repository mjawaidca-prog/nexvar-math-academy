// Lesson C10U05 L2 - transcribed from curriculum/content/C10U05-exponents.md
import type { PracticeItem } from "../u04";

export const C10U05L2_GOAL =
  "I can raise a power to a power by multiplying exponents, apply a power to every factor of a product or quotient, explain why any nonzero base to the exponent 0 equals 1, and tell these laws apart from the L1 laws.";

export const C10U05L2_VOCAB = [
  { term: "Power of a power", def: "a power used as the base of another power, written (a^m)^n. The brackets say: the whole power a^m is the thing being repeatedly multiplied." },
  { term: "Power of a product", def: "an exponent sitting outside a product, (ab)^m: it applies to every factor inside." },
  { term: "Power of a quotient", def: "an exponent sitting outside a quotient, (a/b)^n: it applies to the numerator and the denominator separately." },
  { term: "Zero exponent", def: "an exponent of 0. Its value is the surprise of this lesson: a^0 = 1 for every a != 0." },
];

export const C10U05L2_TEACHING = {
  workedExample:
    "Simplify (2^3)^2, and evaluate. Step 1: Read the brackets: the base of the outer power is the whole power 2^3. So (2^3)^2 means 2^3 taken as a factor, twice: (2*2*2)(2*2*2). Step 2: Count the factors of 2: two groups of 3, which is 3 * 2 = 6 factors. So (2^3)^2 = 2^6 = 64. Check by values: 2^3 = 8, and 8^2 = 64. The law, stated: to raise a power to a power, keep the base and multiply the exponents - (a^m)^n = a^(mn). Contrast with L1: 2^3 * 2^2 joins two strings (counts add); (2^3)^2 repeats one string (counts multiply). The brackets are the difference. Second example - the zero exponent, by pattern: read the powers of 3 downward: 3^4 = 81, 3^3 = 27, 3^2 = 9, 3^1 = 3. Each step down divides the value by 3. Continue the pattern one more step: 3^0 = 3 / 3 = 1. Same answer from L1: the quotient law gives 3^2 / 3^2 = 3^(2-2) = 3^0, and 3^2 / 3^2 is plainly 1. Two routes, one value: a^0 = 1, for a != 0. At base 0 the pattern collapses - stepping down from 0^1 = 0 would mean dividing by 0 - so 0^0 is given no value at all.",
  selfExplanation: {
    prompt: "Why does (2^3)^2 multiply the exponents while 2^3 * 2^2 adds them?",
    choices: [
      "(2^3)^2 takes the string of 3 factors and repeats it twice: 3 factors, 2 times over, is 3 * 2 factors. In 2^3 * 2^2 the strings sit side by side: 3 factors beside 2 more is 3 + 2",
      "Brackets make the base bigger, so a stronger operation is needed",
    ],
    answer: "(2^3)^2 takes the string of 3 factors and repeats it twice: 3 factors, 2 times over, is 3 * 2 factors. In 2^3 * 2^2 the strings sit side by side: 3 factors beside 2 more is 3 + 2",
  },
  paired: "Simplify (x^2)^5 -> x^10 (five repeats of a 2-factor string: 2 * 5 = 10 factors)",
  faded:
    "\"(3^2)^3 = 3^(2 * ___) = 3^___\" -> 3; 6",
};

export const C10U05L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Simplify (x^3)^4. Leave the answer as a single power.",
    answer: "x^12",
    hints: [
      "What is the base of the outer power - x, or the whole power x^3?",
      "Write it out: (x*x*x)(x*x*x)(x*x*x)(x*x*x) - count the groups and the factors per group.",
      "The count is 3 * 4 factors - one multiplication gives the exponent.",
    ],
    wrongFeedback: "If you wrote x^7, you added - that is the L1 move for two powers side by side. Here one power is repeated, and repetition multiplies the count.",
  },
  {
    n: 2, type: "short",
    question: "Evaluate (2^2)^3.",
    answer: "64", accept: ["2^6 = 64"],
    hints: [
      "Which do you trust more here: simplifying the power first, or evaluating inside first? Either works - pick one and start.",
      "Power-of-a-power route: the exponent becomes 2 * 3. Route two: the inside is worth 4, and the outer exponent is 3.",
      "Both routes land on a power you can finish: 2^6, or 4^3.",
    ],
    wrongFeedback: "If you got 16, you likely did 2^2 = 4 then stopped, or added exponents to get 2^4. The outer 3 must act on the whole inside power.",
  },
  {
    n: 3, type: "short",
    question: "Simplify (5a)^2.",
    answer: "25a^2",
    hints: [
      "What is inside the brackets - one factor or two?",
      "Expand: (5a)(5a) = (5*5)(a*a).",
      "Each pair collapses to a square: 5^2 and a^2 - evaluate the number.",
    ],
    wrongFeedback: "If you wrote 5a^2, the 5 escaped the power. The brackets made 5a a single base, so every factor inside is squared.",
  },
  {
    n: 4, type: "short",
    question: "Evaluate (2/5)^3.",
    answer: "8/125",
    hints: [
      "The base is a fraction - which two numbers does the exponent 3 act on?",
      "Write it as a product: (2/5)(2/5)(2/5); numerators multiply together, denominators multiply together.",
      "The numerator is 2^3 = 8 and the denominator is 5^3 - one cube is left.",
    ],
    wrongFeedback: "If you got 6/15, you multiplied the exponent into each part once (2 * 3 over 5 * 3). An exponent means repeated multiplication, not one multiplication.",
  },
  {
    n: 5, type: "short",
    question: "A cube has edge length 2^2 cm. Find its volume, giving the answer as a single power and as a number of cubic centimetres.",
    answer: "(2^2)^3 = 2^6 = 64 cm^3", accept: ["64 cm^3", "2^6 = 64 cm^3"],
    hints: [
      "Which formula gives a cube's volume from its edge?",
      "Volume = (2^2)^3 - the brackets tell you one power is being raised to another.",
      "Multiply the exponents for the power form; then 2^6 is a doubling chain away: 2^5 = 32, one more double.",
    ],
    wrongFeedback: "If you cubed only the exponent's value or wrote 2^5 by adding, revisit the brackets: the whole edge length 2^2 is raised to the 3rd power.",
  },
  {
    n: 6, type: "short",
    question: "A memory chip holds (2^3)^2 megabytes of data. How many megabytes is that? Give the answer as a single power and as a number.",
    answer: "(2^3)^2 = 2^6 = 64 MB", accept: ["64 MB", "2^6 = 64 MB"],
    hints: [
      "Is (2^3)^2 the same shape as Q5's volume? What does the outer 2 do to the inner power?",
      "Repeat the string: two groups of three factors of 2.",
      "The count is 3 * 2 factors - evaluate 2 to that power.",
    ],
    wrongFeedback: "If you got 2^5 = 32, the exponents were added - but nothing here is being joined side by side; the power 2^3 is being squared.",
  },
  {
    n: 7, type: "mc",
    question: "Which expression is equal to (y^5)^2?",
    choices: ["y^7", "y^10", "y^25", "2y^5"], answer: "y^10",
    hints: [
      "Before the options: how many factors of y are there really - groups * factors per group?",
      "Five factors in each group, two groups.",
      "The total count is one multiplication: match it to an option.",
    ],
    wrongFeedback: "A added the counts as if the powers stood side by side; C powered the exponent itself. Repetition multiplies the count - it does nothing to the exponent but multiply it by the number of repeats.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Marcus simplifies (a^4)^3 and writes a^7, explaining: \"It's powers, so I added the exponents.\" Identify his error and write the correct simplification, with the reason.",
    answer: "Marcus used the product law where the power-of-a-power law belongs. (a^4)^3 means the 4-factor string a^4 repeated 3 times - 4 * 3 = 12 factors - so (a^4)^3 = a^12. Adding is for two powers standing side by side (a^4 * a^3), not for one power raised to another.",
    accept: ["(a^4)^3 = a^12", "He added the exponents instead of multiplying; (a^4)^3 = a^12"],
    hints: [
      "Count what Marcus's answer claims: how many factors of a is a^7? Now count what (a^4)^3 actually contains.",
      "Write (a^4)^3 as a^4 * a^4 * a^4 and use the L1 law on that string.",
      "Three groups of 4 factors - the total count is a multiplication away; write the corrected power.",
    ],
    wrongFeedback: "a^7 counts seven factors. The expression holds three groups of four - twelve. When in doubt, expand: the brackets cannot argue with a count.",
  },
  {
    n: 9, type: "short",
    question: "Evaluate (-3)^0, and explain why 0^0 is not given a value by the rule a^0 = 1.",
    answer: "(-3)^0 = 1. The rule holds only for a != 0: the pattern that produces it steps down by dividing by the base, and the quotient-law route computes a^m / a^m - at base 0 both routes need division by 0, which is undefined, so 0^0 is left without a value.",
    accept: ["1 - 0^0 is undefined because both routes to a^0 = 1 need division by 0 at base 0"],
    hints: [
      "The base here is -3, not 3 - does the sign change the value of a zeroth power?",
      "Run the pattern for any nonzero base: a^1 = a, and stepping down divides by a - so a^0 = 1 whenever the division is legal.",
      "Now try the same step at base 0: the step itself is the problem - name what operation breaks.",
    ],
    wrongFeedback: "If you wrote 0 or -3, the zero exponent is being read as 'multiply by 0' or 'the base itself.' The pattern says every nonzero base lands on 1 - and base 0 is excluded precisely because the pattern cannot reach it.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Simplify (2x^2)^3 / x^4, and state the restriction on x, with the reason.",
    answer: "8x^2, with x != 0",
    accept: ["8x^2 (x != 0)", "8x^2 - the restriction is x != 0 because the simplification divides by x^4, and division by zero is undefined"],
    hints: [
      "Order of attack: which part must be simplified before any division can happen?",
      "The brackets first: the outer 3 lands on the 2 and on x^2 separately - (x^2)^3 is itself a power of a power. You should now hold 8x^6 / x^4.",
      "One quotient law finishes the power; then state which value of x would have made the divisor zero.",
    ],
    wrongFeedback: "Untangle in order: brackets, then division. And the gate needs the restriction with its reason - dividing by x^4 is only legal when x != 0.",
  },
];
