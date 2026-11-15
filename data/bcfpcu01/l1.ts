// Lesson BFPCU01 L1 - BC Foundations of Mathematics and Pre-Calculus 10 "arithmetic sequences"
import type { PracticeItem } from "../u04";
import type { BFPCU01LessonData } from "./index";

export const BFPCU01L1_GOAL =
  "I can recognize an arithmetic sequence, find its common difference, write its general term t_n = a + (n - 1)d, and find any term.";

export const BFPCU01L1_VOCAB = [
  { term: "Arithmetic sequence", def: "a sequence in which the difference between consecutive terms is constant: 7, 11, 15, 19 (each term adds 4)." },
  { term: "Common difference (d)", def: "the constant amount added from one term to the next: d = t_2 - t_1. It can be negative: 20, 14, 8 has d = -6." },
  { term: "General term (t_n)", def: "a formula for the nth term: t_n = a + (n - 1)d, where a is the first term. The (n - 1) counts the STEPS from the first term, not the terms." },
  { term: "Term (t_n)", def: "one number in a sequence; t_5 names the 5th term." },
];

export const BFPCU01L1_TEACHING: BFPCU01LessonData["teaching"] = {
  workedExample:
    "For the sequence 7, 11, 15, 19, ... find the general term and the 10th term. Step 1 (common difference): 11 - 7 = 4, 15 - 11 = 4 — constant, so the sequence is arithmetic with d = 4. Step 2 (general term): t_n = a + (n - 1)d = 7 + (n - 1)(4) = 4n + 3. Check it: n = 1 gives 7, n = 2 gives 11, n = 3 gives 15. Correct. Step 3 (10th term): t_10 = 7 + (10 - 1)(4) = 7 + 36 = 43. Say it plainly: the multiplier is (n - 1), because reaching the 10th term takes only 9 steps from the 1st term — you do not step to leave the starting term.",
  selfExplanation: {
    prompt: "Why does t_10 use (10 - 1) x d instead of 10 x d?",
    choices: [
      "Because the first term is reached after 9 steps, not 10",
      "Because 10 x d would be too big",
      "Because sequences always subtract 1",
    ],
    answer: "Because the first term is reached after 9 steps, not 10",
  },
  paired: "Find t_8 for 3, 8, 13, 18, ... -> d = 5, so t_8 = 3 + (8 - 1)(5) = 3 + 35 = 38",
  faded: "\"For 12, 19, 26, ...: d = ___, and t_6 = 12 + (6 - 1) x ___ = ___\" -> 7; 7; 47",
};

