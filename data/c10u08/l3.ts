// Lesson C10U08 L3 - transcribed from curriculum/content/C10U08-systems.md
import type { PracticeItem } from "../u04";

export const C10U08L3_GOAL =
  "I can solve a 2 x 2 linear system by substitution - replacing one variable with an equal expression taken from the OTHER equation - and verify the solution in both original equations.";

export const C10U08L3_VOCAB = [
  { term: "Substitution", def: "replacing a variable with an expression it is equal to, e.g. replacing y with 2x + 1." },
  { term: "Isolated variable", def: "a variable alone on one side of an equation, like y = 2x + 1 or x = y + 3, ready to be substituted." },
  { term: "Identity", def: "an equation that is true for every value, like 2x + 3 = 2x + 3; it carries no information (and signals a wrong turn - see Q8)." },
  { term: "Back-substitution", def: "after finding one variable, substituting its value into an equation to find the other variable." },
];

export const C10U08L3_TEACHING = {
  workedExample:
    "Solve: y = 2x + 1 and x + y = 7. Step 1: The first equation hands you y as an expression: y = 2x + 1. Step 2: Substitute that expression for y in the OTHER equation: x + (2x + 1) = 7 -> 3x + 1 = 7 -> 3x = 6 -> x = 2. Step 3: Back-substitute x = 2 into y = 2x + 1: y = 2(2) + 1 = 5. Step 4: Verify in BOTH originals: 5 = 2(2) + 1 = 5 ✓ and 2 + 5 = 7 ✓. Solution (2, 5). Say it plainly: substitution trades two equations in two unknowns for one equation in one unknown - a problem earlier algebra already knows how to finish.",
  selfExplanation: {
    prompt: "Why does the expression go into the OTHER equation, not back into y = 2x + 1?",
    choices: [
      "Because substituting into its own equation just restates it (an identity) and eliminates nothing; the other equation is where the new information lives",
      "Because the first equation is no longer true once you use it",
    ],
    answer: "Because substituting into its own equation just restates it (an identity) and eliminates nothing; the other equation is where the new information lives",
  },
  paired:
    "Solve y = x - 3 and 2x + y = 9, and verify. -> 2x + (x - 3) = 9 -> 3x = 12 -> x = 4; y = 4 - 3 = 1. Solution (4, 1). Check: 1 = 4 - 3 ✓ and 2(4) + 1 = 9 ✓",
  faded:
    "\"y = 3x - 2 and x + y = 10: substituting gives x + (3x - 2) = 10, so 4x = ___ and x = 3; then y = ___\" -> 12; 7",
};

