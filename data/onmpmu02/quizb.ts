// Quiz B - parallel retake form
// ON MPM2D Quadratic Relations II (A2.3-A4.2).
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ONMPMU02_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "If x = -4 is a zero of a quadratic, then one of its factors is...",
    choices: ["(x + 4)", "(x - 4)", "(x - 0)"],
    answer: "(x + 4)",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "What are the zeros of y = (x + 5)(x - 3)? Give both values.",
    answer: "-5 and 3", accept: ["-5, 3", "3 and -5"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Write y = x^2 - 8x + 3 in vertex form by completing the square.",
    answer: "y = (x - 4)^2 - 13", accept: ["y=(x-4)^2-13", "(x - 4)^2 - 13"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Solve x^2 + 5x - 14 = 0 using the quadratic formula. Give both solutions.",
    answer: "2 and -7", accept: ["2, -7", "-7 and 2"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "What is the minimum value of y = (x + 1)^2 - 6?",
    answer: "-6", accept: ["-6"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "A quadratic equation has discriminant 0. Its roots are...",
    choices: ["One repeated real root", "Two different real roots", "Non-real roots"],
    answer: "One repeated real root",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A parabola has vertex (-1, 3) and passes through (0, 2). Its equation is y = a(x + 1)^2 + 3. Find a.",
    answer: "-1", accept: ["-1", "a = -1"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Lee says the zeros of y = (x - 4)(x - 4) are 4 and -4. (a) Is he right? Answer yes or no. (b) What are the correct zeros?",
    answer: "(a) No (b) 4 only (repeated root)",
    accept: ["No; 4", "(a) No (b) 4", "no - just 4", "No; 4 and 4"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A ball has height h = -5t^2 + 25t metres after t seconds. What is its height after 2 seconds?",
    answer: "30 m", accept: ["30", "30 metres"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A rectangular pen has area A = x(24 - x) square metres, where x is its width in metres. (a) What width gives the greatest area? (b) What is the greatest area?",
    answer: "(a) 12 m (b) 144",
    accept: ["12 m; 144", "(a) 12 (b) 144", "12 metres and 144 square metres"],
    hints: ["", "", ""],
  },
];
