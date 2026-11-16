// Lesson ONG8U04 L1 - ON G8 C1.1 (patterns in real-life contexts; compare
// linear growing and shrinking patterns by rates and initial values), C1.3
// (pattern rules with rational numbers; algebraic representations to solve
// for unknown values) and C1.4 (patterns among rational numbers). One
// coherent lesson: describing pattern terms algebraically.
import type { PracticeItem } from "../u04";
import type { ONG8U04LessonData } from "./index";

export const ONG8U04L1_GOAL =
  "I can describe a pattern with rational numbers using an algebraic expression for the nth term, and use it to find terms, compare patterns, and solve for an unknown term position.";

export const ONG8U04L1_VOCAB = [
  { term: "nth term expression", def: "an algebraic expression in n that gives any term of a pattern directly, such as 3n + 2 for the pattern 5, 8, 11, 14, ... The coefficient of n is the constant rate." },
  { term: "Rational number pattern", def: "a pattern whose terms or rate are fractions or decimals, such as 1/2, 1, 3/2, 2, ... with rate +1/2." },
  { term: "Constant rate (rational)", def: "the fixed change between terms; for shrinking patterns it is negative, such as -0.75 per term." },
  { term: "Solve for n", def: "given a term value, work backwards through the nth term expression to find which position n produces it." },
];

export const ONG8U04L1_TEACHING: ONG8U04LessonData["teaching"] = {
  workedExample:
    "A water tank in Barrie starts with 2 L and fills by 3/2 L each minute. The amounts are: term 1 = 2, term 2 = 7/2, term 3 = 5, term 4 = 13/2, ... The constant rate is +3/2. Build the nth term expression: each term is the start plus the rate applied (n - 1) times, which simplifies to t = (3/2)n + 1/2. Check term 3: (3/2)(3) + 1/2 = 9/2 + 1/2 = 5, correct. Use it to predict term 10: (3/2)(10) + 1/2 = 15 + 1/2 = 31/2 = 15.5 L. Use it backwards: when is t = 11? (3/2)n + 1/2 = 11 gives (3/2)n = 21/2, so n = 7. The expression works because the rate is constant - every step adds exactly the same amount.",
  selfExplanation: {
    prompt: "In the expression t = (3/2)n + 1/2, where does the coefficient 3/2 come from?",
    choices: [
      "It is the first term of the pattern, where it starts",
      "It is the constant rate - the amount added at each step",
      "It is the number of terms in the pattern altogether",
    ],
    answer: "It is the constant rate - the amount added at each step",
  },
  paired:
    "A pattern is 4, 11/2, 7, 17/2, ... (rate +3/2). Write its nth term expression and find term 5. -> t = (3/2)n + 5/2 (check term 1: 3/2 + 5/2 = 4). Term 5 = (3/2)(5) + 5/2 = 15/2 + 5/2 = 20/2 = 10.",
  faded:
    "A shrinking pattern is 12, 9.5, 7, 4.5, ... with rate -2.5. Its nth term expression is t = -2.5n + ___, and term 8 is ___. -> 14.5; -5.5",
};

