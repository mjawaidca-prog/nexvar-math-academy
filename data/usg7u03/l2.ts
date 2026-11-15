// Lesson USG7U03 L2 - CCSS 7.EE.B.4b (solving inequalities from word problems)
// Scope note: the workbook (band3-notes.md) records 7.EE.B.4b as a partial gap -
// the code was cited for equations, but no lesson SOLVED an inequality. This
// lesson uses the standard's own form (px + q > r, p positive); the
// negative-coefficient sign-flip is Algebra I depth (HSA-REI.B.3) and is not
// graded here.
import type { PracticeItem } from "../u04";
import type { USG7U03LessonData } from "./index";

export const USG7U03L2_GOAL =
  "I can write an inequality of the form px + q > r from a word problem, solve it, and graph its solution set on a number line.";

export const USG7U03L2_VOCAB = [
  { term: "Inequality", def: "a statement comparing two expressions with <, >, <=, or >= - like 6n + 14 <= 50." },
  { term: "Solution set", def: "all values that make an inequality true. For n <= 6 it is every number up to and including 6 - graphed as a shaded part of the number line." },
  { term: "At least", def: "greater than or equal to (>=). 'At least 80 points' means 80 points or more: p >= 80." },
  { term: "At most", def: "less than or equal to (<=). 'At most $50' means $50 or less." },
];

export const USG7U03L2_TEACHING: USG7U03LessonData["teaching"] = {
  workedExample:
    "A student has $50. She buys a $14 book, then wants notebooks at $6 each. How many notebooks can she buy without going over $50? Step 1 (model): 14 + 6n <= 50, where n is the number of notebooks. Step 2 (solve like an equation): subtract 14: 6n <= 36. Divide by 6: n <= 6. Step 3 (graph the solution set): a CLOSED circle at 6 (6 itself is allowed, because the sign is <=), shaded to the left. Step 4 (check in context): n counts notebooks, so the real answers are whole numbers 0, 1, 2, ..., 6 - at most 6 notebooks. Graphing rules: use a closed circle for <= and >= (the endpoint is included), an open circle for < and > (it is not).",
  selfExplanation: {
    prompt: "Which inequality matches 'a number times 4, plus 3, is at least 19'?",
    choices: ["4x + 3 < 19", "4x + 3 >= 19", "4x + 3 > 19"],
    answer: "4x + 3 >= 19",
  },
  paired:
    "Solve and describe the graph: 5x + 2 < 22. -> 5x < 20, so x < 4. Graph: open circle at 4, shaded to the left.",
  faded:
    "\"2x + 7 >= 15 -> 2x >= ___ -> x >= ___. The graph has a ___ circle at ___.\" -> 8; 4; closed; 4",
};

