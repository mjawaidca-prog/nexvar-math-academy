// Lesson C10U07 L5 - transcribed from curriculum/content/C10U07-linear-relations-functions.md
import type { PracticeItem } from "../u04";

export const C10U07L5_GOAL =
  "I can name the independent and dependent variables in a context, test whether a relation is linear from a table, a set of pairs, a graph description, or an equation, and convert one linear relation among all five representations.";

export const C10U07L5_VOCAB = [
  { term: "Independent variable", def: "the input quantity; the one that is chosen or that drives the situation (plotted on the horizontal axis)." },
  { term: "Dependent variable", def: "the output quantity; its value depends on the independent variable (plotted on the vertical axis)." },
  { term: "Linear relation", def: "a relation whose graph is a straight line; equivalently, one with a constant rate of change." },
  { term: "Constant rate of change", def: "equal steps in the input always produce equal steps in the output (constant first differences in a table)." },
];

export const C10U07L5_TEACHING = {
  workedExample:
    "A gym charges a $40 sign-up fee plus $15 per month. Words: total cost depends on the number of months. Independent variable: months (m). Dependent variable: total cost (C) - it depends on m. Equation: C = 15m + 40. Table: m = 0, 1, 2, 3 -> C = 40, 55, 70, 85. Ordered pairs: (0, 40), (1, 55), (2, 70), (3, 85). Graph: a straight line through those points, starting at (0, 40) and climbing 15 per step. The five views are the SAME relation. In the table, first differences are constant (55 - 40 = 15, 70 - 55 = 15, 85 - 70 = 15) - that constant difference IS the slope, and it is what makes the relation linear.",
  selfExplanation: {
    prompt: "The dependent variable is the cost because...",
    choices: [
      "The cost's value depends on how many months are chosen; months can be picked freely",
      "Cost is written second in the equation",
    ],
    answer: "The cost's value depends on how many months are chosen; months can be picked freely",
  },
  paired:
    "A relation is given by the pairs (0, 5), (1, 8), (2, 11), (3, 14). Write its equation. -> First differences are 3, and at x = 0 the value is 5: y = 3x + 5",
  faded:
    "\"Words: 'start at 90, decrease by 6 each step.' Table first row x = 0: y = ___; the equation is y = ___.\" -> 90; y = -6x + 90",
};

