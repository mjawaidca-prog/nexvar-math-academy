// Lesson ONG6U04 L1 - ON G6 C2.4: solve inequalities that involve two operations
// and whole numbers up to 100, and verify and graph the solutions.
import type { PracticeItem } from "../u04";
import type { ONG6U04LessonData } from "./index";

export const ONG6U04L1_GOAL =
  "I can solve a two-step inequality with whole numbers, check a value to verify it, and graph the solution on a number line.";

export const ONG6U04L1_VOCAB = [
  { term: "Inequality", def: "a statement that compares two expressions using <, >, <= or >= instead of =. It can have many solutions, not just one." },
  { term: "Solution of an inequality", def: "any value of the variable that makes the inequality true. You verify a value by substituting it in and checking." },
  { term: "Inverse operations", def: "operations that undo each other: addition undoes subtraction, and multiplication undoes division. Use them in reverse order to isolate the variable." },
  { term: "Open and closed dots", def: "on a graph, an open dot means the endpoint is NOT included (< or >); a closed (filled) dot means it IS included (<= or >=)." },
];

export const ONG6U04L1_TEACHING: ONG6U04LessonData["teaching"] = {
  workedExample:
    "Solve 2x + 4 < 20. Undo the +4 first: 2x < 16. Undo the x2: x < 8. Verify: try x = 5: 2(5) + 4 = 14, and 14 < 20 is true, so 5 is a solution. Try x = 9: 2(9) + 4 = 22, and 22 < 20 is false, so 9 is not a solution. Graph: an open dot at 8 (8 itself is not included) with an arrow pointing left, because every number less than 8 works. The method works because doing the same inverse operation to both sides keeps the comparison true.",
  selfExplanation: {
    prompt: "Why is the dot at 8 open on the graph of x < 8?",
    choices: [
      "Because 8 is an even number, and even numbers get open dots",
      "Because the graph is drawn pointing left toward the smaller numbers on the line",
      "Because 8 itself does not satisfy the inequality, so it is not included",
    ],
    answer: "Because 8 itself does not satisfy the inequality, so it is not included",
  },
  paired:
    "Solve 3x - 2 <= 13. -> Add 2 to both sides: 3x <= 15. Divide both sides by 3: x <= 5. Check x = 5: 3(5) - 2 = 13, and 13 <= 13 is true, so the endpoint is included and the graph uses a closed dot at 5.",
  faded:
    "Solve 4x + 1 > 17. Subtract 1 from both sides: 4x > ___. Divide both sides by 4: x > ___. -> 16; 4",
  visuals: {
    workedExample: {
      kind: "numberLine",
      min: 0, max: 12, step: 2,
      ray: { from: 8, filled: false, direction: "left", label: "x < 8" },
      caption: "The graph of x < 8: an open dot at 8, with the ray running left through every smaller whole number.",
    },
  },
};

