// Lesson G9U04 L1 - transcribed from curriculum/content/G9U04-quadratics-inequalities.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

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
      "Squaring erases sign: both 5 and -5 square to 25. Adding 2 keeps the sign, so only one value works",
      "Quadratic equations always have exactly two answers no matter what",
      "Because -5 is not a real solution since squares use only positive numbers",
    ],
    answer: "Squaring erases sign: both 5 and -5 square to 25. Adding 2 keeps the sign, so only one value works",
  },
  paired: "Solve x² = 49 and verify both solutions -> x = 7 or x = -7 (x = ±7); check: 7² = 49 and (-7)² = 49",
  faded:
    "\"x² = 81: both solutions are x = ± ___\" -> 9",
  visuals: {
    workedExample: {
      kind: "numberLine",
      min: -7, max: 7, step: 1,
      points: [{ value: -5, label: "-5" }, { value: 5, label: "5" }],
      caption:
        "The two solutions of x² = 25 on the number line: 5 and -5, the same distance from 0 on opposite sides. Squaring erases the sign, so the solutions come as a mirrored pair — x = ±5.",
    } satisfies VisualSpec,
    paired: {
      kind: "numberLine",
      min: -9, max: 9, step: 1,
      points: [{ value: -7, label: "-7" }, { value: 7, label: "7" }],
      caption:
        "x² = 49 solved on the line: the pair -7 and 7, mirrored about 0. Both check in the original: 7² = 49 and (-7)² = 49.",
    } satisfies VisualSpec,
  },
};

