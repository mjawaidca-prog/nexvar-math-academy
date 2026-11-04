// Lesson C10U08 L1 - transcribed from curriculum/content/C10U08-systems.md
import type { PracticeItem } from "../u04";

export const C10U08L1_GOAL =
  "I can explain what a system of linear equations is, read its solution from a graph described by the two lines, state what the point of intersection means, and verify the solution by substituting it into BOTH original equations.";

export const C10U08L1_VOCAB = [
  { term: "System of linear equations", def: "two (or more) linear equations considered together, sharing the same two variables." },
  { term: "Solution of a system", def: "an ordered pair (x, y) that makes BOTH equations true at the same time." },
  { term: "Point of intersection", def: "the point where the two graphs cross; its coordinates are the solution of the system." },
  { term: "Verify", def: "to substitute a candidate solution into the original equations and check that both sides balance in each one." },
];

export const C10U08L1_TEACHING = {
  workedExample:
    "A graph shows two lines: Line 1: y = 2x + 1, drawn through (0, 1) and (3, 7). Line 2: y = -x + 7, drawn through (0, 7) and (7, 0). The lines cross at exactly one point: (2, 5). Step 1: Read the crossing point off the graph: x = 2, y = 5. Step 2: Verify in Line 1's equation: 2(2) + 1 = 5 ✓ - (2, 5) really is on Line 1. Step 3: Verify in Line 2's equation: -(2) + 7 = 5 ✓ - (2, 5) really is on Line 2. Say it plainly: a point on one line answers one equation. The crossing point is special because it is the ONE point that answers both at once. Reading it off the graph is the claim; substituting into both equations is the proof.",
  selfExplanation: {
    prompt: "Why must the solution of a system be checked in BOTH equations, not just one?",
    choices: [
      "Because a point can sit on one line without sitting on the other - the solution has to satisfy both equations simultaneously",
      "Because the second equation is always harder than the first",
    ],
    answer: "Because a point can sit on one line without sitting on the other - the solution has to satisfy both equations simultaneously",
  },
  paired:
    "A graph shows y = x + 2 (through (0, 2) and (4, 6)) and y = 3x - 4 (through (0, -4) and (2, 2)) crossing at one point. State the solution and verify it. -> (3, 5); check: 3 + 2 = 5 ✓ and 3(3) - 4 = 5 ✓",
  faded:
    "\"The lines y = 4x - 3 and y = x + 3 cross at (2, ___). The missing coordinate comes from either equation: 4(2) - 3 = ___\" -> 5; 5",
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
  },
  {
    n: 2, type: "short",
    question: "A graph shows y = 3x - 2 and y = x + 4 crossing at one point. State the solution and verify it in both equations.",
    answer: "(3, 7). Verification: 3(3) - 2 = 7 ✓ and 3 + 4 = 7 ✓.",
    accept: ["(3, 7)", "(3, 7); 3(3) - 2 = 7 and 3 + 4 = 7"],
    hints: [
      "Read the crossing point first; the verification is a separate, second job.",
      "The crossing sits at x = 3. Substitute 3 into BOTH equations - do they agree on y?",
      "3(3) - 2 = 7 and 3 + 4 = 7: both lines give y = 7 at x = 3.",
    ],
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
  },
  {
    n: 4, type: "short",
    question: "Is (4, 9) the solution of the system y = 2x + 1 and y = x + 5? Answer yes or no, with both checks shown.",
    answer: "Yes. First equation: 2(4) + 1 = 9 ✓. Second equation: 4 + 5 = 9 ✓. Both balance, so (4, 9) is the solution.",
    accept: ["Yes", "Yes - both equations balance"],
    hints: [
      "\"Is it the solution?\" is really two questions - one per equation.",
      "Substitute x = 4 into the first equation. Does it produce y = 9?",
      "2(4) + 1 = 9 ✓. Now the same test in the second: 4 + 5 = 9. If both balance, the answer is yes.",
    ],
  },
  {
    n: 5, type: "short",
    question: "A graph compares two gyms. Gym P charges C = 10 + 5v dollars for v visits (line through (0, 10) and (6, 40)). Gym Q charges a flat C = 40 dollars no matter how many visits (line through (0, 40) and (6, 40)). The lines cross at one point. State it, and say what it means for someone choosing a gym.",
    answer: "(6, 40): at 6 visits, both gyms cost $40. Fewer than 6 visits - Gym P is cheaper; more than 6 visits - Gym Q is cheaper. Verification: 10 + 5(6) = 40 ✓ and the flat fee is 40 ✓.",
    accept: ["(6, 40) - at 6 visits both cost $40", "(6, 40)"],
    hints: [
      "The crossing of a cost graph is where the two options tie. Which coordinate is visits, and which is cost?",
      "Gym Q's line is horizontal at C = 40, so the crossing happens where Gym P's cost reaches 40: 10 + 5v = 40.",
      "5v = 30, so v = 6 visits, and the shared cost is $40.",
    ],
  },
  {
    n: 6, type: "short",
    question: "A graph shows y = -x + 2 (through (0, 2) and (2, 0)) and y = (1/2)x - 4 (through (0, -4) and (8, 0)) crossing at one point below the x-axis. State the solution and verify it.",
    answer: "(4, -2). Verification: -(4) + 2 = -2 ✓ and (1/2)(4) - 4 = 2 - 4 = -2 ✓.",
    accept: ["(4, -2)", "(4, -2); both equations give -2"],
    hints: [
      "A crossing below the x-axis has a negative y-coordinate - that is allowed; read the point carefully.",
      "The crossing sits at x = 4. Evaluate both equations at x = 4.",
      "-(4) + 2 = -2 and (1/2)(4) - 4 = -2: both agree, so the solution is (4, -2).",
    ],
  },
  {
    n: 7, type: "short",
    question: "Line A passes through (0, 5) and (5, 0). Line B passes through (0, -1) and (3, 5). Write the system, state the crossing point shown on the graph, and verify it in both equations.",
    answer: "Line A: y = -x + 5. Line B: slope (5 - (-1))/(3 - 0) = 2, so y = 2x - 1. Solution (2, 3). Verification: -(2) + 5 = 3 ✓ and 2(2) - 1 = 3 ✓.",
    accept: ["y = -x + 5 and y = 2x - 1; (2, 3)", "(2, 3)"],
    hints: [
      "Two points per line: find each slope first, then use the y-intercept sitting in the points.",
      "Line A's slope is (0 - 5)/(5 - 0) = -1 and Line B's slope is 2. The graph shows the crossing at x = 2.",
      "At x = 2: Line A gives -2 + 5 = 3 and Line B gives 2(2) - 1 = 3, so the solution is (2, 3).",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Maya graphs y = 2x + 3 and y = -x + 9, reads the crossing as (3, 9), and checks it in the first equation only: 2(3) + 3 = 9 ✓. She declares (3, 9) the solution. Find her error, then state and verify the true solution.",
    answer: "Maya's point lies on the first line only: in the second equation, -(3) + 9 = 6 != 9, so (3, 9) is NOT on Line 2 - she misread the graph and her one-equation check could not catch it. True solution (2, 7): 2(2) + 3 = 7 ✓ and -(2) + 9 = 7 ✓.",
    accept: ["(3, 9) is not on the second line; true solution (2, 7)", "(2, 7)"],
    hints: [
      "Before judging Maya's reading, test her point the way a solution must be tested - in both equations.",
      "First equation: 2(3) + 3 = 9 ✓. Second equation at x = 3: -3 + 9 = 6. Compare with 9.",
      "The point fails the second equation, so the crossing is elsewhere. The lines actually cross where 2x + 3 and -x + 9 give the same y - at x = 2, both give y = 7.",
    ],
  },
  {
    n: 9, type: "short",
    question: "A graph tracks two water tanks over t minutes. Tank A drains: L = 48 - 4t litres (line through (0, 48) and (12, 0)). Tank B fills: L = 12 + 2t litres (line through (0, 12) and (12, 36)). The lines cross at one point. State it and explain what it means.",
    answer: "(6, 24): after 6 minutes, both tanks hold exactly 24 L - Tank A has drained down to the level Tank B has filled up to. Verification: 48 - 4(6) = 24 ✓ and 12 + 2(6) = 24 ✓.",
    accept: ["(6, 24) - after 6 min both hold 24 L", "(6, 24)"],
    hints: [
      "On this graph the first coordinate is time and the second is litres - the crossing is the moment the levels match.",
      "The crossing sits at t = 6. Evaluate both level formulas at t = 6.",
      "48 - 4(6) = 24 and 12 + 2(6) = 24: the levels agree at 24 litres.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A graph shows y = (1/2)x + 1 (through (0, 1) and (6, 4)) and y = -x + 7 (through (0, 7) and (7, 0)). State the solution, then verify it by substitution into BOTH original equations, showing the arithmetic.",
    answer: "(4, 3). Verification: (1/2)(4) + 1 = 2 + 1 = 3 ✓ and -(4) + 7 = 3 ✓ - both equations balance at (4, 3), so it is the solution.",
    accept: ["(4, 3)", "(4, 3); (1/2)(4) + 1 = 3 and -(4) + 7 = 3"],
    hints: [
      "Read the crossing point, then treat the verification as two separate substitutions - one per equation.",
      "The crossing is at x = 4. First equation: (1/2)(4) + 1. Second equation: -(4) + 7.",
      "(1/2)(4) + 1 = 3 and -(4) + 7 = 3: both equations produce y = 3, so the solution is (4, 3).",
    ],
  },
];
