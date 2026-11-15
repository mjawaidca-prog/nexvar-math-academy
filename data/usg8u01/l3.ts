// Lesson USG8U01 L3 - CCSS 8.EE.C.8b (solving systems by elimination;
// recognizing no-solution and infinitely-many systems algebraically)
import type { PracticeItem } from "../u04";
import type { USG8U01LessonData } from "./index";

export const USG8U01L3_GOAL =
  "I can solve a system by elimination - adding or subtracting the equations to cancel a variable - and recognize systems with no solution or infinitely many solutions.";

export const USG8U01L3_VOCAB = [
  { term: "Elimination", def: "solving a system by adding or subtracting the equations so one variable cancels: adding 3x + 2y = 16 and 3x - 2y = 8 cancels y." },
  { term: "Opposite coefficients", def: "coefficients that are negatives of each other, like +2y and -2y. Adding the equations eliminates that variable." },
  { term: "No solution", def: "the system has no answer pair: elimination leads to a false statement like 0 = 4. The graphs are parallel lines." },
  { term: "Infinitely many solutions", def: "every pair on the line works: elimination leads to a true statement like 0 = 0. The two equations graph as the same line." },
];

export const USG8U01L3_TEACHING: USG8U01LessonData["teaching"] = {
  workedExample:
    "Solve by elimination: 3x + 2y = 16 and 3x - 2y = 8. The y-coefficients are opposites (+2y and -2y), so ADD the equations: (3x + 2y) + (3x - 2y) = 16 + 8 -> 6x = 24 -> x = 4. Substitute back: 3(4) + 2y = 16 -> 2y = 4 -> y = 2. Solution: (4, 2). Check in the second: 3(4) - 2(2) = 8 - true. Two special outcomes to recognize: (1) x + y = 5 and x + y = 9 - subtracting gives 0 = -4, a FALSE statement: no solution (parallel lines, same left side, different totals). (2) 2x + 2y = 10 and x + y = 5 - the first equation is just double the second; elimination gives 0 = 0, a TRUE statement: infinitely many solutions (the same line twice).",
  selfExplanation: {
    prompt: "For the system 5x + 3y = 20 and 5x - 3y = 10, adding the equations eliminates:",
    choices: ["x", "y", "both variables"],
    answer: "y",
  },
  paired:
    "Solve by elimination: x + 4y = 11 and x - 4y = 3. -> The y terms are opposites, so add: 2x = 14 -> x = 7. Then 7 + 4y = 11 -> y = 1. Solution: (7, 1). Check: 7 - 4(1) = 3.",
  faded:
    "\"4x + y = 15 and 4x - y = 9: add to eliminate ___. 8x = ___ -> x = ___.\" -> y; 24; 3",
};

