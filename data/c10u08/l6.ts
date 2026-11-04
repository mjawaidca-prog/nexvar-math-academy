// Lesson C10U08 L6 - transcribed from curriculum/content/C10U08-systems.md
import type { PracticeItem } from "../u04";

export const C10U08L6_GOAL =
  "I can classify any 2 x 2 linear system TWICE - graphically, by slope and intercept, and algebraically, by what the solving process produces (a unique pair, a false statement like 5 = 8, or an identity like -4 = -4) - and solve the one-solution systems by whichever algebraic method fits.";

export const C10U08L6_VOCAB = [
  { term: "Classify", def: "to determine which of the three cases a system falls into: no solution, one solution, or infinitely many solutions." },
  { term: "Contradiction", def: "a false statement with no variables left, like 5 = 8; it is algebra's signature for \"no solution.\"" },
  { term: "Identity", def: "a statement true for all values, like -4 = -4, produced when the two equations are the same line; algebra's signature for \"infinitely many solutions.\"" },
  { term: "Dependent equations", def: "equations that name the same line (one is a multiple or rearrangement of the other); their system is the infinite-solutions case." },
];

export const C10U08L6_TEACHING = {
  workedExample:
    "Classify 2x + y = 8 and y = -2x + 5, two ways. Graphical way: the second equation IS y = -2x + 5; rewriting the first gives y = -2x + 8. Slopes equal (-2), intercepts differ (8 vs 5): parallel - prediction: no solution. Algebraic way: substitute -2x + 5 for y in the first equation: 2x + (-2x + 5) = 8 -> 5 = 8. The variables vanished and left a FALSE statement. That contradiction is the algebraic signature of no solution - the prediction holds. Say it plainly: assume a common point exists and the algebra prosecutes the assumption. A contradiction means the assumption was impossible; an identity (next) means it was automatic.",
  selfExplanation: {
    prompt: "When solving produces 5 = 8, why does that mean NO solution rather than 'I made a mistake'?",
    choices: [
      "Because every step was a legal, equivalence-preserving move, so the false ending faithfully reports that no pair (x, y) can satisfy both equations at once",
      "Because 5 and 8 are both odd-adjacent numbers",
    ],
    answer: "Because every step was a legal, equivalence-preserving move, so the false ending faithfully reports that no pair (x, y) can satisfy both equations at once",
  },
  paired:
    "Classify y = 3x + 2 and 6x - 2y = -4 both ways. -> Graphical: rewrite the second - -2y = -6x - 4, so y = 3x + 2 - identical to the first: coincident, infinitely many. Algebraic: substitute 3x + 2 for y: 6x - 2(3x + 2) = -4 -> -4 = -4: an identity. Both ways agree: infinitely many solutions.",
  faded:
    "\"y = x - 1 and x + y = 5: the slopes are 1 and -1, so there is ___ solution; solving by substitution, x + (x - 1) = 5 gives x = ___ and y = ___.\" -> exactly one; 3; 2",
};

