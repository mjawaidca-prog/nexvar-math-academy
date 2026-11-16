// Lesson ONG4U04 L2 - ON G4 C2.3 "solve inequalities that involve addition
// and subtraction of whole numbers up to 20, and verify and graph the
// solutions."
import type { PracticeItem } from "../u04";
import type { ONG4U04LessonData } from "./index";

export const ONG4U04L2_GOAL =
  "I can solve an inequality that uses addition or subtraction with numbers up to 20, check my solution, and describe how it is graphed on a number line.";

export const ONG4U04L2_VOCAB = [
  { term: "Inequality", def: "a statement that two amounts are not equal, using signs like < (less than), > (greater than), <= (less than or equal to), or >= (greater than or equal to)." },
  { term: "Solution", def: "a value that makes the inequality true. Most inequalities have many solutions, not just one." },
  { term: "Verify", def: "to check a solution by putting it back into the inequality and seeing whether the statement is true." },
  { term: "Open / closed circle", def: "on a number line graph, an open circle means the boundary number is NOT included (< or >); a closed circle means it IS included (<= or >=)." },
];

export const ONG4U04L2_TEACHING: ONG4U04LessonData["teaching"] = {
  workedExample:
    "Solve x + 5 < 12. Undo the +5 by subtracting 5 from both sides: x < 12 - 5, so x < 7. The solutions are all the numbers less than 7: 6, 5, 4, and so on. Verify: try 6 - 6 + 5 = 11, and 11 < 12 is true, so 6 works. Try the boundary 7 - 7 + 5 = 12, and 12 < 12 is false, so 7 is NOT a solution. Graph: on a number line, draw an OPEN circle at 7 (7 is not included) with an arrow pointing LEFT, toward the smaller numbers. Solving an inequality works like solving an equation - do the same thing to both sides - but the answer is a whole set of numbers, and the graph shows that set.",
  selfExplanation: {
    prompt: "For x + 5 < 12, why is 7 not a solution even though 7 + 5 is exactly 12?",
    choices: [
      "Because 7 is an odd number, and odd numbers are never solutions",
      "Because solutions must always be even numbers less than ten",
      "Because 12 is not less than 12 - the statement must be strictly less",
    ],
    answer: "Because 12 is not less than 12 - the statement must be strictly less",
  },
  paired:
    "Solve x - 4 > 9. Add 4 to both sides: x > 13. Verify with 14: 14 - 4 = 10, and 10 > 9 is true. -> x > 13; graph: open circle at 13, arrow pointing right.",
  faded:
    "Solve x + 6 <= 14. Subtract 6 from both sides: x <= ___. Graph: closed circle at that number, arrow pointing left. -> 8",
  visuals: {
    workedExample: {
      kind: "numberLine",
      min: 0,
      max: 14,
      step: 1,
      points: [{ value: 7, label: "7" }],
      ray: { from: 7, filled: false, direction: "left", label: "x < 7" },
      caption: "Graph of x < 7: an open circle at 7 (7 is not included) and an arrow pointing left over all the numbers less than 7.",
    },
  },
};

