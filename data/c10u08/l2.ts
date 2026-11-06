// Lesson C10U08 L2 - transcribed from curriculum/content/C10U08-systems.md
import type { PracticeItem } from "../u04";
import type { C10U08LessonData } from "./index";

export const C10U08L2_GOAL =
  "I can predict whether a system has no solution, one solution, or infinitely many by comparing slopes and intercepts.";

export const C10U08L2_VOCAB = [
  { term: "Parallel lines", def: "lines with the same slope that never meet; in a system they produce no solution." },
  { term: "No solution", def: "the classification of a system whose graphs never intersect; no ordered pair satisfies both equations." },
  { term: "Infinitely many solutions", def: "the classification of a system whose two equations graph as the SAME line; every point on the line is a solution." },
  { term: "Coincident lines", def: "two equations whose graphs lie exactly on top of each other (one line drawn twice)." },
];

export const C10U08L2_TEACHING: C10U08LessonData["teaching"] = {
  workedExample:
    "Consider y = 2x + 3 and y = 2x - 5. Step 1: Compare slopes: both are 2 - the lines tilt identically. Step 2: Compare y-intercepts: 3 versus -5 - the lines are shifted apart. Step 3: Lines with the same slope and different intercepts are parallel: they never meet, so there is no point on both, and the system has no solution. Say it plainly: a solution of a system is a shared point. Parallel lines share nothing - not \"the solution is far away,\" not \"the solution is hard to find\": there isn't one.",
  selfExplanation: {
    prompt: "Why do equal slopes with different y-intercepts guarantee no solution?",
    choices: [
      "Because the lines run in the same direction but never occupy the same point, so no ordered pair can satisfy both equations",
      "Because parallel lines meet at infinity, so the solution is just very far away",
      "Because equal slopes mean the lines are the same line",
    ],
    answer: "Because the lines run in the same direction but never occupy the same point, so no ordered pair can satisfy both equations",
  },
  paired:
    "Classify y = -x + 4 and y = -x - 2: how many solutions? -> No solution: both slopes are -1, intercepts 4 and -2 differ, so the lines are parallel.",
  faded:
    "\"y = 3x + 1 and y = 3x + 1 have the same ___ and the same ___, so their graphs are the ___ line, and the system has ___ solutions.\" -> slope; y-intercept; same (coincident); infinitely many",
  visuals: {
    workedExample: {
      kind: "graph",
      xRange: [0, 6],
      yRange: [-6, 12],
      lines: [
        { p1: [0, 3], p2: [4, 11], tone: "a", label: "y = 2x + 3" },
        { p1: [0, -5], p2: [4, 3], tone: "b", label: "y = 2x − 5" },
      ],
      caption:
        "Same slope, different intercepts: the lines run side by side and never meet — no solution.",
    },
    paired: {
      kind: "graph",
      xRange: [0, 6],
      yRange: [-7, 5],
      lines: [
        { p1: [0, 4], p2: [4, 0], tone: "a", label: "y = −x + 4" },
        { p1: [0, -2], p2: [4, -6], tone: "b", label: "y = −x − 2" },
      ],
      caption: "Parallel again — equal slopes, different intercepts, no crossing, no solution.",
    },
  },
};