export const C10U08L6_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Classify y = 2x - 4 and y = -x + 5, then solve the system.",
    answer: "One solution (slopes 2 and -1 differ). Work: set equal - 2x - 4 = -x + 5 -> 3x = 9 -> x = 3; y = 2(3) - 4 = 2. Solution (3, 2). Verification: 2(3) - 4 = 2 ✓ and -(3) + 5 = 2 ✓.",
    accept: ["One solution: (3, 2)", "(3, 2)"],
    hints: [
      "Classify first: compare slopes. Only then solve.",
      "Different slopes guarantee exactly one crossing. With both equations solved for y, \"set them equal\" is substitution in its lightest form.",
      "3x = 9 gives x = 3; then y = 2(3) - 4 = 2.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Classify 4x + 2y = 10 and 2x + y = 7, confirming the classification algebraically.",
    answer: "No solution. Graphical: the first equation rewrites to y = -2x + 5 and the second to y = -2x + 7 - same slope (-2), different intercepts (5 vs 7): parallel. Algebraic confirmation: substitute y = 7 - 2x into the first: 4x + 2(7 - 2x) = 10 -> 14 = 10 - a false statement, confirming no solution.",
    accept: ["No solution", "No solution - parallel; algebra gives 14 = 10"],
    hints: [
      "Both equations need the same form before comparing - rewrite each in y = form.",
      "Intercepts 5 and 7, slopes both -2: the lines are parallel. Now make the algebra say the same thing: substitute one expression into the other equation.",
      "The substitution collapses to 14 = 10, a false statement - algebra's signature for no solution.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "Which system has infinitely many solutions?",
    choices: ["y = x + 2 and y = x - 2", "y = 2x + 1 and 2x - y = -1", "y = -x + 3 and y = x + 3", "x = 3 and y = 3"],
    answer: "y = 2x + 1 and 2x - y = -1",
    hints: [
      "Infinitely many requires the same line twice - hunt for the option where one equation rewrites into the other.",
      "Test the second option: 2x - y = -1 rearranges to y = 2x + 1. Compare with its partner.",
      "The second option's second equation IS the first in disguise: same line, so there are infinitely many solutions. (The first option is parallel; the third crosses once at (0, 3); the fourth crosses once at (3, 3).)",
    ],
  },
  {
    n: 4, type: "short",
    question: "Solve 2x + y = 9 and x - y = 3 by any algebraic method, and verify.",
    answer: "Elimination (plain addition): 3x = 12 -> x = 4; 2(4) + y = 9 -> y = 1. Solution (4, 1). Verification: 2(4) + 1 = 9 ✓ and 4 - 1 = 3 ✓.",
    accept: ["(4, 1)", "x = 4, y = 1"],
    hints: [
      "Clinic rules: read the shape, pick the tool. The y-coefficients are +1 and -1 - which method is that inviting?",
      "Add the equations; y cancels and one equation in x remains.",
      "3x = 12 gives x = 4; then y = 9 - 2(4) = 1.",
    ],
  },
  {
    n: 5, type: "short",
    question: "Two numbers add to 30. Twice the first number plus the second number is 44. Model and solve.",
    answer: "System: x + y = 30 and 2x + y = 44. Work: eliminate y (first scaled by -1, add) -> x = 14; y = 30 - 14 = 16. The numbers are 14 and 16. Verification: 14 + 16 = 30 ✓ and 2(14) + 16 = 44 ✓.",
    accept: ["14 and 16", "x = 14, y = 16"],
    hints: [
      "Two facts, two equations - the second fact has a \"twice\" in it; write it carefully.",
      "The y-coefficients match (+1, +1): scale one equation by -1 and add to eliminate y.",
      "The elimination leaves x = 44 - 30 = 14; then y = 30 - 14 = 16.",
    ],
  },
  {
    n: 6, type: "short",
    question: "Solve by substitution: y = (1/3)x + 2 and x + y = 6. Verify in both equations.",
    answer: "(3, 3). Work: x + ((1/3)x + 2) = 6 -> (4/3)x = 4 -> x = 3; y = (1/3)(3) + 2 = 3. Verification: (1/3)(3) + 2 = 3 ✓ and 3 + 3 = 6 ✓.",
    accept: ["(3, 3)", "x = 3, y = 3"],
    hints: [
      "Fractional coefficient, standard method: substitute, then collect the x terms as a single fraction.",
      "x + (1/3)x is (4/3)x. So (4/3)x + 2 = 6. Undo the +2.",
      "(4/3)x = 4 gives x = 3 (multiply both sides by 3/4); then y = (1/3)(3) + 2 = 3.",
    ],
  },
  {
    n: 7, type: "short",
    question: "Solve the system x = -2 and y = 3x + 5, and verify.",
    answer: "(-2, -1). Work: the vertical line hands you x = -2 outright; y = 3(-2) + 5 = -1. Verification: x = -2 ✓ and -1 = 3(-2) + 5 = -1 ✓.",
    accept: ["(-2, -1)", "x = -2, y = -1"],
    hints: [
      "A vertical-line equation is a variable pre-solved - this is substitution with the first step already done.",
      "Put -2 wherever x appears in the second equation.",
      "y = 3(-2) + 5 = -6 + 5 = -1.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Tom solves 2x + 3y = 12 and 4x + 6y = 24 by elimination. His work collapses to 0 = 0, and he writes: \"No solution - the variables disappeared, so there is nothing to solve for.\" Find Tom's error and classify the system correctly, with evidence.",
    answer: "Tom misread the signature. 0 = 0 is an IDENTITY - true no matter what - and it appears because the second equation is exactly the first multiplied by 2: the same line twice. (A no-solution system ends in a FALSE statement, like 0 = 5.) Correct classification: INFINITELY MANY solutions. Evidence: the point (0, 4) satisfies both - 2(0) + 3(4) = 12 ✓ and 4(0) + 6(4) = 24 ✓.",
    accept: ["0 = 0 is an identity - infinitely many solutions", "Infinitely many solutions"],
    hints: [
      "When variables vanish, the leftover statement itself is the verdict. Is 0 = 0 true or false?",
      "True - always. Compare the two original equations term by term: what multiplier turns the first into the second, constants included?",
      "Every term doubles, so the equations are dependent - the same line. The classification is infinitely many solutions; evidence: substituting (0, 4) into the first gives 3(4) = 12.",
    ],
  },
  {
    n: 9, type: "short",
    question: "A small manufacturer compares two production arrangements. Arrangement A: C = 200 + 15n dollars for n items. Arrangement B: C = 320 + 11n. Find the break-even point and interpret it for production above that level.",
    answer: "(30, 650): at 30 items both arrangements cost $650. Above 30 items, Arrangement B is cheaper (its per-item cost is lower, so it pulls ahead once the higher fixed cost is repaid). Work: 200 + 15n = 320 + 11n -> 4n = 120 -> n = 30; C = 200 + 15(30) = 650. Verification: 200 + 15(30) = 650 ✓ and 320 + 11(30) = 650 ✓.",
    accept: ["(30, 650) - break-even at 30 items, $650", "(30, 650)"],
    hints: [
      "Break-even = set the two cost expressions equal; both are already solved for C.",
      "Collect n on one side: the n-coefficients differ by 4 and the constants by 120.",
      "4n = 120 gives n = 30 items; the tied cost is 200 + 15(30) = $650.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Classify the system 5x - y = 9 and y = 5x + 2 TWICE: (a) graphically, by rewriting and comparing slope and intercept; (b) algebraically, by carrying a solving method through to its signature statement. Both verdicts must agree, and you must state both.",
    answer: "No solution - by both methods. (a) Graphical: rewrite the first equation: -y = -5x + 9, so y = 5x - 9. Compare with y = 5x + 2: slopes equal (5), intercepts differ (-9 vs 2) - parallel lines, no crossing. (b) Algebraic: substitute 5x + 2 for y in the first equation: 5x - (5x + 2) = 9 -> -2 = 9 - a false statement (contradiction), confirming no solution.",
    accept: ["No solution by both methods", "No solution - parallel; algebra gives -2 = 9"],
    hints: [
      "Method (a) needs both equations in y = form; the first one needs rearranging before any comparison is honest.",
      "y = 5x - 9 versus y = 5x + 2: same slope, different intercepts - the graphical verdict is parallel lines. Now prosecute it with substitution.",
      "5x - (5x + 2) simplifies to -2, and the equation claims -2 = 9: a false statement, which is algebra's signature for no solution.",
    ],
  },
];