export const USG7U03L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Solve the inequality: 3x + 5 > 20.",
    answer: "x > 5", accept: ["x>5"],
    hints: [
      "Work like an equation: first undo the + 5.",
      "3x > 15. Now divide by 3.",
      "x > ?",
    ],
    wrongFeedback: "3x + 5 > 20 -> 3x > 15 -> x > 5.",
  },
  {
    n: 2, type: "short",
    question: "Solve the inequality: 4n - 3 <= 25.",
    answer: "n <= 7", accept: ["n<=7"],
    hints: [
      "First undo the - 3 by adding 3 to both sides.",
      "4n <= 28. Now divide by 4.",
      "n <= ?",
    ],
    wrongFeedback: "4n - 3 <= 25 -> 4n <= 28 -> n <= 7.",
  },
  {
    n: 3, type: "mc",
    question: "Which description matches the graph of x >= 3?",
    choices: [
      "Open circle at 3, shading to the right",
      "Closed circle at 3, shading to the right",
      "Closed circle at 3, shading to the left",
      "Open circle at 3, shading to the left",
    ],
    answer: "Closed circle at 3, shading to the right",
    hints: [
      "The sign >= includes 3 itself - which circle does that need?",
      "Values greater than 3 lie to the right of 3.",
      "Included endpoint + shading toward bigger numbers.",
    ],
    wrongFeedback: "x >= 3 includes 3 (closed circle) and all numbers greater than 3 (shading to the right).",
  },
  {
    n: 4, type: "short",
    question: "Write an inequality for: 'You must score at least 80 points (p) to pass.'",
    answer: "p >= 80", accept: ["p>=80"],
    hints: [
      "'At least' means the value or anything above it.",
      "At least is the >= sign.",
      "p, then >=, then 80.",
    ],
    wrongFeedback: "'At least 80' means 80 or more: p >= 80.",
  },
  {
    n: 5, type: "short",
    question: "A taxi charges a $3 pickup fee plus $2 per mile. You have $25. Write and solve an inequality for the number of miles m you can ride.",
    answer: "m <= 11", accept: ["m<=11", "3 + 2m <= 25, so m <= 11", "11 miles or fewer"],
    hints: [
      "Cost = 3 + 2m, and it must stay at or under 25.",
      "3 + 2m <= 25. Subtract 3, then divide by 2.",
      "2m <= 22, so m <= ?",
    ],
    wrongFeedback: "3 + 2m <= 25 -> 2m <= 22 -> m <= 11. You can ride at most 11 miles.",
  },
  {
    n: 6, type: "mc",
    question: "Which value belongs to the solution set of 2x > 10?",
    choices: ["x = 5", "x = 4", "x = 6", "x = 0"], answer: "x = 6",
    hints: [
      "Solve first: 2x > 10 means x > 5.",
      "The solution set is all numbers greater than 5.",
      "Only one choice is greater than 5.",
    ],
    wrongFeedback: "2x > 10 gives x > 5, so only x = 6 qualifies. (x = 5 gives 2x = 10, which is not greater than 10.)",
  },
  {
    n: 7, type: "short",
    question: "Solve the inequality: 6 + 3x < 30.",
    answer: "x < 8", accept: ["x<8"],
    hints: [
      "Undo the + 6 first.",
      "3x < 24. Divide by 3.",
      "x < ?",
    ],
    wrongFeedback: "6 + 3x < 30 -> 3x < 24 -> x < 8.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "For 2x + 4 >= 18, Priya writes x >= 11, saying: \"I added 4 to 18, then divided by 2.\" Find Priya's mistake: what is the correct solution?",
    answer: "x >= 7", accept: ["x>=7", "subtract 4 first: x >= 7"],
    hints: [
      "To undo '+ 4' you subtract 4 - Priya did the opposite operation.",
      "2x >= 18 - 4 = 14.",
      "Divide 14 by 2.",
    ],
    wrongFeedback:
      "Priya added 4 instead of subtracting it. Correct: 2x + 4 >= 18 -> 2x >= 14 -> x >= 7. (Check her answer: x = 11 gives 26 >= 18, true but not the boundary - the boundary is where 2x + 4 = 18, at x = 7.)",
  },
  {
    n: 9, type: "short",
    question: "Each of x buses holds 40 students. At least 500 students must be transported. How many buses are needed? (Your answer must be a whole number of buses.)",
    answer: "13 buses", accept: ["13", "x >= 13"],
    hints: [
      "Model: 40x >= 500. Solve for x.",
      "x >= 12.5. But half a bus cannot be ordered.",
      "Round UP to the next whole number of buses.",
    ],
    wrongFeedback: "40x >= 500 gives x >= 12.5. Since buses come whole, 12 buses (480 students) are not enough - 13 buses are needed.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Solve the inequality: 5x - 10 > 40. (b) Is x = 10 a solution? Answer yes or no.",
    answer: "(a) x > 10 (b) No", accept: ["x > 10; no", "x>10; no", "(a) x > 10. (b) No - 10 is not greater than 10."],
    hints: [
      "For (a): add 10 to both sides, then divide by 5.",
      "5x > 50, so x > ?",
      "For (b): the sign is strict (>) - the boundary itself is excluded.",
    ],
    wrongFeedback:
      "(a) 5x - 10 > 40 -> 5x > 50 -> x > 10. (b) No: x = 10 gives 5(10) - 10 = 40, which is not greater than 40. The boundary is excluded by the strict > sign.",
  },
];
