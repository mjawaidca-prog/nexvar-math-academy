// Lesson C10U08 L1 - transcribed from curriculum/content/C10U08-systems.md
import type { PracticeItem } from "../u04";
import type { C10U08LessonData } from "./index";

export const C10U08L1_GOAL =
  "I can read a system's solution from where its two graphs cross, and verify it in both equations.";

export const C10U08L1_VOCAB = [
  { term: "System of linear equations", def: "two (or more) linear equations considered together, sharing the same two variables." },
  { term: "Solution of a system", def: "an ordered pair (x, y) that makes BOTH equations true at the same time." },
  { term: "Point of intersection", def: "the point where the two graphs cross; its coordinates are the solution of the system." },
  { term: "Verify", def: "to substitute a candidate solution into the original equations and check that both sides balance in each one." },
];

export const C10U08L1_TEACHING: C10U08LessonData["teaching"] = {
  workedExample:
    "A graph shows two lines: Line 1: y = 2x + 1, drawn through (0, 1) and (3, 7). Line 2: y = -x + 7, drawn through (0, 7) and (7, 0). The lines cross at exactly one point: (2, 5). Step 1: Read the crossing point off the graph: x = 2, y = 5. Step 2: Verify in Line 1's equation: 2(2) + 1 = 5 ✓ - (2, 5) really is on Line 1. Step 3: Verify in Line 2's equation: -(2) + 7 = 5 ✓ - (2, 5) really is on Line 2. Say it plainly: a point on one line answers one equation. The crossing point is special because it is the ONE point that answers both at once. Reading it off the graph is the claim; substituting into both equations is the proof.",
  selfExplanation: {
    prompt: "Why must the solution of a system be checked in BOTH equations, not just one?",
    choices: [
      "Because a point can sit on one line without sitting on the other - the solution has to satisfy both equations simultaneously",
      "Because once a point is on one line, the second equation is automatically true for the same point",
      "Because the first equation is the one the graph was drawn from",
    ],
    answer: "Because a point can sit on one line without sitting on the other - the solution has to satisfy both equations simultaneously",
  },
  paired:
    "A graph shows y = x + 2 (through (0, 2) and (4, 6)) and y = 3x - 4 (through (0, -4) and (2, 2)) crossing at one point. State the solution and verify it. -> (3, 5); check: 3 + 2 = 5 ✓ and 3(3) - 4 = 5 ✓",
  faded:
    "\"The lines y = 4x - 3 and y = x + 3 cross at (2, ___). The missing coordinate comes from either equation: 4(2) - 3 = ___\" -> 5; 5",
  visuals: {
    workedExample: {
      kind: "graph",
      xRange: [0, 8],
      yRange: [0, 8],
      lines: [
        { p1: [0, 1], p2: [3, 7], tone: "a", label: "y = 2x + 1" },
        { p1: [0, 7], p2: [7, 0], tone: "b", label: "y = −x + 7" },
      ],
      points: [{ at: [2, 5], label: "(2, 5)", tone: "result", ring: true }],
      caption:
        "The lines cross at (2, 5) — the one point that sits on both lines, so x = 2, y = 5 solves the system.",
    },
    paired: {
      kind: "graph",
      xRange: [0, 6],
      yRange: [-5, 8],
      lines: [
        { p1: [0, 2], p2: [5, 7], tone: "a", label: "y = x + 2" },
        { p1: [0, -4], p2: [3, 5], tone: "b", label: "y = 3x − 4" },
      ],
      points: [{ at: [3, 5], label: "(3, 5)", tone: "result", ring: true }],
      caption: "Crossing point (3, 5): it checks in both equations.",
    },
  },
};

