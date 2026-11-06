// Lesson C10U08 L4 - transcribed from curriculum/content/C10U08-systems.md
import type { PracticeItem } from "../u04";
import type { C10U08LessonData } from "./index";

export const C10U08L4_GOAL =
  "I can solve a system by elimination and verify the solution in both original equations.";

export const C10U08L4_VOCAB = [
  { term: "Elimination", def: "solving a system by combining the equations so that one variable disappears (its coefficients sum to zero)." },
  { term: "Opposite coefficients", def: "coefficients that are negatives of each other, like +2y and -2y; adding the equations cancels that variable." },
  { term: "Scaling an equation", def: "multiplying every term of an equation by the same number, producing an equivalent equation (used to manufacture opposite coefficients)." },
  { term: "Equivalent system", def: "a system with the same solution as the original, produced by legal moves (scaling an equation, adding equations)." },
];

export const C10U08L4_TEACHING: C10U08LessonData["teaching"] = {
  workedExample:
    "Solve: x + y = 10 and x - y = 4. Step 1: Scan the columns: the y-coefficients are +1 and -1 - opposites. Step 2: Add the equations term by term: (x + x) + (y + (-y)) = 10 + 4 -> 2x = 14. The y variable is eliminated. Step 3: x = 7. Return to either original: 7 + y = 10 -> y = 3. Step 4: Verify in BOTH originals: 7 + 3 = 10 ✓ and 7 - 3 = 4 ✓. Solution (7, 3). Say it plainly: adding two true equations gives a true equation (that is preservation of equality doing the heavy lifting), and when a variable's coefficients are opposites, the addition deletes that variable for free.",
  selfExplanation: {
    prompt: "Why does adding x + y = 10 and x - y = 4 eliminate y?",
    choices: [
      "Because +y and -y are opposites that sum to zero - the variable cancels, leaving an equation in x alone",
      "Because y is always eliminated first in every system",
      "Because addition always removes the second variable in a system",
    ],
    answer: "Because +y and -y are opposites that sum to zero - the variable cancels, leaving an equation in x alone",
  },
  paired:
    "Solve 2x + y = 11 and 2x - y = 5, and verify. -> Add: 4x = 16 -> x = 4; 2(4) + y = 11 -> y = 3. Solution (4, 3). Check: 2(4) + 3 = 11 ✓ and 2(4) - 3 = 5 ✓",
  faded:
    "\"3x + 2y = 16 and 3x - 2y = 8: adding gives 6x = ___, so x = 4; then 3(4) + 2y = 16 gives y = ___\" -> 24; 2",
  visuals: {
    workedExample: {
      kind: "graph",
      xRange: [0, 10],
      yRange: [-5, 11],
      lines: [
        { p1: [0, 10], p2: [10, 0], tone: "a", label: "x + y = 10" },
        { p1: [0, -4], p2: [10, 6], tone: "b", label: "x − y = 4" },
      ],
      points: [{ at: [7, 3], label: "(7, 3)", tone: "result", ring: true }],
      caption: "Elimination found (7, 3) — and the graph agrees: that is the crossing.",
    },
  },
};