export const BFPCU01L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "What is the next term of the arithmetic sequence 5, 9, 13, 17, ...?",
    answer: "21", accept: ["21"],
    hints: [
      "Find the common difference first.",
      "Each term adds 4.",
      "17 + 4 = 21.",
    ],
    wrongFeedback: "The common difference is +4 (9 - 5 = 4), so the next term is 17 + 4 = 21.",
  },
  {
    n: 2, type: "short",
    question: "What is the common difference of 20, 14, 8, 2, ...?",
    answer: "-6", accept: ["-6", "negative 6"],
    hints: [
      "Subtract: second term minus first term.",
      "14 - 20 — watch the sign.",
      "14 - 20 = -6.",
    ],
    wrongFeedback: "d = t_2 - t_1 = 14 - 20 = -6. The sequence decreases, so the common difference is negative.",
  },
  {
    n: 3, type: "short",
    question: "A sequence has first term a = 3 and common difference d = 5. Find t_6.",
    answer: "28", accept: ["28"],
    hints: [
      "Use t_n = a + (n - 1)d with n = 6.",
      "t_6 = 3 + (6 - 1)(5). The steps number 5, not 6.",
      "3 + 25 = 28.",
    ],
    wrongFeedback: "t_6 = 3 + (6 - 1)(5) = 3 + 25 = 28. The multiplier is the number of steps (5), not the term number (6).",
  },
  {
    n: 4, type: "mc",
    question: "Which sequence is arithmetic?",
    choices: ["2, 4, 8, 16, ...", "3, 6, 9, 12, ...", "1, 1, 2, 3, 5, ...", "5, 10, 25, 50, ..."], answer: "3, 6, 9, 12, ...",
    hints: [
      "Check the differences between consecutive terms in each choice.",
      "Doubling (x2) and growing gaps are not constant differences.",
      "Only 3, 6, 9, 12 adds the same amount (+3) every step.",
    ],
    wrongFeedback: "An arithmetic sequence has a CONSTANT difference. 3, 6, 9, 12 adds 3 every time; the others multiply or add growing amounts.",
  },
  {
    n: 5, type: "short",
    question: "Write the general term of 4, 7, 10, 13, ... in the form t_n = (something)n + (something).",
    answer: "t_n = 3n + 1", accept: ["3n + 1", "3n+1", "t_n = 3n+1"],
    hints: [
      "The coefficient of n is the common difference.",
      "d = 3, so t_n = 3n + c. Use n = 1: t_1 = 4 to find c.",
      "3(1) + c = 4 gives c = 1: t_n = 3n + 1.",
    ],
    wrongFeedback: "With d = 3, t_n = 3n + c; t_1 = 4 forces c = 1, so t_n = 3n + 1. (Check: n = 2 gives 7. Correct.)",
  },
  {
    n: 6, type: "short",
    question: "For t_n = 2n + 3, find t_12.",
    answer: "27", accept: ["27"],
    hints: [
      "Substitute n = 12 into the formula.",
      "t_12 = 2(12) + 3.",
      "24 + 3 = 27.",
    ],
    wrongFeedback: "Substitute: t_12 = 2 x 12 + 3 = 27.",
  },
  {
    n: 7, type: "short",
    question: "Find t_5 of the sequence 50, 41, 32, ...",
    answer: "14", accept: ["14"],
    hints: [
      "Find d first: 41 - 50.",
      "d = -9. List the terms: 50, 41, 32, ...",
      "50, 41, 32, 23, 14 — the 5th term is 14.",
    ],
    wrongFeedback: "With d = -9, the terms are 50, 41, 32, 23, 14, so t_5 = 14.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Eli finds t_8 of 6, 10, 14, ... by calculating 6 + 8 x 4 = 38. Find Eli's mistake and give the correct value of t_8.",
    answer: "34", accept: ["34", "Reaching the 8th term takes 7 steps, not 8: 6 + 7 x 4 = 34"],
    hints: [
      "How many steps does it take to get from the 1st term to the 8th term?",
      "From term 1 to term 8 there are 7 gaps. The formula uses (n - 1).",
      "6 + (8 - 1)(4) = 6 + 28 = 34.",
    ],
    wrongFeedback: "Eli used 8 steps, but the 8th term is only 7 steps from the 1st: t_8 = 6 + 7 x 4 = 34. The (n - 1) in the formula is exactly this point.",
  },
  {
    n: 9, type: "short",
    question: "In the sequence 9, 13, 17, ..., which term number has the value 41? (Write the term number, e.g. 'the 9th term' or just 9.)",
    answer: "9", accept: ["the 9th term", "9th", "n = 9"],
    hints: [
      "Write the general term first: a = 9, d = 4.",
      "Solve 9 + (n - 1)(4) = 41.",
      "(n - 1) = 8, so n = 9.",
    ],
    wrongFeedback: "9 + (n - 1)(4) = 41 gives (n - 1) = 8, so n = 9: 41 is the 9th term.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "(a) What is the common difference of 100, 92, 84, ...? (b) Find t_15 of 2, 5, 8, ...",
    answer: "(a) -8 (b) 44", accept: ["-8; 44", "(a) -8 (b) 44"],
    hints: [
      "For (a): subtract consecutive terms. For (b): use a + (n - 1)d.",
      "(a) 92 - 100. (b) a = 2, d = 3, n = 15 — 14 steps.",
      "(a) -8. (b) 2 + 14 x 3 = 44.",
    ],
    wrongFeedback: "Part (a): d = 92 - 100 = -8. Part (b): t_15 = 2 + (15 - 1)(3) = 2 + 42 = 44.",
  },
];
