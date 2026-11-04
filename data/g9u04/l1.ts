// Lesson G9U04 L1 - transcribed from curriculum/content/G9U04-quadratics-inequalities.md
import type { PracticeItem } from "../u04";

export const G9U04L1_GOAL =
  "I can solve an equation of the form x² = a, give both solutions as exact square roots, and state whether the equation has two solutions, one solution, or no real solution - and prove each solution by substitution.";

export const G9U04L1_VOCAB = [
  { term: "Quadratic equation", def: "an equation whose highest power of the variable is 2, like x² = 25. (A linear equation has highest power 1 and exactly one solution; a quadratic can have more.)" },
  { term: "Square root", def: "√a is the number that, multiplied by itself, gives a: √25 = 5 because 5 x 5 = 25. The √ symbol always names the non-negative root." },
  { term: "Plus-or-minus (±)", def: "shorthand for \"both the positive and the negative value\": x = ±5 means x = 5 or x = -5." },
  { term: "No real solution", def: "the honest answer when no real number can make the equation true, as with x² = -9: squaring any real number gives 0 or a positive number, never a negative." },
];

export const G9U04L1_TEACHING = {
  workedExample:
    "Solve x² = 25. Step 1: Read the question: \"Which numbers, multiplied by themselves, give 25?\" Step 2: 5 x 5 = 25, so x = 5 is a solution. But (-5) x (-5) = 25 as well - a negative times a negative is positive - so x = -5 is ALSO a solution. Step 3: Write the solution set with both: x = 5 or x = -5, shortened to x = ±5. On the number line: two points, at 5 and at -5, the same distance from 0. Step 4: Verify BOTH in the original: 5² = 25. (-5)² = 25. Say it plainly: a linear equation asks \"which one number?\" and gets one answer. A squared variable hides its sign - squaring erases it - so the unsquared answer comes in a ± pair. Forgetting the negative solution is the most common error in this unit, and substitution is how you catch it.",
  selfExplanation: {
    prompt: "x² = 25 has two solutions, but x + 2 = 25 has only one, because...",
    choices: [
      "Squaring erases the sign - both 5 and -5 square to 25 - while adding 2 keeps the sign visible, so only one value can work",
      "Quadratic equations always have exactly two answers no matter what",
    ],
    answer: "Squaring erases the sign - both 5 and -5 square to 25 - while adding 2 keeps the sign visible, so only one value can work",
  },
  paired: "Solve x² = 49 and verify both solutions -> x = 7 or x = -7 (x = ±7); check: 7² = 49 and (-7)² = 49",
  faded:
    "\"x² = 81: both solutions are x = ± ___\" -> 9",
};