export const C10U08L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A graph shows y = x + 1 (through (0, 1) and (5, 6)) and y = -2x + 10 (through (0, 10) and (5, 0)) crossing at one point. State the solution.",
    answer: "(3, 4)",
    accept: ["(3, 4)", "x = 3, y = 4"],
    hints: [
      "The solution is the crossing point - what are its two coordinates on the graph?",
      "At the crossing, both lines give the same y for the same x. The graph shows the crossing where x = 3.",
      "At x = 3: y = 3 + 1 = 4 on Line 1, and -2(3) + 10 = 4 on Line 2 - the same value, so the pair is (3, 4). Verify: 3 + 1 = 4 ✓ and -2(3) + 10 = 4 ✓.",
    ],
    wrongFeedback:
      "The solution is the crossing point, where BOTH lines give the same y for the same x. At x = 3, Line 1 gives 4 and Line 2 gives -2(3) + 10 = 4 - the pair is (3, 4).",
  },
  {
    n: 2, type: "short",
    question: "A graph of y = 3x - 2 and y = x + 4 shows the lines crossing at (3, 7). Verify (3, 7) in both equations.",
    answer: "(3, 7)",
    accept: ["(3, 7)", "(3, 7); 3(3) - 2 = 7 and 3 + 4 = 7"],
    hints: [
      "Read the crossing point first; the verification is a separate, second job.",
      "The crossing sits at x = 3. Substitute 3 into BOTH equations - do they agree on y?",
      "3(3) - 2 = 7 and 3 + 4 = 7: both lines give y = 7 at x = 3.",
    ],
    wrongFeedback:
      "Reading the crossing is only half the item: the pair must balance in both equations. At (3, 7): 3(3) - 2 = 7 and 3 + 4 = 7 - both lines agree.",
  },
  {
    n: 3, type: "mc",
    question: "Which point is the solution of the system y = 2x - 3 and y = -x + 6?",
    choices: ["(1, 3)", "(3, 3)", "(3, 0)", "(0, 3)"],
    answer: "(3, 3)",
    hints: [
      "A solution must satisfy both equations - test each option in the FIRST equation, then survivors in the second.",
      "(3, 3): first equation gives 2(3) - 3 = 3 ✓. Now the second.",
      "Second equation at x = 3: -3 + 6 = 3, matching y = 3 - so (3, 3) passes both. ((1, 3) fails equation 1: 2(1) - 3 = -1 != 3; (3, 0) fails equation 1: 2(3) - 3 = 3 != 0; (0, 3) fails equation 1: -3 != 3.)",
    ],
    wrongFeedback:
      "Test each point in BOTH equations, not just one. (1, 3), (3, 0) and (0, 3) all fail the first equation; only (3, 3) survives both: 2(3) - 3 = 3 and -3 + 6 = 3.",
  },
  {
    n: 4, type: "short",
    question: "Is (4, 9) the solution of the system y = 2x + 1 and y = x + 5? Answer yes or no, with both checks shown.",
    answer: "Yes",
    accept: ["Yes", "Yes - both equations balance"],
    hints: [
      "\"Is it the solution?\" is really two questions - one per equation.",
      "Substitute x = 4 into the first equation. Does it produce y = 9?",
      "2(4) + 1 = 9 ✓. Now the same test in the second: 4 + 5 = 9. If both balance, the answer is yes.",
    ],
    wrongFeedback:
      "One balance is not enough - a solution must satisfy both equations. (4, 9) passes the second check too: 4 + 5 = 9, so the answer is yes.",
  },
  {
    n: 5, type: "short",
    question: "A graph compares two gyms. Gym P charges C = 10 + 5v dollars for v visits (line through (0, 10) and (6, 40)). Gym Q charges a flat C = 40 dollars no matter how many visits (line through (0, 40) and (6, 40)). The lines cross at one point. State it, and say what it means for someone choosing a gym.",
    answer: "(6, 40)",
    accept: ["(6, 40) - at 6 visits both cost $40", "(6, 40)"],
    hints: [
      "The crossing of a cost graph is where the two options tie. Which coordinate is visits, and which is cost?",
      "Gym Q's line is horizontal at C = 40, so the crossing happens where Gym P's cost reaches 40: 10 + 5v = 40.",
      "5v = 30, so v = 6 visits, and the shared cost is $40.",
    ],
    wrongFeedback:
      "The crossing is where Gym P's cost reaches Gym Q's flat $40: 10 + 5v = 40 gives v = 6. The pair (6, 40) means 6 visits and $40 - the first coordinate is visits, not dollars.",
    visual: {
      kind: "graph",
      xRange: [0, 10],
      yRange: [0, 50],
      yStep: 10,
      axisLabels: { x: "visits", y: "cost ($)" },
      lines: [
        { p1: [0, 10], p2: [8, 50], tone: "a", label: "C = 10 + 5v" },
        { p1: [0, 40], p2: [10, 40], tone: "b", label: "C = 40" },
      ],
      points: [{ at: [6, 40], label: "(6, 40)", tone: "result", ring: true }],
      caption: "At 6 visits both gyms cost $40 — past 6 visits, the flat fee wins.",
    },
  },
  {
    n: 6, type: "short",
    question: "A graph shows y = -x + 2 (through (0, 2) and (2, 0)) and y = (1/2)x - 4 (through (0, -4) and (8, 0)) crossing at one point below the x-axis. State the solution and verify it.",
    answer: "(4, -2)",
    accept: ["(4, -2)", "(4, -2); both equations give -2"],
    hints: [
      "A crossing below the x-axis has a negative y-coordinate - that is allowed; read the point carefully.",
      "The crossing sits at x = 4. Evaluate both equations at x = 4.",
      "-(4) + 2 = -2 and (1/2)(4) - 4 = -2: both agree, so the solution is (4, -2).",
    ],
    wrongFeedback:
      "A crossing below the x-axis has a negative y - that is allowed. At x = 4 both equations give -2: -(4) + 2 = -2 and (1/2)(4) - 4 = -2, so the solution is (4, -2).",
  },
  {
    n: 7, type: "short",
    question: "Line A is y = -x + 5 and Line B is y = 2x - 1. State the crossing point, and verify it in both equations.",
    answer: "(2, 3)",
    accept: ["y = -x + 5 and y = 2x - 1; (2, 3)", "(2, 3)"],
    hints: [
      "Both equations are already in y = mx + b form - read each slope and y-intercept straight from the equation.",
      "Line A's slope is -1 and Line B's slope is 2, so the lines cross exactly once. The crossing sits at x = 2.",
      "At x = 2: Line A gives -2 + 5 = 3 and Line B gives 2(2) - 1 = 3, so the solution is (2, 3).",
    ],
    wrongFeedback:
      "Read each slope before finding the crossing: Line A's slope is -1 (y = -x + 5) and Line B's is 2 (y = 2x - 1). They cross at (2, 3) - check: -2 + 5 = 3 and 2(2) - 1 = 3.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Maya graphs y = 2x + 3 and y = -x + 9 and reads the crossing as (3, 9). Her point fails the second equation: -(3) + 9 = 6, not 9. State the true solution.",
    answer: "(2, 7)",
    accept: ["(3, 9) is not on the second line; true solution (2, 7)", "(2, 7)"],
    hints: [
      "Before judging Maya's reading, test her point the way a solution must be tested - in both equations.",
      "First equation: 2(3) + 3 = 9 ✓. Second equation at x = 3: -3 + 9 = 6. Compare with 9.",
      "The point fails the second equation, so the crossing is elsewhere. The lines actually cross where 2x + 3 and -x + 9 give the same y - at x = 2, both give y = 7.",
    ],
    wrongFeedback:
      "A solution must sit on BOTH lines. (3, 9) gives 6, not 9, in y = -x + 9, so it is not on Line 2. The crossing where both equations agree is (2, 7).",
    visual: {
      kind: "graph",
      xRange: [0, 6],
      yRange: [0, 12],
      lines: [
        { p1: [0, 3], p2: [2, 7], tone: "a", label: "y = 2x + 3" },
        { p1: [0, 9], p2: [9, 0], tone: "b", label: "y = −x + 9" },
      ],
      points: [
        { at: [2, 7], label: "(2, 7) — the solution", tone: "result", ring: true },
        { at: [3, 9], label: "(3, 9) — Maya's point", tone: "a", ring: true },
      ],
      caption: "(3, 9) sits on one line only. A solution must sit on both — the crossing is (2, 7).",
    },
  },
  {
    n: 9, type: "short",
    question: "A graph tracks two water tanks over t minutes. Tank A drains: L = 48 - 4t litres (line through (0, 48) and (12, 0)). Tank B fills: L = 12 + 2t litres (line through (0, 12) and (12, 36)). The lines cross at one point. State it and explain what it means.",
    answer: "(6, 24)",
    accept: ["(6, 24) - after 6 min both hold 24 L", "(6, 24)"],
    hints: [
      "On this graph the first coordinate is time and the second is litres - the crossing is the moment the levels match.",
      "The crossing sits at t = 6. Evaluate both level formulas at t = 6.",
      "48 - 4(6) = 24 and 12 + 2(6) = 24: the levels agree at 24 litres.",
    ],
    wrongFeedback:
      "The crossing is a moment, not just a point: at t = 6, Tank A has drained to 48 - 4(6) = 24 L and Tank B has filled to 12 + 2(6) = 24 L. The pair is (6, 24) - 6 minutes, 24 litres.",
    visual: {
      kind: "graph",
      xRange: [0, 12],
      xStep: 2,
      yRange: [0, 50],
      yStep: 10,
      axisLabels: { x: "minutes", y: "litres" },
      lines: [
        { p1: [0, 48], p2: [12, 0], tone: "a", label: "L = 48 − 4t" },
        { p1: [0, 12], p2: [12, 36], tone: "b", label: "L = 12 + 2t" },
      ],
      points: [{ at: [6, 24], label: "(6, 24)", tone: "result", ring: true }],
      caption: "After 6 minutes both tanks hold 24 L — the draining tank has fallen to the filling tank.",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "The lines y = (1/2)x + 1 and y = -x + 7 cross at one point. State the solution.",
    answer: "(4, 3)",
    accept: ["(4, 3)", "(4, 3); (1/2)(4) + 1 = 3 and -(4) + 7 = 3"],
    hints: [
      "Read the crossing point, then treat the verification as two separate substitutions - one per equation.",
      "The crossing is at x = 4. First equation: (1/2)(4) + 1. Second equation: -(4) + 7.",
      "(1/2)(4) + 1 = 3 and -(4) + 7 = 3: both equations produce y = 3, so the solution is (4, 3).",
    ],
    wrongFeedback:
      "Read the crossing first, then check it twice: (1/2)(4) + 1 = 3 and -(4) + 7 = 3. A point that balances in only one equation is not the solution.",
  },
];