export const C10U07L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A banquet hall charges $200 plus $25 per guest. The total cost is C dollars for g guests. Identify the independent and dependent variables.",
    answer: "Independent: g (number of guests - chosen first). Dependent: C (total cost - it depends on g).",
    accept: ["Independent g; dependent C", "g is independent, C is dependent"],
    hints: [
      "Which quantity is decided first, and which one is calculated from it?",
      "The hall's bill is computed FROM the guest count.",
      "Independent g; dependent C.",
    ],
  },
  {
    n: 2, type: "short",
    question: "The table x = 0, 1, 2, 3 / y = 7, 10, 13, 16: is the relation linear? If so, give its equation.",
    answer: "Linear - first differences are constantly 3. Equation: y = 3x + 7.",
    accept: ["Yes, linear; y = 3x + 7", "y = 3x + 7"],
    hints: [
      "Compute the first differences of y.",
      "10 - 7 = 3, 13 - 10 = 3, 16 - 13 = 3 - constant, so linear; the difference is the slope, and the value at x = 0 is the starting value.",
      "y = 3x + 7.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "Which equation does NOT represent a linear relation?",
    choices: ["y = 4x - 1", "y = x^2 + 2", "2x + 3y = 6", "y = -x"],
    answer: "y = x^2 + 2",
    hints: [
      "A linear equation has x and y each to the first power, with no variable products or powers.",
      "In the second option, x is squared. The third is linear once rearranged (y = -2/3 x + 2).",
      "y = x^2 + 2.",
    ],
  },
  {
    n: 4, type: "short",
    question: "Do the ordered pairs (1, 3), (2, 5), (3, 8), (4, 11) represent a linear relation? Explain.",
    answer: "No - first differences are 2, 3, 3, which are not constant.",
    accept: ["No - differences are not constant", "No"],
    hints: [
      "For pairs, the test is the differences between consecutive outputs.",
      "5 - 3 = 2; 8 - 5 = 3; 11 - 8 = 3.",
      "Differences not constant -> not linear.",
    ],
  },
  {
    n: 5, type: "short",
    question: "The words say: \"Start at 5 and decrease by 2 at each step.\" Which table matches - Table 1: x = 0, 1, 2, 3 / y = 5, 3, 1, -1, or Table 2: x = 0, 1, 2, 3 / y = 5, 7, 9, 11? Also give the equation.",
    answer: "Table 1 (constant difference -2, starting value 5). Equation: y = -2x + 5.",
    accept: ["Table 1; y = -2x + 5", "Table 1"],
    hints: [
      "\"Decrease by 2\" means the first differences are -2; check both tables.",
      "Table 1 differences: -2, -2, -2. Table 2 increases.",
      "Table 1; y = -2x + 5.",
    ],
  },
  {
    n: 6, type: "mc",
    question: "Which set of points lies on a straight line?",
    choices: ["(0, 0), (1, 1), (2, 4), (3, 9)", "(0, 2), (1, 5), (2, 8), (3, 11)", "(0, 1), (1, 2), (2, 4), (3, 8)", "(0, 3), (1, 6), (2, 8), (3, 9)"],
    answer: "(0, 2), (1, 5), (2, 8), (3, 11)",
    hints: [
      "Check first differences in each set.",
      "First set: 1, 3, 5. Third: 1, 2, 4. Fourth: 3, 2, 1. Only the second is constant: 3, 3, 3.",
      "(0, 2), (1, 5), (2, 8), (3, 11).",
    ],
  },
  {
    n: 7, type: "short",
    question: "A gym charges a $40 sign-up fee and $15 per month. Write the equation for total cost C after m months, and give the table for m = 0, 1, 2, 3.",
    answer: "C = 15m + 40. Table: (0, 40), (1, 55), (2, 70), (3, 85).",
    accept: ["C = 15m + 40; (0, 40), (1, 55), (2, 70), (3, 85)", "C = 15m + 40"],
    hints: [
      "The monthly charge multiplies m; the fee is the starting value (at m = 0).",
      "C = 15m + 40. At m = 1: 55; m = 2: 70; m = 3: 85.",
      "C = 15m + 40 with values 40, 55, 70, 85.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Noah says the table x = 1, 2, 3, 4 / y = 3, 6, 12, 24 is linear \"because y keeps increasing.\" Find and correct his error.",
    answer: "Increasing is not the test - constant rate of change is. The first differences are 3, 6, 12 - not constant (the outputs are doubling). The relation is NOT linear.",
    accept: ["Not linear - first differences 3, 6, 12 are not constant", "Noah is wrong; it is not linear"],
    hints: [
      "What is the actual test for a table to be linear?",
      "Differences: 6 - 3 = 3, 12 - 6 = 6, 24 - 12 = 12 - each difference is different.",
      "Not constant -> not linear, however steadily it increases.",
    ],
  },
  {
    n: 9, type: "short",
    question: "Convert the equation y = -x + 6 into ordered pairs for x = 0, 2, 4.",
    answer: "(0, 6), (2, 4), (4, 2).",
    accept: ["(0, 6), (2, 4), (4, 2)", "0,6; 2,4; 4,2"],
    hints: [
      "Substitute each x into the equation.",
      "x = 0 -> y = 6; x = 2 -> y = 4; x = 4 -> y = 2.",
      "(0, 6), (2, 4), (4, 2).",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A tank starts with 90 L and drains 6 L per minute. Which of these represent THIS relation? (i) Table t = 0, 5, 10 -> V = 90, 60, 30. (ii) V = 90 - 6t. (iii) A graph (described) through (0, 90) and (15, 0). (iv) Table t = 0, 5, 10 -> V = 90, 84, 78.",
    answer: "(i), (ii) and (iii). (i) loses 30 L in 5 min = 6 L/min, starting at 90. (ii) matches the words exactly. (iii) at t = 15: 90 - 6(15) = 0 - same line. (iv) loses only 6 L in 5 minutes (1.2 L/min) - a different relation.",
    accept: ["(i), (ii) and (iii)", "i, ii, iii", "(i), (ii), (iii)"],
    hints: [
      "The target relation has starting value 90 and rate -6 per minute; test each candidate against both facts.",
      "(iv) starts at 90 but drops 90 -> 84 in 5 min - that's a rate of -6 per 5 minutes, not per minute.",
      "(i), (ii), (iii) match; (iv) does not.",
    ],
  },
];