export const USG8U01L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Solve by elimination: x + y = 11 and x - y = 3. Give the solution as an ordered pair.",
    answer: "(7, 4)", accept: ["(7,4)", "x = 7, y = 4"],
    hints: [
      "The y terms are opposites: add the equations.",
      "2x = 14, so x = 7.",
      "Put x = 7 into x + y = 11 to find y.",
    ],
    wrongFeedback: "Adding gives 2x = 14, so x = 7; then 7 + y = 11 gives y = 4. Solution: (7, 4).",
  },
  {
    n: 2, type: "short",
    question: "Solve: 2x + y = 12 and 2x + 3y = 20. Give the solution as an ordered pair.",
    answer: "(4, 4)", accept: ["(4,4)", "x = 4, y = 4"],
    hints: [
      "The x terms match: subtract the first equation from the second to eliminate x.",
      "(2x + 3y) - (2x + y) = 20 - 12 gives 2y = 8.",
      "y = 4. Then 2x + 4 = 12.",
    ],
    wrongFeedback: "Subtracting eliminates x: 2y = 8, so y = 4; then 2x + 4 = 12 gives x = 4. Solution: (4, 4).",
  },
  {
    n: 3, type: "mc",
    question: "For the system 4x + 2y = 10 and 4x - 2y = 6, adding the equations eliminates:",
    choices: ["x", "y", "both x and y", "neither variable"], answer: "y",
    hints: [
      "Look at the coefficients of each variable in the two equations.",
      "+2y and -2y are opposites - what happens when you add them?",
      "The x terms are both +4x, so they add rather than cancel.",
    ],
    wrongFeedback: "The y-coefficients are opposites (+2 and -2), so adding eliminates y and leaves 8x = 16. (The solution is (2, 1).)",
  },
  {
    n: 4, type: "short",
    question: "Solve by elimination: 3x + 4y = 24 and 3x - 4y = 0. Give the solution as an ordered pair.",
    answer: "(4, 3)", accept: ["(4,3)", "x = 4, y = 3"],
    hints: [
      "The y terms are opposites: add.",
      "6x = 24, so x = 4.",
      "Put x = 4 into 3x - 4y = 0: 12 - 4y = 0.",
    ],
    wrongFeedback: "Adding gives 6x = 24, so x = 4; then 12 - 4y = 0 gives y = 3. Solution: (4, 3). Check: 3(4) + 4(3) = 24.",
  },
  {
    n: 5, type: "short",
    question: "How many solutions does this system have: y = 2x + 1 and 2y = 4x + 2? Answer: none, one, or infinitely many.",
    answer: "Infinitely many", accept: ["infinitely many solutions", "infinite"],
    hints: [
      "Rewrite the second equation: divide 2y = 4x + 2 by 2.",
      "It becomes y = 2x + 1 - the same as the first equation.",
      "Same line twice means every point on it works.",
    ],
    wrongFeedback: "2y = 4x + 2 is the first equation doubled - the same line. Every point on the line is a solution: infinitely many.",
  },
  {
    n: 6, type: "short",
    question: "How many solutions does this system have: x - y = 4 and x - y = 1? Answer: none, one, or infinitely many.",
    answer: "None", accept: ["no solution", "0", "no solutions"],
    hints: [
      "Can x - y equal 4 and 1 at the same time?",
      "The left sides are identical but the right sides differ.",
      "The graphs are parallel lines with the same form - they never meet.",
    ],
    wrongFeedback: "x - y cannot equal both 4 and 1, so there is no solution. The lines are parallel and never intersect.",
  },
  {
    n: 7, type: "short",
    question: "Solve: x + y = 7 and 2x + 3y = 17. Give the solution as an ordered pair. (Hint: multiply the first equation by 2, then subtract.)",
    answer: "(4, 3)", accept: ["(4,3)", "x = 4, y = 3"],
    hints: [
      "Doubling the first equation gives 2x + 2y = 14.",
      "Subtract that from 2x + 3y = 17: the x terms cancel, leaving y.",
      "y = 3. Then x + 3 = 7.",
    ],
    wrongFeedback: "2x + 3y = 17 minus 2(x + y) = 14 gives y = 3; then x = 7 - 3 = 4. Solution: (4, 3). Check: 2(4) + 3(3) = 17.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A system lists the SAME equation twice: 5x + 2y = 20 and 5x + 2y = 20. Ben says it has no solution 'because there is nothing new in the second equation.' Find Ben's mistake: how many solutions does the system really have?",
    answer: "Infinitely many", accept: ["infinitely many solutions", "infinite - every point on the line 5x + 2y = 20"],
    hints: [
      "No solution means the equations CONTRADICT each other. Do these?",
      "Any (x, y) with 5x + 2y = 20 satisfies the first equation. Does it satisfy the second?",
      "The graphs are the same line - how many points are shared?",
    ],
    wrongFeedback:
      "The equations do not contradict each other - they are identical. Every point on the line 5x + 2y = 20 satisfies both, so there are infinitely many solutions. (No solution is when the same left side has two different totals, like 5x + 2y = 20 and 5x + 2y = 24.)",
  },
  {
    n: 9, type: "short",
    question: "Solve by elimination: 6x + 5y = 40 and 6x - 5y = 20. Give the solution as an ordered pair.",
    answer: "(5, 2)", accept: ["(5,2)", "x = 5, y = 2"],
    hints: [
      "The y terms are opposites: add the equations.",
      "12x = 60, so x = 5.",
      "Put x = 5 into 6x - 5y = 20: 30 - 5y = 20.",
    ],
    wrongFeedback: "Adding gives 12x = 60, so x = 5; then 30 - 5y = 20 gives y = 2. Solution: (5, 2). Check: 6(5) + 5(2) = 40.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Consider the system 2x + y = 9 and 4x + 2y = 18. (a) How many solutions does it have: none, one, or infinitely many? (b) Is (3, 3) a solution? Answer yes or no.",
    answer: "(a) Infinitely many (b) Yes", accept: ["infinitely many; yes", "(a) Infinitely many. (b) Yes."],
    hints: [
      "For (a): compare the equations - what is 2 times the first equation?",
      "4x + 2y = 18 is exactly double 2x + y = 9.",
      "For (b): check 2(3) + 3 in the first equation.",
    ],
    wrongFeedback:
      "(a) The second equation is the first one doubled - the same line, so infinitely many solutions. (b) Yes: 2(3) + 3 = 9, so (3, 3) lies on the line and is one of the infinitely many solutions.",
  },
];
