// Lesson C10U08 L2 - transcribed from curriculum/content/C10U08-systems.md
import type { PracticeItem } from "../u04";

export const C10U08L2_GOAL =
  "I can look at the two lines of a system - by their slopes and y-intercepts - and predict whether the system has no solution, exactly one solution, or infinitely many solutions, and I can justify the prediction from the graph.";

export const C10U08L2_VOCAB = [
  { term: "Parallel lines", def: "lines with the same slope that never meet; in a system they produce no solution." },
  { term: "No solution", def: "the classification of a system whose graphs never intersect; no ordered pair satisfies both equations." },
  { term: "Infinitely many solutions", def: "the classification of a system whose two equations graph as the SAME line; every point on the line is a solution." },
  { term: "Coincident lines", def: "two equations whose graphs lie exactly on top of each other (one line drawn twice)." },
];

export const C10U08L2_TEACHING = {
  workedExample:
    "Consider y = 2x + 3 and y = 2x - 5. Step 1: Compare slopes: both are 2 - the lines tilt identically. Step 2: Compare y-intercepts: 3 versus -5 - the lines are shifted apart. Step 3: Lines with the same slope and different intercepts are parallel: they never meet, so there is no point on both, and the system has no solution. Say it plainly: a solution of a system is a shared point. Parallel lines share nothing - not \"the solution is far away,\" not \"the solution is hard to find\": there isn't one.",
  selfExplanation: {
    prompt: "Why do equal slopes with different y-intercepts guarantee no solution?",
    choices: [
      "Because the lines run in the same direction but never occupy the same point, so no ordered pair can satisfy both equations",
      "Because the equations must be wrong",
    ],
    answer: "Because the lines run in the same direction but never occupy the same point, so no ordered pair can satisfy both equations",
  },
  paired:
    "Classify y = -x + 4 and y = -x - 2: how many solutions? -> No solution: both slopes are -1, intercepts 4 and -2 differ, so the lines are parallel.",
  faded:
    "\"y = 3x + 1 and y = 3x + 1 have the same ___ and the same ___, so their graphs are the ___ line, and the system has ___ solutions.\" -> slope; y-intercept; same (coincident); infinitely many",
};

