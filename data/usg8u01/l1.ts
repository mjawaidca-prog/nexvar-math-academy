// Lesson USG8U01 L1 - CCSS 8.EE.C.8a (a solution of a system is an ordered pair
// satisfying both equations; graphically, the point where the graphs intersect)
import type { PracticeItem } from "../u04";
import type { USG8U01LessonData } from "./index";

export const USG8U01L1_GOAL =
  "I can explain that the solution of a system of two linear equations is the point where their graphs cross - the one pair (x, y) that makes BOTH equations true.";

export const USG8U01L1_VOCAB = [
  { term: "System of equations", def: "two (or more) equations considered together, sharing the same variables - like y = 2x + 1 and y = x + 3." },
  { term: "Solution of a system", def: "an ordered pair (x, y) that makes BOTH equations true at the same time. On a graph it is the point where the two lines cross." },
  { term: "Intersection point", def: "the point where two graphs meet. For a system of two lines it is the solution - if the lines cross at all." },
  { term: "No solution / infinitely many", def: "parallel lines never meet, so the system has NO solution; the SAME line twice means every point works - infinitely many solutions." },
];

const CROSS = {
  kind: "graph" as const,
  xRange: [-1, 5] as [number, number],
  yRange: [-1, 8] as [number, number],
  xStep: 1,
  yStep: 1,
  axisLabels: { x: "x", y: "y" },
  lines: [
    { p1: [0, 1] as [number, number], p2: [3, 7] as [number, number], label: "y = 2x + 1" },
    { p1: [0, 3] as [number, number], p2: [4, 7] as [number, number], label: "y = x + 3" },
  ],
  points: [{ at: [2, 5] as [number, number], label: "(2, 5)", tone: "result" as const }],
  caption: "The lines y = 2x + 1 and y = x + 3 cross at (2, 5) - the solution of the system.",
};

const CROSS2 = {
  kind: "graph" as const,
  xRange: [-1, 5] as [number, number],
  yRange: [-1, 8] as [number, number],
  xStep: 1,
  yStep: 1,
  axisLabels: { x: "x", y: "y" },
  lines: [
    { p1: [0, 6] as [number, number], p2: [5, 1] as [number, number], label: "y = -x + 6" },
    { p1: [0, 2] as [number, number], p2: [4, 6] as [number, number], label: "y = x + 2" },
  ],
  points: [{ at: [2, 4] as [number, number], label: "(2, 4)", tone: "result" as const }],
  caption: "The lines y = -x + 6 and y = x + 2 cross at (2, 4).",
};

export const USG8U01L1_TEACHING: USG8U01LessonData["teaching"] = {
  workedExample:
    "Look at the graph: the line y = 2x + 1 and the line y = x + 3 cross at exactly one point, (2, 5). That point is the SOLUTION of the system. Why? Because (2, 5) lies on both lines, so it satisfies both equations: check y = 2x + 1: 2(2) + 1 = 5 - true. Check y = x + 3: 2 + 3 = 5 - true. A point on only one line fails the other equation: (3, 7) is on y = 2x + 1 (2(3) + 1 = 7) but not on y = x + 3 (3 + 3 = 6, not 7), so (3, 7) is NOT a solution of the system. Two special cases: if the lines are parallel they never cross - no solution. If the two equations graph as the same line, every point on it works - infinitely many solutions.",
  selfExplanation: {
    prompt: "What makes (2, 5) the solution of the system y = 2x + 1 and y = x + 3?",
    choices: [
      "It is where the first line crosses the y-axis",
      "It makes both equations true at the same time",
      "It is the largest point on either line",
    ],
    answer: "It makes both equations true at the same time",
  },
  paired:
    "Is (1, 4) a solution of y = 3x + 1 and y = x + 3? -> Check both: 3(1) + 1 = 4 - true. 1 + 3 = 4 - true. YES, (1, 4) is the solution (the lines cross there).",
  faded:
    "\"A solution of a system must satisfy ___ equations. Parallel lines give ___ solution(s).\" -> both; no (zero)",
  visuals: {
    workedExample: CROSS,
  },
};