export const ONG6U04L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Solve: 2x + 5 < 17",
    choices: ["x < 6", "x < 11", "x > 6"],
    answer: "x < 6",
    hints: [
      "Undo the +5 first, then undo the x2.",
      "2x < 12, then divide both sides by 2.",
      "x < 6.",
    ],
    wrongFeedback: "Subtract 5 from both sides: 2x < 12. Divide both sides by 2: x < 6. Check x = 0: 5 < 17 is true.",
  },
  {
    n: 2, type: "short",
    question: "Solve: 3x - 4 <= 14",
    answer: "x <= 6", accept: ["x<=6", "x <=6", "<= 6"],
    hints: [
      "Add 4 to both sides first.",
      "3x <= 18, then divide both sides by 3.",
      "x <= 6.",
    ],
    wrongFeedback: "Add 4 to both sides: 3x <= 18. Divide both sides by 3: x <= 6. The endpoint 6 is included because 3(6) - 4 = 14 and 14 <= 14.",
  },
  {
    n: 3, type: "mc",
    question: "Which value is a solution of 4x + 2 > 18?",
    choices: ["3", "4", "5"],
    answer: "5",
    hints: [
      "Substitute each value and check whether the statement is true.",
      "x = 4 gives exactly 18, and 18 > 18 is false.",
      "x = 5 gives 22, and 22 > 18 is true.",
    ],
    wrongFeedback: "Only x = 5 works: 4(5) + 2 = 22 > 18. x = 3 gives 14, which is not greater than 18, and x = 4 gives exactly 18, which is not greater than 18.",
  },
  {
    n: 4, type: "short",
    question: "Solve: 5x + 10 < 60",
    answer: "x < 10", accept: ["x<10", "x <10", "< 10"],
    hints: [
      "Undo the +10 first.",
      "5x < 50, then divide both sides by 5.",
      "x < 10.",
    ],
    wrongFeedback: "Subtract 10 from both sides: 5x < 50. Divide both sides by 5: x < 10.",
  },
  {
    n: 5, type: "mc",
    question: "The number line shows a filled dot at 7 with a ray running to the left. Which inequality does it graph?",
    choices: ["x < 7", "x <= 7", "x >= 7"],
    answer: "x <= 7",
    visual: {
      kind: "numberLine",
      min: 0, max: 12, step: 1,
      ray: { from: 7, filled: true, direction: "left" },
      caption: "A number line from 0 to 12 with a filled dot at 7 and a ray running left from 7.",
    },
    hints: [
      "A filled dot means the endpoint is included.",
      "A ray to the left means values smaller than the endpoint.",
      "Included, and to the left: x <= 7.",
    ],
    wrongFeedback: "A filled dot at 7 means 7 is included, and the ray to the left covers every value less than 7. Together that is x <= 7.",
  },
  {
    n: 6, type: "short",
    question: "Solve: 2x - 7 >= 9",
    answer: "x >= 8", accept: ["x>=8", "x >=8", ">= 8"],
    hints: [
      "Add 7 to both sides first.",
      "2x >= 16, then divide both sides by 2.",
      "x >= 8.",
    ],
    wrongFeedback: "Add 7 to both sides: 2x >= 16. Divide both sides by 2: x >= 8. Check x = 8: 2(8) - 7 = 9, and 9 >= 9 is true.",
  },
  {
    n: 7, type: "mc",
    question: "Solve: 6x + 3 <= 27",
    choices: ["x <= 5", "x <= 4", "x <= 24"],
    answer: "x <= 4",
    hints: [
      "Undo the +3 first.",
      "6x <= 24, then divide both sides by 6.",
      "x <= 4.",
    ],
    wrongFeedback: "Subtract 3 from both sides: 6x <= 24. Divide both sides by 6: x <= 4.",
  },
  {
    n: 8, type: "short",
    question: "Sam says the solution of 3x + 2 < 20 is x < 7. (a) Is Sam right? Answer yes or no. (b) Give the correct solution.",
    answer: "(a) No (b) x < 6", accept: ["no; x < 6", "No - x < 6", "(a) No (b) x<6"],
    gate: true, gateLabel: "Gate - error analysis",
    hints: [
      "Solve it yourself: subtract 2, then divide by 3.",
      "3x < 18, so the boundary is 18 / 3.",
      "(a) No. (b) x < 6. Check the boundary: x = 6 gives exactly 20, which is not less than 20.",
    ],
    wrongFeedback: "Subtract 2 from both sides: 3x < 18. Divide by 3: x < 6. Sam's boundary 7 is wrong - x = 6 already gives 3(6) + 2 = 20, which is not less than 20, so (a) No and (b) x < 6.",
  },
  {
    n: 9, type: "short",
    question: "Solve: 4x - 8 > 20",
    answer: "x > 7", accept: ["x>7", "x >7", "> 7"],
    hints: [
      "Add 8 to both sides first.",
      "4x > 28, then divide both sides by 4.",
      "x > 7.",
    ],
    wrongFeedback: "Add 8 to both sides: 4x > 28. Divide both sides by 4: x > 7.",
  },
  {
    n: 10, type: "short",
    question: "(a) Solve: 2x + 9 <= 25. (b) Is x = 9 a solution? Answer yes or no.",
    answer: "(a) x <= 8 (b) No", accept: ["x <= 8; no", "x<=8, No", "(a) x<=8 (b) No"],
    gate: true, gateLabel: "Gate - must-pass",
    hints: [
      "(a) Subtract 9, then divide by 2. (b) Substitute 9 into the original inequality.",
      "(a) 2x <= 16, so x <= 8. (b) 2(9) + 9 = 27, and 27 <= 25 is false.",
      "(a) x <= 8. (b) No.",
    ],
    wrongFeedback: "(a) Subtract 9 from both sides: 2x <= 16, so x <= 8. (b) Substituting x = 9 gives 27, and 27 <= 25 is false, so 9 is not a solution: No.",
  },
];