export const ONG4U04L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Solve: x + 4 < 9",
    choices: ["x < 5", "x > 5", "x < 13"],
    answer: "x < 5",
    hints: [
      "Undo the +4 by subtracting 4 from both sides.",
      "9 - 4 = 5, and the sign stays the same.",
      "x < 5.",
    ],
    wrongFeedback:
      "Subtract 4 from both sides: x < 9 - 4, so x < 5. Adding would give 13, which makes the left side bigger, not smaller.",
  },
  {
    n: 2, type: "short",
    question: "Solve: x - 3 > 6. Write your answer like this: x > ?",
    answer: "x > 9", accept: ["x>9"],
    hints: [
      "Undo the -3 by adding 3 to both sides.",
      "6 + 3 = 9, and the sign stays the same.",
      "x > 9.",
    ],
    wrongFeedback:
      "Add 3 to both sides to undo the subtraction: x > 6 + 3, so x > 9. Check with 10: 10 - 3 = 7, and 7 > 6 is true.",
  },
  {
    n: 3, type: "mc",
    question: "Is 4 a solution of x + 6 < 11?",
    choices: ["Yes", "No"],
    answer: "Yes",
    hints: [
      "Verify: put 4 in place of x and work out the left side.",
      "4 + 6 = 10. Is 10 less than 11?",
      "10 < 11 is true, so yes, 4 is a solution.",
    ],
    wrongFeedback:
      "Verify by substituting: 4 + 6 = 10, and 10 < 11 is a true statement. So yes, 4 is a solution of the inequality.",
  },
  {
    n: 4, type: "short",
    question: "Solve: x + 8 <= 15. Write your answer like this: x <= ?",
    answer: "x <= 7", accept: ["x<=7"],
    hints: [
      "Undo the +8 by subtracting 8 from both sides.",
      "15 - 8 = 7. Keep the <= sign.",
      "x <= 7 - and 7 itself is included because of the 'equal to' part.",
    ],
    wrongFeedback:
      "Subtract 8 from both sides: x <= 15 - 8, so x <= 7. The <= sign means 7 itself also works: 7 + 8 = 15, which is less than or equal to 15.",
  },
  {
    n: 5, type: "mc",
    question: "How is x > 3 graphed on a number line?",
    choices: [
      "An open circle at 3 with an arrow pointing right",
      "A closed circle at 3 with an arrow pointing right",
      "An open circle at 3 with an arrow pointing left",
    ],
    answer: "An open circle at 3 with an arrow pointing right",
    hints: [
      "The sign > means the solutions are bigger than 3, so the arrow goes toward bigger numbers.",
      "3 itself is not a solution (3 is not greater than 3), so the circle is open.",
      "Open circle at 3, arrow pointing right.",
    ],
    wrongFeedback:
      "The solutions of x > 3 are numbers bigger than 3, so the arrow points right. And 3 itself does not work, so the circle at 3 is open, not closed.",
  },
  {
    n: 6, type: "short",
    question: "Solve: x - 5 < 10. Write your answer like this: x < ?",
    answer: "x < 15", accept: ["x<15"],
    hints: [
      "Undo the -5 by adding 5 to both sides.",
      "10 + 5 = 15, and the sign stays the same.",
      "x < 15.",
    ],
    wrongFeedback:
      "Add 5 to both sides: x < 10 + 5, so x < 15. Check with 14: 14 - 5 = 9, and 9 < 10 is true.",
  },
  {
    n: 7, type: "mc",
    question: "Is 9 a solution of x - 2 > 7?",
    choices: ["Yes", "No"],
    answer: "No",
    hints: [
      "Verify: put 9 in place of x.",
      "9 - 2 = 7. Is 7 greater than 7?",
      "7 is not greater than 7 - they are equal. So no.",
    ],
    wrongFeedback:
      "Substituting gives 9 - 2 = 7, and the statement 7 > 7 is false because 7 is equal to 7, not greater. So 9 is not a solution - solutions start at 10.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - value",
    question: "Solve: x + 7 > 18. Write your answer like this: x > ?",
    answer: "x > 11", accept: ["x>11"],
    hints: [
      "Undo the +7 by subtracting 7 from both sides.",
      "18 - 7 = 11, and the sign stays the same.",
      "x > 11.",
    ],
    wrongFeedback:
      "Subtract 7 from both sides: x > 18 - 7, so x > 11. Check with 12: 12 + 7 = 19, and 19 > 18 is true; 11 itself gives exactly 18, which is not greater than 18.",
  },
  {
    n: 9, type: "mc",
    question: "Solve: n - 4 <= 9",
    choices: ["n <= 13", "n <= 5", "n >= 13"],
    answer: "n <= 13",
    hints: [
      "Undo the -4 by adding 4 to both sides.",
      "9 + 4 = 13, and the sign stays <=",
      "n <= 13.",
    ],
    wrongFeedback:
      "Add 4 to both sides: n <= 9 + 4, so n <= 13. Subtracting instead would give 5, which fails the check: 13 - 4 = 9, and 9 <= 9 is true.",
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "Ravi says: '8 is a solution of x + 9 < 17, because 8 + 9 = 17.' Is Ravi correct?",
    choices: [
      "Yes, he is correct",
      "No - 17 is not less than 17, so 8 is not a solution",
    ],
    answer: "No - 17 is not less than 17, so 8 is not a solution",
    hints: [
      "Verify Ravi's value: 8 + 9 = 17. Now check the sign carefully.",
      "The inequality needs the left side to be strictly less than 17.",
      "17 is equal to 17, not less than it - so Ravi is not correct.",
    ],
    wrongFeedback:
      "Ravi's addition is right, but his verdict is wrong: 8 + 9 = 17, and 17 < 17 is false because the two sides are equal. Solutions of x + 9 < 17 must give a sum of 16 or less, so x must be less than 8.",
  },
];