export const USG8U01L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "A solution of a system of two equations is a point that:",
    choices: [
      "Lies on the x-axis",
      "Makes both equations true",
      "Makes at least one equation true",
      "Is the y-intercept of both lines",
    ],
    answer: "Makes both equations true",
    hints: [
      "Think about what the crossing point has that other points do not.",
      "A point on just one line is not enough.",
      "The solution must satisfy equation 1 AND equation 2.",
    ],
    wrongFeedback: "The solution must make BOTH equations true at the same time - that is why it is the point where the two graphs cross.",
  },
  {
    n: 2, type: "short",
    question: "Using the graph in the worked example (y = 2x + 1 and y = x + 3), give the solution of the system as an ordered pair.",
    answer: "(2, 5)", accept: ["(2,5)", "2, 5", "x = 2, y = 5"],
    hints: [
      "The solution is where the two lines cross.",
      "Read the labeled point on the graph.",
      "The crossing point has x = 2. What is its y?",
    ],
    wrongFeedback: "The lines cross at (2, 5). Check: 2(2) + 1 = 5 and 2 + 3 = 5 - it satisfies both equations.",
  },
  {
    n: 3, type: "short",
    question: "Is (3, 7) a solution of the system y = 2x + 1 and y = x + 3? Answer yes or no.",
    answer: "No", accept: ["no"],
    hints: [
      "Substitute x = 3, y = 7 into BOTH equations.",
      "First equation: 2(3) + 1 = 7 - true. Second: 3 + 3 = ?",
      "It must pass both checks to be a solution.",
    ],
    wrongFeedback: "No. (3, 7) satisfies y = 2x + 1 but fails y = x + 3, since 3 + 3 = 6, not 7. A solution must satisfy both.",
  },
  {
    n: 4, type: "short",
    question: "Is (4, 9) a solution of the system y = 2x + 1 and y = x + 5? Answer yes or no.",
    answer: "Yes", accept: ["yes"],
    hints: [
      "Substitute x = 4, y = 9 into both equations.",
      "2(4) + 1 = 9 - check. Now the second: 4 + 5 = ?",
      "If both come out true, the answer is yes.",
    ],
    wrongFeedback: "Yes: 2(4) + 1 = 9 and 4 + 5 = 9. The point (4, 9) makes both equations true.",
  },
  {
    n: 5, type: "mc",
    question: "The graph shows the lines y = -x + 6 and y = x + 2. Their graphs cross at:",
    choices: ["(0, 6)", "(2, 4)", "(4, 2)", "(6, 0)"], answer: "(2, 4)",
    visual: CROSS2,
    hints: [
      "Find the labeled crossing point on the graph.",
      "Or solve: set -x + 6 equal to x + 2.",
      "-x + 6 = x + 2 gives 4 = 2x, so x = 2. Then y = 2 + 2.",
    ],
    wrongFeedback: "The lines cross at (2, 4). Check: -2 + 6 = 4 and 2 + 2 = 4 - the point satisfies both equations.",
  },
  {
    n: 6, type: "short",
    question: "Two lines are graphed: they are parallel and never meet. How many solutions does the system have?",
    answer: "No solution", accept: ["none", "0", "no solutions", "zero"],
    hints: [
      "A solution is a point on both lines.",
      "Parallel lines share no points at all.",
      "So the count of shared points is...?",
    ],
    wrongFeedback: "Parallel lines never intersect, so there is no point satisfying both equations: the system has no solution.",
  },
  {
    n: 7, type: "short",
    question: "The two equations of a system graph as exactly the same line. How many solutions does the system have?",
    answer: "Infinitely many", accept: ["infinitely many solutions", "infinite", "all points on the line"],
    hints: [
      "Every point of the line lies on 'both' graphs, since they are the same graph.",
      "How many points are on a line?",
      "The count is not zero and not one - it is unlimited.",
    ],
    wrongFeedback: "Every point on the line satisfies both equations, so the system has infinitely many solutions.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "For the worked-example system (y = 2x + 1 and y = x + 3), Dana says the solution is (0, 1) 'because that is where the first line starts.' Find Dana's mistake: what is the actual solution?",
    answer: "(2, 5)", accept: ["(2,5)", "the solution is (2, 5)"],
    hints: [
      "(0, 1) is the y-intercept of the first line - is it on the second line?",
      "Check: does 0 + 3 equal 1? The solution must lie on both lines.",
      "The solution is the crossing point of the two graphs.",
    ],
    wrongFeedback:
      "(0, 1) lies only on y = 2x + 1; on the second line x = 0 gives y = 3, not 1. The solution is where the lines cross: (2, 5), which satisfies both equations.",
  },
  {
    n: 9, type: "short",
    question: "Is (1, 6) a solution of the system y = 3x + 3 and y = 5x + 1? Answer yes or no.",
    answer: "Yes", accept: ["yes"],
    hints: [
      "Substitute x = 1 into both right-hand sides.",
      "3(1) + 3 = 6. And 5(1) + 1 = ?",
      "Both must equal y = 6.",
    ],
    wrongFeedback: "Yes: 3(1) + 3 = 6 and 5(1) + 1 = 6. The point (1, 6) satisfies both equations.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Consider the system y = 4x - 2 and y = x + 4. (a) Find the value of y from the first equation when x = 2. (b) Is (2, 6) the solution of the system? Answer yes or no.",
    answer: "(a) 6 (b) Yes", accept: ["6; yes", "(a) y = 6. (b) Yes."],
    hints: [
      "For (a): compute 4(2) - 2.",
      "For (b): also check the second equation at x = 2: 2 + 4.",
      "If both equations give the same y at x = 2, the point is the solution.",
    ],
    wrongFeedback:
      "(a) 4(2) - 2 = 6. (b) Yes: the second equation also gives 2 + 4 = 6 at x = 2, so (2, 6) satisfies both equations - it is the solution.",
  },
];