export const C10U08L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Classify the system y = x + 3 and y = x - 1: no solution, one solution, or infinitely many solutions? Justify from the graphs.",
    answer: "No solution. Both slopes are 1 but the y-intercepts (3 and -1) differ, so the lines are parallel and never meet.",
    accept: ["No solution", "No solution - parallel lines"],
    hints: [
      "Classification starts with two comparisons: slope, then intercept.",
      "Both lines have slope 1. What does that force the graphs to do?",
      "Same slope, different intercepts -> the lines are parallel -> they share no points.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Classify y = -2x + 5 and y = 3x + 5, and if there is exactly one solution, state it.",
    answer: "One solution: the slopes differ (-2 vs 3), so the lines cross exactly once, at (0, 5). Verification: -2(0) + 5 = 5 ✓ and 3(0) + 5 = 5 ✓.",
    accept: ["One solution: (0, 5)", "(0, 5)"],
    hints: [
      "Different slopes settle the classification immediately - then the crossing point still needs finding.",
      "Both lines pass through (0, 5) - notice both intercepts. Is that the crossing?",
      "At x = 0 both equations give y = 5, so the unique solution is (0, 5).",
    ],
  },
  {
    n: 3, type: "mc",
    question: "How many solutions does the system y = 4x + 2 and 4x - y = -2 have?",
    choices: ["None", "One", "Infinitely many", "Exactly two"],
    answer: "Infinitely many",
    hints: [
      "The second equation is in disguise - rewrite it in y = form before comparing anything.",
      "4x - y = -2 becomes y = 4x + 2. Now compare with the first equation.",
      "The rewritten equation is identical to the first, so the graphs coincide and there are infinitely many solutions. (\"None\" is the parallel answer - the trap for students who compare before rewriting.)",
    ],
  },
  {
    n: 4, type: "short",
    question: "Classify y = -(1/3)x + 2 and y = -(1/3)x - 4.",
    answer: "No solution. Equal slopes (-1/3), different y-intercepts (2 and -4): parallel lines.",
    accept: ["No solution", "No solution - parallel"],
    hints: [
      "Fractional slopes obey the same rule as whole-number slopes - compare them, then the intercepts.",
      "Slope of the first: -1/3. Slope of the second: -1/3. Intercepts: 2 and -4.",
      "Same slope, different intercepts -> parallel -> no solution.",
    ],
  },
  {
    n: 5, type: "short",
    question: "Two moving companies graph their charges against the number of boxes n. Company A: C = 15n + 30. Company B: C = 15n + 50. Will the two companies ever charge the same total for the same number of boxes? Explain using the graphs.",
    answer: "No. Both graphs have slope 15 (the same per-box rate) but different intercepts ($30 vs $50 setup fees), so the lines are parallel - Company B always charges exactly $20 more, at every n.",
    accept: ["No - parallel lines; B always charges $20 more", "No"],
    hints: [
      "\"Ever charge the same\" is asking whether the graphs cross. What decides that?",
      "Slopes: both 15. Intercepts: 30 and 50.",
      "Same slope, different intercepts -> the lines never meet -> the answer is no.",
    ],
  },
  {
    n: 6, type: "short",
    question: "Classify x + y = 7 and 3x + 3y = 21, and give one specific solution as evidence.",
    answer: "Infinitely many solutions: the second equation is the first multiplied by 3 - the same line. Evidence, e.g. (2, 5): 2 + 5 = 7 ✓ and 3(2) + 3(5) = 6 + 15 = 21 ✓.",
    accept: ["Infinitely many solutions, e.g. (2, 5)", "Infinitely many"],
    hints: [
      "Compare the equations term by term - is one a multiple of the other?",
      "3x + 3y = 21 is x + y = 7 scaled by 3, constants included. Same line.",
      "Same line means every point works; pick x = 2, then y = 5 from the first equation, and confirm in the second: 3(2) + 3(5) = 21.",
    ],
  },
  {
    n: 7, type: "short",
    question: "Classify the system y = 5 and y = 2x + 1, and state the solution if there is one.",
    answer: "One solution, (2, 5). The first graph is a horizontal line at height 5; the slanted line crosses it where 2x + 1 = 5, i.e. x = 2. Verification: y = 5 ✓ and 2(2) + 1 = 5 ✓.",
    accept: ["One solution: (2, 5)", "(2, 5)"],
    hints: [
      "y = 5 is a line too - a horizontal one. Can a slanted line avoid crossing a horizontal one?",
      "The crossing has y-coordinate 5 (it must lie on y = 5). Put 5 into the second equation and solve for x.",
      "2x + 1 = 5 gives 2x = 4, so x = 2, and the solution is (2, 5).",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Dev is given y = 3x - 2 and 6x - 2y = 8. He says: \"Infinitely many solutions - the second equation is just double the first, because 6x - 2y is double 3x - y.\" Find Dev's error and classify the system correctly, with justification.",
    answer: "Dev doubled only part of the story. The first equation, rearranged, is 3x - y = 2; doubling EVERY term gives 6x - 2y = 4 - the constant would be 4, not 8. Rewriting the given second equation: -2y = -6x + 8, so y = 3x - 4. The lines are y = 3x - 2 and y = 3x - 4: same slope 3, different intercepts (-2 vs -4) - parallel. Correct classification: NO solution.",
    accept: ["No solution - doubling would give constant 4, not 8; lines are parallel", "No solution"],
    hints: [
      "\"Double\" is a claim about EVERY term, constants included. Check the constant: what should it be if the second equation were truly double the first?",
      "Doubling y = 3x - 2 gives 6x - 2y = 4. The given constant is 8. So the second equation is not the double - rewrite it in y = form.",
      "6x - 2y = 8 becomes y = 3x - 4. Compare slope and intercept with y = 3x - 2: same slope, different intercept -> no solution.",
    ],
  },
  {
    n: 9, type: "short",
    question: "Two savings accounts are graphed against weeks w. Account A: B = 100 + 10w. Account B: B = 100 + 5w. For how many weeks are the balances equal? State the solution and explain the graph.",
    answer: "Exactly one solution, (0, 100): the graphs share the y-intercept (both start at $100) but have different slopes, so they cross only at the start, w = 0. After that, Account A pulls ahead forever. Verification: 100 + 10(0) = 100 ✓ and 100 + 5(0) = 100 ✓.",
    accept: ["One solution: (0, 100)", "(0, 100)"],
    hints: [
      "Equal balances = crossing graphs. Compare slopes first, then intercepts.",
      "Slopes differ (10 vs 5) so there is exactly one crossing. Both intercepts are 100 - where must that crossing be?",
      "A crossing on the y-axis has w = 0, and both balances there are $100.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Classify y = -x + 3 and 2x + 2y = 6. Justify your classification TWO ways: (a) by comparing slopes and intercepts after rewriting, and (b) with evidence from specific points.",
    answer: "Infinitely many solutions. (a) Rewriting the second equation: 2y = -2x + 6, so y = -x + 3 - identical to the first: same slope (-1), same intercept (3); the graphs coincide. (b) Point evidence: (0, 3): -(0) + 3 = 3 ✓ and 2(0) + 2(3) = 6 ✓. (3, 0): -(3) + 3 = 0 ✓ and 2(3) + 2(0) = 6 ✓. Two different points both solve the system - and by (a), every point on the line does.",
    accept: ["Infinitely many solutions", "Infinitely many - same line; e.g. (0, 3) and (3, 0) both work"],
    hints: [
      "One of these equations is in disguise. Rewrite it before classifying anything.",
      "2x + 2y = 6 divided by 2 throughout gives x + y = 3, i.e. y = -x + 3. Compare with the first equation.",
      "The equations name the same line, so there are infinitely many solutions; confirm with the point (0, 3) in the second equation: 2(0) + 2(3) = 6.",
    ],
  },
];