export const C10U08L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Solve by elimination: x + y = 12 and x - y = 2. Verify in both equations.",
    answer: "(7, 5)",
    accept: ["(7, 5)", "x = 7, y = 5"],
    hints: [
      "Look at the y-column first: what are the two coefficients, and what does adding do to them?",
      "+1 and -1 are opposites - add the equations and y vanishes.",
      "Adding gives 2x = 14, so x = 7; then y comes from 7 + y = 12: y = 5.",
    ],
    wrongFeedback:
      "Add first: the y-coefficients +1 and -1 are opposites, so adding gives 2x = 14 and x = 7; then 7 + y = 12 gives y = 5.",
  },
  {
    n: 2, type: "short",
    question: "Solve by elimination: 3x + y = 14 and x - y = 2. Verify in both equations.",
    answer: "(4, 2)",
    accept: ["(4, 2)", "x = 4, y = 2"],
    hints: [
      "The y-coefficients (+1, -1) are already opposites - no scaling needed.",
      "Add term by term: the x-coefficients total 4 and the constants total 16.",
      "4x = 16 gives x = 4; then 3(4) + y = 14 gives y = 2.",
    ],
    wrongFeedback:
      "The y-coefficients are already opposites - just add: 4x = 16, so x = 4; then 3(4) + y = 14 gives y = 2.",
  },
  {
    n: 3, type: "mc",
    question: "To eliminate y from 2x + 3y = 12 and 4x - 3y = 6, the correct first move is:",
    choices: ["Add the two equations exactly as they are", "Multiply the first equation by 2", "Multiply the second equation by 3", "Rewrite both equations in slope-intercept form"],
    answer: "Add the two equations exactly as they are",
    hints: [
      "Elimination begins with a scan: are any coefficients already opposites?",
      "The y-coefficients are +3 and -3. Opposites cancel when the equations are combined by addition.",
      "Adding gives 6x = 18, so x = 3; then 2(3) + 3y = 12 gives y = 2. (Multiplying first would destroy the opposites already present; rewriting in slope-intercept form is graphing preparation, not elimination.)",
    ],
    wrongFeedback:
      "Scan before scaling: the y-coefficients +3 and -3 are already opposites, so add the equations as they are (6x = 18). Multiplying first would destroy the opposites that are already there.",
  },
  {
    n: 4, type: "short",
    question: "Solve by elimination: 5x + 2y = 19 and 5x - 2y = 11. Verify in both equations.",
    answer: "(3, 2)",
    accept: ["(3, 2)", "x = 3, y = 2"],
    hints: [
      "Which column cancels on addition - x or y? Check both before adding.",
      "The y-coefficients (+2, -2) cancel; the x-coefficients add to 10.",
      "10x = 30 gives x = 3; then 15 + 2y = 19 gives y = 2.",
    ],
    wrongFeedback:
      "The y-column cancels (+2, -2) while the x-column adds: 10x = 30, so x = 3; then 15 + 2y = 19 gives y = 2.",
  },
  {
    n: 5, type: "short",
    question: "For a school event, 3 adult tickets and 2 child tickets cost $58, while 3 adult tickets and 1 child ticket cost $47. Model as a system and solve by elimination to find each ticket price.",
    answer: "Adult $12, child $11",
    accept: ["Adult $12, child $11", "a = 12, c = 11"],
    hints: [
      "The a-coefficients are identical - elimination here means removing a. Adding as-is won't do it; what scaling of one equation sets up the cancellation?",
      "Scale the second equation by -1 and add: the a-terms cancel and the structure leaves a single equation in c.",
      "(3a + 2c) - (3a + c) leaves c = 58 - 47 = 11; then 3a = 47 - 11 = 36, so a = 12.",
    ],
    wrongFeedback:
      "The a-coefficients are identical, so eliminate a by subtracting the purchases: c = 58 - 47 = 11; then 3a = 47 - 11 = 36, so a = 12. Adult $12, child $11.",
  },
  {
    n: 6, type: "short",
    question: "Solve by elimination, scaling one equation: 2x + 3y = 13 and x + y = 5. Verify in both equations.",
    answer: "(2, 3)",
    accept: ["(2, 3)", "x = 2, y = 3"],
    hints: [
      "No opposites yet. Pick a target variable, then find the multiplier that creates opposites for it.",
      "Target y: the coefficients are +3 and +1. Multiply the SECOND equation by -3 so its y-term becomes -3y.",
      "Adding gives -x = 13 - 15 = -2, so x = 2; then y = 5 - 2 = 3.",
    ],
    wrongFeedback:
      "No opposites yet - manufacture them: scale x + y = 5 by -3 and add: -x = -2, so x = 2; then y = 5 - 2 = 3.",
  },
  {
    n: 7, type: "short",
    question: "Solve by elimination, scaling both equations: 2x + 3y = 16 and 3x + 2y = 19. Verify in both equations.",
    answer: "(5, 2)",
    accept: ["(5, 2)", "x = 5, y = 2"],
    hints: [
      "Neither column cancels and no single scaling fixes it - both equations need scaling so one column becomes opposites. Target x: coefficients 2 and 3.",
      "Multiply eq. 1 by 3 and eq. 2 by -2: both x-terms become +/-6x. Write those two scaled equations out in full.",
      "Adding the scaled equations: the y-terms give 9y - 4y = 5y and the constants give 48 - 38 = 10, so y = 2; then x comes from either original: x = 5.",
    ],
    wrongFeedback:
      "Both equations need scaling here: eq. 1 by 3 and eq. 2 by -2 makes the x-terms +/-6x; adding gives 5y = 10, so y = 2 and x = 5.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Sam subtracts x + 2y = 10 and 3x - 2y = 6, and nothing cancels - subtracting turns -2y into +2y instead of cancelling it. Solve the system correctly.",
    answer: "(4, 3)",
    accept: ["Opposites cancel when added, not subtracted; solution (4, 3)", "(4, 3)"],
    hints: [
      "Before judging the method, inspect the y-column of the ORIGINAL system: +2 and -2. What is their relationship?",
      "Opposites. Adding makes them sum to zero; subtracting makes them sum to 4y. Sam picked the operation that doubles them.",
      "Adding the originals: 4x = 16, so x = 4; then 4 + 2y = 10 gives y = 3.",
    ],
    wrongFeedback:
      "Opposites cancel when equations are ADDED: +2y + (-2y) = 0. Subtracting turns -2y into +2y and doubles it instead. Adding gives 4x = 16, so x = 4 and y = 3.",
  },
  {
    n: 9, type: "short",
    question: "At a market stall, 2 kg of apples and 3 kg of pears cost $26, while 2 kg of apples and 1 kg of pears cost $18. Model as a system and solve by elimination.",
    answer: "Apples $7/kg, pears $4/kg",
    accept: ["Apples $7/kg, pears $4/kg", "a = 7, p = 4"],
    hints: [
      "Same a-coefficient in both equations - the system is built for eliminating a. Decide the combination that deletes it.",
      "Subtracting the second purchase from the first removes the apples entirely and leaves only pears: 2p = 26 - 18.",
      "2p = 8 gives p = 4; then 2a = 18 - 4 = 14, so a = 7.",
    ],
    wrongFeedback:
      "Subtract the second purchase from the first - the apples cancel: 2p = 26 - 18 = 8, so p = 4; then 2a = 18 - 4 = 14, so a = 7. Apples $7/kg, pears $4/kg.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Solve 4x + 3y = 29 and 2x - 3y = 1 by elimination.",
    answer: "(5, 3)",
    accept: ["(5, 3)", "x = 5, y = 3"],
    hints: [
      "Scan both columns before touching anything: one column is already set up to cancel.",
      "The y-coefficients are +3 and -3, so plain addition eliminates y and leaves a single equation in x.",
      "Adding gives 6x = 30, so x = 5; then 20 + 3y = 29 gives y = 3.",
    ],
    wrongFeedback:
      "The y-coefficients +3 and -3 are already opposites - just add: 6x = 30, so x = 5; then 20 + 3y = 29 gives y = 3.",
  },
];
