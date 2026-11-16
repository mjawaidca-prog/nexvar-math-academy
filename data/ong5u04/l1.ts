// Lesson ONG5U04 L1 - ON G5 C2.4 "solve inequalities that involve one
// operation and whole numbers up to 50, and verify and graph the solutions."
import type { PracticeItem } from "../u04";
import type { ONG5U04LessonData } from "./index";

export const ONG5U04L1_GOAL =
  "I can solve an inequality that involves one operation with whole numbers up to 50, verify my solution, and describe how it is graphed on a number line.";

export const ONG5U04L1_VOCAB = [
  { term: "Inequality", def: "a statement that two amounts are not equal, using signs like <, >, <=, or >=." },
  { term: "Boundary number", def: "the number the variable is compared with after solving, like 17 in x > 17. It splits the solutions from the non-solutions." },
  { term: "Verify", def: "to check a value by substituting it into the original inequality and confirming the statement is true." },
  { term: "Ray", def: "the arrow part of an inequality graph on a number line: it starts at the boundary number and runs over all the solutions." },
];

export const ONG5U04L1_TEACHING: ONG5U04LessonData["teaching"] = {
  workedExample:
    "Solve x + 18 > 35. The one operation is +18, so undo it: subtract 18 from both sides. x > 35 - 18, so x > 17. The boundary number is 17. Verify on both sides of the boundary: try 18 (a solution candidate) - 18 + 18 = 36, and 36 > 35 is true, so 18 works. Try 17 itself - 17 + 18 = 35, and 35 > 35 is false, so 17 does NOT work. Graph: open circle at 17 (not included), with a ray pointing right over 18, 19, 20, and so on. The method works for any one operation: undo the operation on both sides, then verify with one value that should work and the boundary value that should not (unless the sign includes 'equal to').",
  selfExplanation: {
    prompt: "When verifying x > 17 for the inequality x + 18 > 35, why do we test 17 itself and not only test 18?",
    choices: [
      "Because 17 is the teacher's favourite number, and favourite numbers must always be tested first in every single inequality problem",
      "Because the boundary test shows whether 17 is included - 17 gives exactly 35, not greater than 35, so it is excluded",
      "Because odd numbers always need special testing whenever one of them appears as the boundary of an inequality",
    ],
    answer: "Because the boundary test shows whether 17 is included - 17 gives exactly 35, not greater than 35, so it is excluded",
  },
  paired:
    "Solve x - 12 < 20. Add 12 to both sides: x < 32. Verify with 31: 31 - 12 = 19, and 19 < 20 is true. -> x < 32; graph: open circle at 32, ray pointing left.",
  faded:
    "Solve 2x <= 28. Divide both sides by 2: x <= ___. Graph: closed circle at that number, ray pointing left. -> 14",
  visuals: {
    workedExample: {
      kind: "numberLine",
      min: 0,
      max: 30,
      step: 5,
      points: [{ value: 17, label: "17" }],
      ray: { from: 17, filled: false, direction: "right", label: "x > 17" },
      caption: "Graph of x > 17: an open circle at 17 (17 is not included) and a ray pointing right over all the numbers greater than 17.",
    },
  },
};