export const G9U04L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Solve x² = 36.",
    answer: "x = 6 or x = -6 (x = ±6)", accept: ["x = ±6", "6 and -6", "±6"],
    hints: [
      "Which numbers, multiplied by themselves, give 36 - is there more than one?",
      "Picture the number line: the solutions sit the same distance from 0 on both sides. 6 sits there; who is its mirror?",
      "Take square roots of both sides and attach both signs: x = ±√36 - now evaluate the root.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Solve x² = 121.",
    answer: "x = ±11", accept: ["x = 11 or x = -11", "11 and -11"],
    hints: [
      "121 is a perfect square - whose?",
      "11 x 11 = 121, and the negative twin squares to the same value.",
      "x = ±√121 - evaluate the root.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "How many real solutions does x² = -16 have?",
    choices: ["Two", "One", "None", "Four"], answer: "None",
    hints: [
      "Try to build one: pick any number, square it - can the result ever be negative?",
      "Positive x positive is positive, negative x negative is positive, and 0² = 0. The square can never land on -16.",
      "No real number works - choose the option that says the count is zero.",
    ],
  },
  {
    n: 4, type: "short",
    question: "Solve x² = 13, giving exact solutions.",
    answer: "x = √13 or x = -√13 (x = ±√13); two solutions (about ±3.61)",
    accept: ["x = ±√13", "x = +/- sqrt(13)", "±√13"],
    hints: [
      "Is 13 a perfect square? Check the neighbours: 3² and 4².",
      "9 < 13 < 16, so √13 lives between 3 and 4 and does not simplify to a whole number - exact form keeps the √.",
      "Write both signed roots exactly: x = ±√13.",
    ],
  },
  {
    n: 5, type: "short",
    question: "A square tile has area 64 cm². What is the side length of the tile?",
    answer: "8 cm", accept: ["8 cm (from s² = 64, s = ±8; a length cannot be negative, so s = 8 cm)", "8"],
    hints: [
      "Area of a square is side x side. What equation does the tile give you?",
      "s² = 64. Solve it fully first - both mathematical solutions - then ask which one a length can be.",
      "s = ±√64; keep the positive root for the length.",
    ],
  },
  {
    n: 6, type: "short",
    question: "Solve x² = 9/25, giving exact solutions.",
    answer: "x = 3/5 or x = -3/5 (x = ±3/5)", accept: ["x = ±3/5", "±3/5"],
    hints: [
      "A fraction's square root: root the numerator and the denominator separately. Whose squares are 9 and 25?",
      "3² = 9 and 5² = 25, so the positive root is 3/5 - and the sign erasure still applies.",
      "x = ±√(9/25) - evaluate the root of the numerator and of the denominator, then attach both signs.",
    ],
  },
  {
    n: 7, type: "short",
    question: "Solve x² = 0 and state how many solutions the equation has.",
    answer: "x = 0; exactly one solution", accept: ["0; one solution", "x = 0, one"],
    hints: [
      "Which number multiplied by itself gives 0?",
      "Only 0 does - and here the + and - versions are the same number, so the pair collapses to one.",
      "The solution set is the single value 0.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Priya solves x² = 81 and writes \"x = 9\". Her answer is incomplete. Explain what is missing, give the full solution, and verify the part she missed.",
    answer: "Priya dropped the negative solution. Squaring erases sign: (-9)² = 81 as well, so the full solution is x = 9 or x = -9. Verification of the missed solution: (-9)² = (-9) x (-9) = 81.",
    accept: ["x = 9 or x = -9 (x = ±9)", "x = ±9"],
    hints: [
      "Judge before judging the method: substitute a negative number with the same size - what does (-9)² give?",
      "(-9)² = 81, so -9 satisfies the equation too. An equation's solution means EVERY value that works.",
      "The full solution attaches both signs to the root: x = ±√81 - evaluate it, and verify the negative one by substitution.",
    ],
    wrongFeedback:
      "9 works - and so does -9, because (-9)² = 81 too. Squaring erases the sign, so unsquaring must restore it: a positive a always gives a ± pair. Substitute the negative one yourself and watch it check.",
  },
  {
    n: 9, type: "short",
    question: "A square garden plot has area 45 m². Write and solve an equation for its exact side length.",
    answer: "s² = 45, so s = √45 m (about 6.7 m); the negative root is rejected because a length is positive",
    accept: ["s = √45 m", "sqrt(45) m", "√45"],
    hints: [
      "Same model as Q5: side squared equals area.",
      "45 is not a perfect square (36 < 45 < 49), so the exact answer keeps its root sign - do not round it away.",
      "s = √45 - state it exactly, reject the negative root for a length, and give the decimal only as an approximation.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Solve x² = 18 and x² = -18. For each, state the number of solutions and verify one solution of the first equation by substitution.",
    answer: "x² = 18: x = ±√18, two solutions; check: (√18)² = 18. x² = -18: no real solution, because a square is never negative.",
    accept: ["x = ±√18 (two solutions); no real solution", "±sqrt(18); none"],
    hints: [
      "The sign of a decides the count before you solve - classify both equations first.",
      "18 > 0 - a ± pair in exact form. -18 < 0 - the square cannot reach it.",
      "For the first: x = ±√18 - verify by squaring one root. For the second: write the count and the reason.",
    ],
  },
];