export const G9U04L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Solve x² = 36.",
    answer: "x = 6 or x = -6 (x = ±6)", accept: ["x = ±6", "6 and -6", "±6"],
    visual: {
      kind: "numberLine",
      min: -8, max: 8, step: 1,
      points: [{ value: -6, label: "?", tone: "attention" }, { value: 6, label: "?", tone: "attention" }],
      caption:
        "The solutions of x² = 36 come as a mirrored pair — two ? points the same distance from 0 on opposite sides. Read the distance off the axis: that distance, with both signs, is the solution.",
    },
    hints: [
      "Which numbers, multiplied by themselves, give 36 - is there more than one?",
      "Picture the number line: the solutions sit the same distance from 0 on both sides. 6 sits there; who is its mirror?",
      "Take square roots of both sides and attach both signs: x = ±√36 - now evaluate the root.",
    ],
    wrongFeedback:
      "√36 = 6, and squaring erases sign, so the negative twin works too: x = 6 or x = -6 (x = ±6). One root alone is only half the solution set.",
  },
  {
    n: 2, type: "short",
    question: "Solve x² = 121.",
    answer: "x = ±11", accept: ["x = 11 or x = -11", "11 and -11"],
    visual: {
      kind: "numberLine",
      min: -13, max: 13, step: 1,
      points: [{ value: -11, label: "?", tone: "attention" }, { value: 11, label: "?", tone: "attention" }],
      caption:
        "A mirrored pair of ? points for x² = 121. 121 is a perfect square — read the pair's distance from 0 off the axis and give both signed solutions.",
    },
    hints: [
      "121 is a perfect square - whose?",
      "11 x 11 = 121, and the negative twin squares to the same value.",
      "x = ±√121 - evaluate the root.",
    ],
    wrongFeedback:
      "121 = 11², so x = ±11 - both signs, because (-11)² = 121 as well.",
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
    wrongFeedback:
      "A square is never negative, so x² = -16 has no real solutions - none, not a ± pair. Check the target's sign before reaching for roots.",
  },
  {
    n: 4, type: "short",
    question: "Solve x² = 13, giving exact solutions.",
    answer: "x = √13 or x = -√13 (x = ±√13); two solutions (about ±3.61)",
    accept: ["x = ±√13", "x = +/- sqrt(13)", "±√13"],
    visual: {
      kind: "numberLine",
      min: -5, max: 5, step: 1,
      points: [{ value: -3.61, label: "?", tone: "attention" }, { value: 3.61, label: "?", tone: "attention" }],
      caption:
        "The ? pair for x² = 13 stands between the 3 and 4 marks — 13 is not a perfect square (9 < 13 < 16), so the pair never lands on a whole-number tick. Keep the root sign and give both exact solutions.",
    },
    hints: [
      "Is 13 a perfect square? Check the neighbours: 3² and 4².",
      "9 < 13 < 16, so √13 lives between 3 and 4 and does not simplify to a whole number - exact form keeps the √.",
      "Write both signed roots exactly: x = ±√13.",
    ],
    wrongFeedback:
      "13 is not a perfect square, so keep the exact form: x = ±√13 (two solutions, about ±3.61). Do not round the root away.",
  },
  {
    n: 5, type: "short",
    question: "A square tile has area 64 cm². What is the side length of the tile?",
    answer: "8 cm", accept: ["8 cm (from s² = 64, s = ±8; a length cannot be negative, so s = 8 cm)", "8"],
    visual: {
      kind: "polygons",
      shapes: [{ preset: "square", sideLabels: ["?", "?", "?", "?"], areaLabel: "64 cm²" }],
      caption:
        "The square tile: its covering is 64 cm² and every side is the same ? length, so the side squared is 64. Solve s² = 64 fully first — then keep the sign a length can have.",
    },
    hints: [
      "Area of a square is side x side. What equation does the tile give you?",
      "s² = 64. Solve it fully first - both mathematical solutions - then ask which one a length can be.",
      "s = ±√64; keep the positive root for the length.",
    ],
    wrongFeedback:
      "Side² = area: s² = 64, so s = 8 cm. A length takes the positive root only - the -8 solution belongs to the equation, not to the tile.",
  },
  {
    n: 6, type: "short",
    question: "Solve x² = 9/25, giving exact solutions.",
    answer: "x = 3/5 or x = -3/5 (x = ±3/5)", accept: ["x = ±3/5", "±3/5"],
    visual: {
      kind: "polygons",
      shapes: [{ preset: "square", sideLabels: ["?", "?", "?", "?"], areaLabel: "9/25" }],
      caption:
        "A square whose covering is 9/25: its ? side, times itself, gives 9/25. Root the top and the bottom separately — 9 is 3² and 25 is 5² — then attach both signs to the side.",
    },
    hints: [
      "A fraction's square root: root the numerator and the denominator separately. Whose squares are 9 and 25?",
      "3² = 9 and 5² = 25, so the positive root is 3/5 - and the sign erasure still applies.",
      "x = ±√(9/25) - evaluate the root of the numerator and of the denominator, then attach both signs.",
    ],
    wrongFeedback:
      "Take the root of numerator and denominator separately: √(9/25) = 3/5, with both signs: x = ±3/5.",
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
    wrongFeedback:
      "x² = 0 gives x = 0 - exactly one solution, because +0 and -0 are the same number. The ± pair collapses only at 0.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Priya solves x² = 100 and writes \"x = 10\". Her answer is incomplete. Explain what is missing, give the full solution, and verify the part she missed.",
    answer: "Priya dropped the negative solution. Squaring erases sign: (-10)² = 100 as well, so the full solution is x = 10 or x = -10. Verification of the missed solution: (-10)² = (-10) x (-10) = 100.",
    accept: ["x = 10 or x = -10 (x = ±10)", "x = ±10"],
    visual: {
      kind: "numberLine",
      min: -12, max: 12, step: 1,
      points: [{ value: -10, label: "?", tone: "attention" }, { value: 10, label: "?", tone: "attention" }],
      caption:
        "Two ? points, mirrored about 0 — x² = 100 is satisfied at BOTH of them. Priya reported only one. Name the pair, and verify the point she missed by substitution.",
    },
    hints: [
      "Judge before judging the method: substitute a negative number with the same size - what does (-10)² give?",
      "(-10)² = 100, so -10 satisfies the equation too. An equation's solution means EVERY value that works.",
      "The full solution attaches both signs to the root: x = ±√100 - evaluate it, and verify the negative one by substitution.",
    ],
    wrongFeedback:
      "10 works - and so does -10, because (-10)² = 100 too. Squaring erases the sign, so unsquaring must restore it: a positive a always gives a ± pair. Substitute the negative one yourself and watch it check.",
  },
  {
    n: 9, type: "short",
    question: "A square garden plot has area 45 m². Write and solve an equation for its exact side length.",
    answer: "s² = 45, so s = √45 m (about 6.7 m); the negative root is rejected because a length is positive",
    accept: ["s = √45 m", "sqrt(45) m", "√45"],
    visual: {
      kind: "polygons",
      shapes: [{ preset: "square", sideLabels: ["?", "?", "?", "?"], areaLabel: "45 m²" }],
      caption:
        "The square garden plot: covering 45 m², every side the same ? length, so s² = 45. 45 is not a perfect square (36 < 45 < 49), so the exact side keeps its root sign — give the decimal only as an approximation, and reject the negative root for a length.",
    },
    hints: [
      "Same model as Q5: side squared equals area.",
      "45 is not a perfect square (36 < 45 < 49), so the exact answer keeps its root sign - do not round it away.",
      "s = √45 - state it exactly, reject the negative root for a length, and give the decimal only as an approximation.",
    ],
    wrongFeedback:
      "s² = 45, so s = √45 m exactly (about 6.7 m). The negative root is rejected because a length is positive - and 45 is not a perfect square, so do not invent a whole-number answer.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Solve x² = 18 and x² = -18. For each, state the number of solutions and verify one solution of the first equation by substitution.",
    answer: "x = ±√18 (two solutions); no real solution",
    accept: ["±sqrt(18); none", "x = ±√18 (two solutions); no real solution"],
    hints: [
      "The sign of a decides the count before you solve - classify both equations first.",
      "18 > 0 - a ± pair in exact form. -18 < 0 - the square cannot reach it.",
      "For the first: x = ±√18 - verify by squaring one root. For the second: write the count and the reason.",
    ],
    wrongFeedback:
      "Read the target's sign first. x² = 18 is positive: a ± pair in exact form, x = ±√18 - check (√18)² = 18. x² = -18 asks a square to be negative, which no real number can do: no real solution.",
  },
];