export const ONG5U04L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Solve: x + 14 < 40",
    choices: ["x < 26", "x < 54", "x > 26"],
    answer: "x < 26",
    hints: [
      "Undo the +14 by subtracting 14 from both sides.",
      "40 - 14 = 26, and the sign stays the same.",
      "x < 26.",
    ],
    wrongFeedback:
      "Subtract 14 from both sides: x < 40 - 14, so x < 26. Check with 25: 25 + 14 = 39, and 39 < 40 is true.",
  },
  {
    n: 2, type: "short",
    question: "Solve: x - 19 > 12. Write your answer like this: x > ?",
    answer: "x > 31", accept: ["x>31"],
    hints: [
      "Undo the -19 by adding 19 to both sides.",
      "12 + 19 = 31, and the sign stays the same.",
      "x > 31.",
    ],
    wrongFeedback:
      "Add 19 to both sides: x > 12 + 19, so x > 31. Check with 32: 32 - 19 = 13, and 13 > 12 is true; 31 itself gives exactly 12, which is not greater than 12.",
  },
  {
    n: 3, type: "mc",
    question: "Solve: 3x <= 36",
    choices: ["x <= 12", "x <= 33", "x <= 108"],
    answer: "x <= 12",
    hints: [
      "The operation is multiplying by 3. Undo it by dividing both sides by 3.",
      "36 divided by 3 is 12.",
      "x <= 12.",
    ],
    wrongFeedback:
      "Divide both sides by 3 to undo the multiplication: x <= 36 / 3, so x <= 12. Check: 3 x 12 = 36, and 36 <= 36 is true, so 12 is included.",
  },
  {
    n: 4, type: "short",
    question: "Solve: x/4 > 6. Write your answer like this: x > ?",
    answer: "x > 24", accept: ["x>24"],
    hints: [
      "The operation is dividing by 4. Undo it by multiplying both sides by 4.",
      "6 x 4 = 24, and the sign stays the same.",
      "x > 24.",
    ],
    wrongFeedback:
      "Multiply both sides by 4 to undo the division: x > 6 x 4, so x > 24. Check with 28: 28/4 = 7, and 7 > 6 is true; 24 itself gives exactly 6, which is not greater than 6.",
  },
  {
    n: 5, type: "mc",
    question: "Is 20 a solution of x - 8 >= 12?",
    choices: ["Yes", "No"],
    answer: "Yes",
    hints: [
      "Verify: substitute 20 for x and work out the left side.",
      "20 - 8 = 12. Is 12 greater than or equal to 12?",
      "12 >= 12 is true because of the 'equal to' part - so yes.",
    ],
    wrongFeedback:
      "Substituting gives 20 - 8 = 12, and 12 >= 12 is true: the >= sign includes equality. So yes, 20 is a solution - in fact it is the boundary number.",
  },
  {
    n: 6, type: "mc",
    question: "How is x <= 15 graphed on a number line?",
    choices: [
      "A closed circle at 15 with a ray pointing left",
      "An open circle at 15 with a ray pointing left",
      "A closed circle at 15 with a ray pointing right",
    ],
    answer: "A closed circle at 15 with a ray pointing left",
    hints: [
      "The solutions are 15 and everything smaller, so the ray goes toward smaller numbers.",
      "The <= sign includes 15 itself, so the circle is closed.",
      "Closed circle at 15, ray pointing left.",
    ],
    wrongFeedback:
      "x <= 15 means 15 and all numbers less than 15. The ray points left (smaller numbers), and because 15 itself is included, the circle at 15 is closed.",
  },
  {
    n: 7, type: "short",
    question: "Solve: 5x < 45. Write your answer like this: x < ?",
    answer: "x < 9", accept: ["x<9"],
    hints: [
      "Undo multiplying by 5: divide both sides by 5.",
      "45 divided by 5 is 9.",
      "x < 9.",
    ],
    wrongFeedback:
      "Divide both sides by 5: x < 45 / 5, so x < 9. Check with 8: 5 x 8 = 40, and 40 < 45 is true; 9 itself gives exactly 45, which is not less than 45.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - value",
    question: "Solve: x + 27 > 50. Write your answer like this: x > ?",
    answer: "x > 23", accept: ["x>23"],
    hints: [
      "Undo the +27 by subtracting 27 from both sides.",
      "50 - 27 = 23, and the sign stays the same.",
      "x > 23.",
    ],
    wrongFeedback:
      "Subtract 27 from both sides: x > 50 - 27, so x > 23. Check with 24: 24 + 27 = 51, and 51 > 50 is true; 23 itself gives exactly 50, which is not greater than 50.",
  },
  {
    n: 9, type: "mc",
    question: "Solve: x/3 <= 9",
    choices: ["x <= 27", "x <= 3", "x <= 12"],
    answer: "x <= 27",
    hints: [
      "Undo dividing by 3: multiply both sides by 3.",
      "9 x 3 = 27, and the sign stays <=",
      "x <= 27.",
    ],
    wrongFeedback:
      "Multiply both sides by 3: x <= 9 x 3, so x <= 27. Check: 27/3 = 9, and 9 <= 9 is true, so 27 is included.",
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "Sana says: '10 is a solution of 4x > 40, because 4 x 10 = 40.' Is Sana correct?",
    choices: [
      "Yes, she is correct",
      "No - 40 is not greater than 40, so 10 is not a solution",
    ],
    answer: "No - 40 is not greater than 40, so 10 is not a solution",
    hints: [
      "Verify Sana's value: 4 x 10 = 40. Now read the sign carefully.",
      "The inequality needs a result strictly greater than 40.",
      "40 is equal to 40, not greater - so Sana is not correct. Solutions start at 11.",
    ],
    wrongFeedback:
      "Sana's multiplication is right but her verdict is wrong: 4 x 10 = 40, and 40 > 40 is false because the sides are equal. The solutions of 4x > 40 are x > 10, so the smallest whole-number solution is 11.",
  },
];