export const C10U08L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Solve by substitution: y = x + 4 and x + y = 10. Verify in both equations.",
    answer: "(3, 7). Work: x + (x + 4) = 10 -> 2x = 6 -> x = 3; y = 3 + 4 = 7. Verification: 7 = 3 + 4 ✓ and 3 + 7 = 10 ✓.",
    accept: ["(3, 7)", "x = 3, y = 7"],
    hints: [
      "One variable is already isolated - which one, and what expression replaces it?",
      "Put (x + 4) where y sits in the second equation: x + (x + 4) = 10. Collect the x terms.",
      "2x + 4 = 10 gives 2x = 6, so x = 3; back-substitute into y = x + 4 to get y = 7.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Solve by substitution: y = 2x - 3 and 3x + y = 12. Verify in both equations.",
    answer: "(3, 3). Work: 3x + (2x - 3) = 12 -> 5x = 15 -> x = 3; y = 2(3) - 3 = 3. Verification: 3 = 2(3) - 3 ✓ and 3(3) + 3 = 12 ✓.",
    accept: ["(3, 3)", "x = 3, y = 3"],
    hints: [
      "The isolated expression replaces y in the second equation - write that line first.",
      "3x + (2x - 3) = 12. The x-coefficients combine to 5x.",
      "5x - 3 = 12 gives 5x = 15, so x = 3; then y = 2(3) - 3 = 3.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "To begin solving y = x + 1 and 2x + 3y = 13 by substitution, the correct first line is:",
    choices: ["2x + 3(x + 1) = 13", "2(x + 1) + 3y = 13", "(x + 1) = x + 1", "2x + 3y = 13 with y crossed out"],
    answer: "2x + 3(x + 1) = 13",
    hints: [
      "Substitution replaces a VARIABLE with an equal expression - find the option that does exactly that, in the other equation.",
      "y is replaced, so look for the option where y has disappeared and (x + 1) stands in its place.",
      "Option A replaces y by (x + 1) in 2x + 3y = 13, giving 2x + 3(x + 1) = 13 - and solving it: 5x = 10, so x = 2 and y = 3. (One option substitutes into the wrong variable; another substitutes into the source equation - an identity.)",
    ],
  },
  {
    n: 4, type: "short",
    question: "Solve by substitution: x = y + 3 and x + 2y = 12. Verify in both equations.",
    answer: "(6, 3). Work: (y + 3) + 2y = 12 -> 3y + 3 = 12 -> 3y = 9 -> y = 3; x = 3 + 3 = 6. Verification: 6 = 3 + 3 ✓ and 6 + 2(3) = 12 ✓.",
    accept: ["(6, 3)", "x = 6, y = 3"],
    hints: [
      "This time x is the isolated one - it gets replaced in the second equation.",
      "(y + 3) + 2y = 12. Combine the y terms: there are 3 of them.",
      "3y + 3 = 12 gives y = 3; then x = y + 3 = 6.",
    ],
  },
  {
    n: 5, type: "short",
    question: "One number y is 3 more than twice another number x. The two numbers add to 21. Model the situation as a system and solve it by substitution.",
    answer: "System: y = 2x + 3 and x + y = 21. Work: x + (2x + 3) = 21 -> 3x = 18 -> x = 6; y = 2(6) + 3 = 15. The numbers are 6 and 15. Verification: 15 = 2(6) + 3 ✓ and 6 + 15 = 21 ✓.",
    accept: ["6 and 15", "x = 6, y = 15"],
    hints: [
      "Two facts, two equations: \"3 more than twice\" is one; \"add to 21\" is the other. The first is already solved for y.",
      "y = 2x + 3 substitutes into x + y = 21: x + (2x + 3) = 21.",
      "3x + 3 = 21 gives x = 6; then y = 2(6) + 3 = 15.",
    ],
  },
  {
    n: 6, type: "short",
    question: "Solve by substitution: y = 4x - 5 and 2x + y = 7. Verify in both equations.",
    answer: "(2, 3). Work: 2x + (4x - 5) = 7 -> 6x = 12 -> x = 2; y = 4(2) - 5 = 3. Verification: 3 = 4(2) - 5 ✓ and 2(2) + 3 = 7 ✓.",
    accept: ["(2, 3)", "x = 2, y = 3"],
    hints: [
      "Standard shape: one isolated expression, one waiting equation.",
      "2x + (4x - 5) = 7: the x-coefficients total 6.",
      "6x - 5 = 7 gives 6x = 12, so x = 2; then y = 4(2) - 5 = 3.",
    ],
  },
  {
    n: 7, type: "short",
    question: "Solve by substitution, isolating a variable first: 5x + y = 17 and x + y = 5. Verify in both equations.",
    answer: "(3, 2). Work: from the first equation, y = 17 - 5x; substitute: x + (17 - 5x) = 5 -> -4x = -12 -> x = 3; y = 17 - 5(3) = 2. Verification: 5(3) + 2 = 17 ✓ and 3 + 2 = 5 ✓.",
    accept: ["(3, 2)", "x = 3, y = 2"],
    hints: [
      "Nothing is isolated - hunt for a variable with coefficient 1. The y in 5x + y = 17 qualifies.",
      "y = 17 - 5x. Put that in x + y = 5 and collect: the x terms combine to -4x.",
      "x + 17 - 5x = 5 gives -4x = -12, so x = 3; then y = 17 - 5(3) = 2.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Priya solves y = 2x + 3 and x + y = 9. She substitutes the expression back into the FIRST equation, writes 2x + 3 = 2x + 3, and concludes: \"Infinitely many solutions - everything works.\" Find Priya's error, then solve the system correctly and verify.",
    answer: "Priya substituted into the SAME equation the expression came from, which always produces an identity - true, but it eliminates nothing and proves nothing about the system. Correct work: substitute into the OTHER equation: x + (2x + 3) = 9 -> 3x = 6 -> x = 2; y = 2(2) + 3 = 7. Solution (2, 7). Verification: 7 = 2(2) + 3 ✓ and 2 + 7 = 9 ✓. (The system has exactly ONE solution.)",
    accept: ["She substituted into the source equation; correct solution (2, 7)", "(2, 7)"],
    hints: [
      "Priya's conclusion would mean the two graphs coincide. Do y = 2x + 3 and x + y = 9 (i.e. y = -x + 9) even have the same slope?",
      "The slopes are 2 and -1 - the lines cross once. The flaw is in her substitution step: she fed the expression back into its own equation. Where should it have gone?",
      "Substituting into x + y = 9: x + (2x + 3) = 9 gives 3x = 6, so x = 2 and y = 7.",
    ],
  },
  {
    n: 9, type: "short",
    question: "A rectangle's length l is 3 cm more than twice its width w. Its perimeter is 36 cm. Model as a system and solve by substitution.",
    answer: "System: l = 2w + 3 and 2l + 2w = 36. Work: 2(2w + 3) + 2w = 36 -> 6w + 6 = 36 -> 6w = 30 -> w = 5; l = 2(5) + 3 = 13. The rectangle is 13 cm by 5 cm. Verification: 13 = 2(5) + 3 ✓ and 2(13) + 2(5) = 36 ✓.",
    accept: ["13 cm by 5 cm", "l = 13 cm, w = 5 cm"],
    hints: [
      "\"3 more than twice\" gives one equation already solved for l; perimeter gives the other.",
      "Substitute (2w + 3) for l in 2l + 2w = 36 and expand carefully: 4w + 6 + 2w = 36.",
      "6w + 6 = 36 gives w = 5; then l = 2(5) + 3 = 13.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Solve y = (1/2)x + 2 and x + y = 8 by substitution, and verify your solution by substituting it into BOTH original equations, showing the arithmetic.",
    answer: "(4, 4). Work: x + ((1/2)x + 2) = 8 -> (3/2)x + 2 = 8 -> (3/2)x = 6 -> x = 4; y = (1/2)(4) + 2 = 4. Verification: (1/2)(4) + 2 = 2 + 2 = 4 ✓ and 4 + 4 = 8 ✓.",
    accept: ["(4, 4)", "x = 4, y = 4"],
    hints: [
      "A fractional coefficient changes the arithmetic, not the method: replace y, then clear the fraction by collecting x-terms.",
      "x + (1/2)x is (3/2)x. So (3/2)x + 2 = 8. Undo the +2 first.",
      "(3/2)x = 6 gives x = 4 (multiply both sides by 2/3); then y = (1/2)(4) + 2 = 4.",
    ],
  },
];
