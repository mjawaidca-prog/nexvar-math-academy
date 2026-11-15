// Lesson USG8U01 L2 - CCSS 8.EE.C.8b (solving systems by substitution)
import type { PracticeItem } from "../u04";
import type { USG8U01LessonData } from "./index";

export const USG8U01L2_GOAL =
  "I can solve a system of two linear equations by substitution: replace one variable with what it equals, solve, then find the other value.";

export const USG8U01L2_VOCAB = [
  { term: "Substitution", def: "solving a system by replacing a variable in one equation with an equal expression from the other equation - if y = 3x - 1, then wherever y appears you can write 3x - 1." },
  { term: "Isolated variable", def: "a variable alone on one side of an equation, like y = 3x - 1 or x = y + 2. An isolated variable is ready to substitute." },
  { term: "Ordered pair", def: "the solution written as (x, y) - both values together, in that order." },
  { term: "Check", def: "substituting the answer pair into BOTH original equations to confirm both come out true." },
];

export const USG8U01L2_TEACHING: USG8U01LessonData["teaching"] = {
  workedExample:
    "Solve by substitution: y = 3x - 1 and 2x + y = 9. Step 1: the first equation already isolates y - it says y IS 3x - 1. Step 2: substitute into the second equation everywhere y appears: 2x + (3x - 1) = 9. Step 3: solve: 5x - 1 = 9 -> 5x = 10 -> x = 2. Step 4: find y using the isolated equation: y = 3(2) - 1 = 5. Step 5: CHECK in both originals: 2(2) + 5 = 9 - true; y = 3x - 1: 5 = 5 - true. The solution is the ordered pair (2, 5). Substitution works best when one equation already has a variable isolated - then the system collapses into one equation in one variable.",
  selfExplanation: {
    prompt: "Given y = 2x + 3 and x + y = 12, the substitution step replaces y in the second equation. The resulting equation is:",
    choices: ["x + 2x + 3 = 12", "x + y + 3 = 12", "2x + 3 + y = 12"],
    answer: "x + 2x + 3 = 12",
  },
  paired:
    "Solve by substitution: y = x + 1 and 2x + y = 10. -> 2x + (x + 1) = 10 -> 3x = 9 -> x = 3; y = 3 + 1 = 4. Solution: (3, 4).",
  faded:
    "\"y = 5x and 2x + y = 14 -> 2x + ___ = 14 -> 7x = 14 -> x = ___, y = ___.\" -> 5x; 2; 10",
};