export const C10U08L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Classify the system y = x + 3 and y = x - 1: no solution, one solution, or infinitely many solutions? Justify from the graphs.",
    answer: "No solution",
    accept: ["No solution", "No solution - parallel lines"],
    hints: [
      "Classification starts with two comparisons: slope, then intercept.",
      "Both lines have slope 1. What does that force the graphs to do?",
      "Same slope, different intercepts -> the lines are parallel -> they share no points.",
    ],
    wrongFeedback:
      "Compare slope first, then intercept: both slopes are 1, but the intercepts 3 and -1 differ. Same direction, shifted apart - parallel lines, so no solution.",
  },
  {
    n: 2, type: "short",
    question: "Classify y = -2x + 5 and y = 3x + 5, and if there is exactly one solution, state it.",
    answer: "(0, 5)",
    accept: ["One solution: (0, 5)", "(0, 5)"],
    hints: [
      "Different slopes settle the classification immediately - then the crossing point still needs finding.",
      "Both lines pass through (0, 5) - notice both intercepts. Is that the crossing?",
      "At x = 0 both equations give y = 5, so the unique solution is (0, 5).",
    ],
    wrongFeedback:
      "Different slopes (-2 vs 3) mean the lines cross exactly once - and both lines pass through (0, 5), so the crossing is the shared intercept itself: (0, 5).",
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
    wrongFeedback:
      "Rewrite before comparing: 4x - y = -2 becomes y = 4x + 2 - the first equation exactly. The same line twice means infinitely many solutions, not none.",
  },
  {
    n: 4, type: "short",
    question: "Classify y = -(1/3)x + 2 and y = -(1/3)x - 4.",
    answer: "No solution",
    accept: ["No solution", "No solution - parallel"],
    hints: [
      "Fractional slopes obey the same rule as whole-number slopes - compare them, then the intercepts.",
      "Slope of the first: -1/3. Slope of the second: -1/3. Intercepts: 2 and -4.",
      "Same slope, different intercepts -> parallel -> no solution.",
    ],
    wrongFeedback:
      "Fractional slopes follow the same rule: both are -1/3, but the intercepts 2 and -4 differ. Parallel lines - no solution.",
  },
  {
    n: 5, type: "short",
    question: "Two moving companies graph their charges against the number of boxes n. Company A: C = 15n + 30. Company B: C = 15n + 50. Will the two companies ever charge the same total for the same number of boxes? Explain using the graphs.",
    answer: "No",
    accept: ["No - parallel lines; B always charges $20 more", "No"],
    hints: [
      "\"Ever charge the same\" is asking whether the graphs cross. What decides that?",
      "Slopes: both 15. Intercepts: 30 and 50.",
      "Same slope, different intercepts -> the lines never meet -> the answer is no.",
    ],
    wrongFeedback:
      "Same slope (15 per box) with different setup fees ($30 vs $50) means parallel cost lines: Company B is always exactly $20 more, so the totals never match.",
    visual: {
      kind: "graph",
      xRange: [0, 10],
      yRange: [0, 200],
      yStep: 25,
      axisLabels: { x: "loads", y: "cost ($)" },
      lines: [
        { p1: [0, 30], p2: [10, 180], tone: "a", label: "C = 15n + 30" },
        { p1: [0, 50], p2: [10, 200], tone: "b", label: "C = 15n + 50" },
      ],
      caption: "The lines never meet and never close in: one company is always exactly $20 more.",
    },
  },
  {
    n: 6, type: "short",
    question: "Classify x + y = 7 and 3x + 3y = 21, and give one specific solution as evidence.",
    answer: "Infinitely many",
    accept: ["Infinitely many solutions, e.g. (2, 5)", "Infinitely many"],
    hints: [
      "Compare the equations term by term - is one a multiple of the other?",
      "3x + 3y = 21 is x + y = 7 scaled by 3, constants included. Same line.",
      "Same line means every point works; pick x = 2, then y = 5 from the first equation, and confirm in the second: 3(2) + 3(5) = 21.",
    ],
    wrongFeedback:
      "Check whether one equation is a multiple of the other - constants included: 3x + 3y = 21 is x + y = 7 scaled by 3. Same line, so infinitely many solutions; (2, 5) is one of them.",
  },
  {
    n: 7, type: "short",
    question: "Classify the system y = 5 and y = 2x + 1, and state the solution if there is one.",
    answer: "(2, 5)",
    accept: ["One solution: (2, 5)", "(2, 5)"],
    hints: [
      "y = 5 is a line too - a horizontal one. Can a slanted line avoid crossing a horizontal one?",
      "The crossing has y-coordinate 5 (it must lie on y = 5). Put 5 into the second equation and solve for x.",
      "2x + 1 = 5 gives 2x = 4, so x = 2, and the solution is (2, 5).",
    ],
    wrongFeedback:
      "y = 5 is a horizontal line, and a slanted line must cross it where its own y reaches 5: 2x + 1 = 5 gives x = 2. The solution is (2, 5).",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Dev claims y = 3x - 2 and 6x - 2y = 8 have infinitely many solutions because the second equation looks like double the first. (Doubling every term of the first equation would give the constant 4, not 8.) Classify the system.",
    answer: "No solution",
    accept: ["No solution - doubling would give constant 4, not 8; lines are parallel", "No solution"],
    hints: [
      "\"Double\" is a claim about EVERY term, constants included. Check the constant: what should it be if the second equation were truly double the first?",
      "Doubling y = 3x - 2 gives 6x - 2y = 4. The given constant is 8. So the second equation is not the double - rewrite it in y = form.",
      "6x - 2y = 8 becomes y = 3x - 4. Compare slope and intercept with y = 3x - 2: same slope, different intercept -> no solution.",
    ],
    wrongFeedback:
      "Doubling must double EVERY term, the constant included: the double of 3x - y = 2 is 6x - 2y = 4, not 8. Rewritten, the second equation is y = 3x - 4 - same slope as y = 3x - 2, different intercept: no solution.",
    visual: {
      kind: "graph",
      xRange: [0, 5],
      yRange: [-5, 8],
      lines: [
        { p1: [0, -2], p2: [3, 7], tone: "a", label: "y = 3x − 2" },
        { p1: [0, -4], p2: [3, 5], tone: "b", label: "y = 3x − 4" },
      ],
      caption: "Both slopes are 3 — parallel lines. Dev compared intercepts and called it a crossing; there is none.",
    },
  },
  {
    n: 9, type: "short",
    question: "Two savings accounts are graphed against weeks w. Account A: B = 100 + 10w. Account B: B = 100 + 5w. At what point are the balances equal? State the solution and explain the graph.",
    answer: "(0, 100)",
    accept: ["One solution: (0, 100)", "(0, 100)"],
    hints: [
      "Equal balances = crossing graphs. Compare slopes first, then intercepts.",
      "Slopes differ (10 vs 5) so there is exactly one crossing. Both intercepts are 100 - where must that crossing be?",
      "A crossing on the y-axis has w = 0, and both balances there are $100.",
    ],
    wrongFeedback:
      "Different slopes (10 vs 5) cross exactly once - and since both accounts start at $100, that crossing sits on the axis at w = 0: (0, 100). After that the balances are never equal again.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Classify y = -x + 3 and 2x + 2y = 6.",
    answer: "Infinitely many solutions",
    accept: ["Infinitely many solutions", "Infinitely many - same line; e.g. (0, 3) and (3, 0) both work"],
    hints: [
      "One of these equations is in disguise. Rewrite it before classifying anything.",
      "2x + 2y = 6 divided by 2 throughout gives x + y = 3, i.e. y = -x + 3. Compare with the first equation.",
      "The equations name the same line, so there are infinitely many solutions; confirm with the point (0, 3) in the second equation: 2(0) + 2(3) = 6.",
    ],
    wrongFeedback:
      "Divide 2x + 2y = 6 by 2 and it becomes y = -x + 3 - the first equation again. The same line twice means every point on it is a solution.",
  },
];