export const ONG8U04L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "What is the constant rate of the rational pattern 3/4, 3/2, 9/4, 3, ...?",
    choices: ["+1/2", "+3/4", "+3/2"],
    answer: "+3/4",
    hints: [
      "Subtract consecutive terms: 3/2 - 3/4.",
      "3/2 = 6/4, and 6/4 - 3/4 = 3/4.",
      "The rate is +3/4.",
    ],
    wrongFeedback: "Each term is 3/4 more than the one before: 3/2 - 3/4 = 6/4 - 3/4 = 3/4, and 9/4 - 3/2 = 3/4. The constant rate is +3/4.",
  },
  {
    n: 2, type: "short",
    question: "Extend the shrinking decimal pattern: 5.5, 4.8, 4.1, ___",
    answer: "3.4", accept: ["3.4 degrees", "3.4 units"],
    hints: [
      "Find the constant rate: 4.8 - 5.5 = -0.7.",
      "Apply -0.7 one more time.",
      "4.1 - 0.7 = 3.4.",
    ],
    wrongFeedback: "The constant rate is -0.7, so the next term is 4.1 - 0.7 = 3.4.",
  },
  {
    n: 3, type: "short",
    question: "A pattern starts at 2 and has constant rate +3/2, so its nth term is t = (3/2)n + 1/2. What is term 6? Give your answer as a decimal or a fraction.",
    answer: "9.5", accept: ["19/2", "9.5 L", "19/2 L"],
    hints: [
      "Substitute n = 6 into the expression.",
      "(3/2)(6) = 9, then add 1/2.",
      "Term 6 = 9.5 = 19/2.",
    ],
    wrongFeedback: "Substituting n = 6: (3/2)(6) + 1/2 = 9 + 1/2 = 19/2 = 9.5.",
  },
  {
    n: 4, type: "mc",
    question: "Pattern A shrinks with rate -2 per term. Pattern B shrinks with rate -0.5 per term. Which pattern shrinks faster, and why?",
    choices: ["Pattern A, because its terms drop by 2 each time, a bigger drop than 0.5", "Pattern B, because -0.5 is closer to zero", "They shrink at the same speed because both rates are negative"],
    answer: "Pattern A, because its terms drop by 2 each time, a bigger drop than 0.5",
    hints: [
      "Shrinking speed is the size of the drop per term.",
      "Compare the drops: 2 per term versus 0.5 per term.",
      "A drop of 2 is bigger, so Pattern A shrinks faster.",
    ],
    wrongFeedback: "Shrinking speed is the size of the decrease per term. Pattern A drops by 2 each term while Pattern B drops by only 0.5, so Pattern A shrinks faster.",
  },
  {
    n: 5, type: "short",
    question: "Find the missing term in the rational pattern: -1, -1/2, 0, ___, 1",
    answer: "1/2", accept: ["0.5", "one half"],
    hints: [
      "Find the constant rate: -1/2 - (-1) = +1/2.",
      "Apply +1/2 to 0.",
      "0 + 1/2 = 1/2. Check: 1/2 + 1/2 = 1, which matches.",
    ],
    wrongFeedback: "The constant rate is +1/2, so the missing term is 0 + 1/2 = 1/2, and it checks against the last term: 1/2 + 1/2 = 1.",
  },
  {
    n: 6, type: "short",
    question: "A pattern has nth term t = -3n + 20. What is the value of the 4th term?",
    answer: "8", accept: ["8 units", "eight"],
    hints: [
      "Substitute n = 4.",
      "-3(4) + 20 = -12 + 20.",
      "The 4th term is 8.",
    ],
    wrongFeedback: "Substituting n = 4: t = -3(4) + 20 = -12 + 20 = 8.",
  },
  {
    n: 7, type: "mc",
    question: "Which expression gives the nth term of the pattern 10, 8.5, 7, 5.5, ...?",
    choices: ["t = 1.5n + 8.5", "t = -1.5n + 11.5", "t = -1.5n + 10"],
    answer: "t = -1.5n + 11.5",
    hints: [
      "The coefficient of n is the constant rate: 8.5 - 10 = -1.5.",
      "Test n = 1 in each expression - it must give 10.",
      "-1.5(1) + 11.5 = 10, and n = 2 gives 8.5. Both check.",
    ],
    wrongFeedback: "The rate is -1.5, so the coefficient is -1.5. Testing n = 1: -1.5 + 11.5 = 10, the correct first term, and n = 2 gives 8.5. The expression is t = -1.5n + 11.5.",
  },
  {
    n: 8, type: "short",
    question: "(a) What is the constant rate of the pattern 1/3, 2/3, 1, 4/3, ...? (b) What is term 9?",
    answer: "(a) 1/3 (b) 3", accept: ["1/3; 3", "1/3 and 3", "(a) 1/3 (b) 3"],
    gate: true, gateLabel: "Gate - computed value",
    hints: [
      "(a) Subtract consecutive terms. (b) The nth term is (1/3)n - check with term 3.",
      "(a) 2/3 - 1/3 = 1/3. (b) Term 9 = 9 x (1/3).",
      "(a) 1/3. (b) 3.",
    ],
    wrongFeedback: "(a) Each term is 1/3 more than the one before, so the rate is +1/3 and the nth term is (1/3)n. (b) Term 9 = (1/3)(9) = 3.",
  },
  {
    n: 9, type: "short",
    question: "The temperature in Sudbury starts at 6 degrees and drops 0.75 degrees each hour, following t = -0.75n + 6 where n is hours after the start (n = 0 at the start). What is the temperature after 4 hours?",
    answer: "3 degrees", accept: ["3", "3°C", "3 deg"],
    hints: [
      "Substitute n = 4 into the expression.",
      "-0.75(4) = -3, then add 6.",
      "The temperature is 3 degrees.",
    ],
    wrongFeedback: "Substituting n = 4: t = -0.75(4) + 6 = -3 + 6 = 3, so the temperature is 3 degrees.",
  },
  {
    n: 10, type: "short",
    question: "Sofia says term 7 of the pattern 5, 3, 1, -1, ... is -9. (a) Is Sofia right? Answer yes or no. (b) Give the correct term 7.",
    answer: "(a) No (b) -7", accept: ["no; -7", "No - -7", "(a) No (b) -7"],
    gate: true, gateLabel: "Gate - error analysis",
    hints: [
      "The rate is -2, so the nth term is t = -2n + 7. Substitute n = 7.",
      "-2(7) + 7 = -14 + 7.",
      "(a) No. (b) -7.",
    ],
    wrongFeedback: "The pattern has rate -2 and nth term t = -2n + 7. Term 7 = -2(7) + 7 = -7, not -9, so (a) No and (b) -7.",
  },
];