export const USG8U01L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Solve by substitution: y = 2x - 2 and x + y = 7. Give the solution as an ordered pair.",
    answer: "(3, 4)", accept: ["(3,4)", "x = 3, y = 4"],
    hints: [
      "Substitute 2x - 2 for y in the second equation.",
      "x + (2x - 2) = 7 gives 3x - 2 = 7, so 3x = 9.",
      "x = 3. Then y = 2(3) - 2.",
    ],
    wrongFeedback: "x + (2x - 2) = 7 -> 3x = 9 -> x = 3; y = 2(3) - 2 = 4. Solution: (3, 4). Check: 3 + 4 = 7.",
  },
  {
    n: 2, type: "short",
    question: "Solve by substitution: y = 4x and 3x + y = 21. Give the solution as an ordered pair.",
    answer: "(3, 12)", accept: ["(3,12)", "x = 3, y = 12"],
    hints: [
      "Substitute 4x for y in the second equation.",
      "3x + 4x = 21 gives 7x = 21.",
      "x = 3. Then y = 4x.",
    ],
    wrongFeedback: "3x + 4x = 21 -> 7x = 21 -> x = 3; y = 4(3) = 12. Solution: (3, 12).",
  },
  {
    n: 3, type: "short",
    question: "Solve by substitution: x = y + 2 and 3x + y = 18. Give the solution as an ordered pair.",
    answer: "(5, 3)", accept: ["(5,3)", "x = 5, y = 3"],
    hints: [
      "This time x is isolated: substitute y + 2 for x.",
      "3(y + 2) + y = 18 gives 4y + 6 = 18.",
      "4y = 12, so y = 3. Then x = y + 2.",
    ],
    wrongFeedback: "3(y + 2) + y = 18 -> 4y + 6 = 18 -> y = 3; x = 3 + 2 = 5. Solution: (5, 3). Check: 3(5) + 3 = 18.",
  },
  {
    n: 4, type: "mc",
    question: "Given y = 2x - 3 and x + y = 9, substituting for y in the second equation gives:",
    choices: ["x + 2x - 3 = 9", "x + 2y - 3 = 9", "2x - 3 = 9", "x + 9 = 2x - 3"],
    answer: "x + 2x - 3 = 9",
    hints: [
      "Replace the letter y with the expression it equals.",
      "Every y in x + y = 9 becomes (2x - 3).",
      "The x that was already there stays.",
    ],
    wrongFeedback: "Replacing y by 2x - 3 in x + y = 9 gives x + 2x - 3 = 9. (Solving it: 3x = 12, x = 4, y = 5.)",
  },
  {
    n: 5, type: "short",
    question: "Solve by substitution: y = -x + 6 and 2x + y = 8. Give the solution as an ordered pair.",
    answer: "(2, 4)", accept: ["(2,4)", "x = 2, y = 4"],
    hints: [
      "Substitute -x + 6 for y.",
      "2x + (-x + 6) = 8 simplifies to x + 6 = 8.",
      "x = 2. Then y = -2 + 6.",
    ],
    wrongFeedback: "2x + (-x + 6) = 8 -> x = 2; y = -2 + 6 = 4. Solution: (2, 4). Check: 2(2) + 4 = 8.",
  },
  {
    n: 6, type: "short",
    question: "Solve by substitution: y = 3x + 2 and 5x - y = 6. Give the solution as an ordered pair.",
    answer: "(4, 14)", accept: ["(4,14)", "x = 4, y = 14"],
    hints: [
      "Substitute 3x + 2 for y in 5x - y = 6.",
      "5x - (3x + 2) = 6 gives 2x - 2 = 6.",
      "2x = 8, so x = 4. Then y = 3(4) + 2.",
    ],
    wrongFeedback: "5x - (3x + 2) = 6 -> 2x - 2 = 6 -> x = 4; y = 3(4) + 2 = 14. Solution: (4, 14). Check: 5(4) - 14 = 6.",
  },
  {
    n: 7, type: "mc",
    question: "Given x = 2y + 1 and 3x + y = 24, the best first step is to:",
    choices: [
      "Add the two equations together",
      "Replace x with 2y + 1 in the second equation",
      "Graph both equations",
      "Replace y with 2y + 1 in the first equation",
    ],
    answer: "Replace x with 2y + 1 in the second equation",
    hints: [
      "Substitution uses an isolated variable.",
      "x is already isolated in the first equation.",
      "Put its expression wherever x appears in the OTHER equation.",
    ],
    wrongFeedback: "x is isolated as x = 2y + 1, so replace x with 2y + 1 in the second equation: 3(2y + 1) + y = 24. (Solving it: 7y + 3 = 24, so y = 3 and x = 7.)",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ali substitutes y = 2x + 3 into x + y = 12 and writes: x + 2x + 3 = 12, so 3x + 3 = 12, so 3x = 15 and x = 5. Find Ali's arithmetic mistake: what are the correct values of x and y?",
    answer: "x = 3 and y = 9",
    accept: ["x = 3, y = 9", "(3, 9)", "3x = 9, so x = 3 and y = 9"],
    hints: [
      "Redo the step 3x + 3 = 12 carefully: to move the + 3, subtract 3 from both sides.",
      "Ali added 3 to 12 instead of subtracting: 12 - 3 is not 15.",
      "3x = 9, so x = 3. Then y = 2(3) + 3.",
    ],
    wrongFeedback:
      "Ali added 3 instead of subtracting it: 3x + 3 = 12 gives 3x = 12 - 3 = 9, so x = 3 (not 5). Then y = 2(3) + 3 = 9. Check in the other equation: 3 + 9 = 12.",
  },
  {
    n: 9, type: "short",
    question: "Solve by substitution: y = x - 5 and 2x + 3y = 10. Give the solution as an ordered pair.",
    answer: "(5, 0)", accept: ["(5,0)", "x = 5, y = 0"],
    hints: [
      "Substitute x - 5 for y.",
      "2x + 3(x - 5) = 10 gives 5x - 15 = 10.",
      "5x = 25, so x = 5. Then y = 5 - 5.",
    ],
    wrongFeedback: "2x + 3(x - 5) = 10 -> 5x = 25 -> x = 5; y = 5 - 5 = 0. Solution: (5, 0). Check: 2(5) + 3(0) = 10.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Solve by substitution: y = 6 - x and 3x + 2y = 18. (a) Find x. (b) Find y.",
    answer: "(a) 6 (b) 0", accept: ["6; 0", "x = 6, y = 0", "(6, 0)"],
    hints: [
      "Substitute 6 - x for y.",
      "3x + 2(6 - x) = 18 gives 3x + 12 - 2x = 18, so x + 12 = 18.",
      "x = 6. Then y = 6 - x.",
    ],
    wrongFeedback:
      "(a) 3x + 2(6 - x) = 18 -> x + 12 = 18 -> x = 6. (b) y = 6 - 6 = 0. Solution: (6, 0). Check: 3(6) + 2(0) = 18.",
  },
];
