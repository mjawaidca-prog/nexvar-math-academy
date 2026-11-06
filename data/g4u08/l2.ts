// Lesson G4U08 L2 - transcribed from curriculum/content/G4U08-shape-properties.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G4U08L2_GOAL =
  "I can give a triangle TWO names: one name from its side lengths (equilateral, isosceles, or scalene) and one name from its angles (right, acute, or obtuse).";

export const G4U08L2_VOCAB = [
  { term: "Equilateral triangle", def: "a triangle with all three sides equal in length." },
  { term: "Isosceles triangle", def: "a triangle with exactly two sides equal in length (in this unit, \"two equal sides\" triangles whose third side is different)." },
  { term: "Scalene triangle", def: "a triangle with no sides equal in length; all three sides are different." },
  { term: "Right angle", def: "a square corner: the benchmark angle (90°) that triangle angle names are measured against. A triangle with one right angle is a right triangle." },
];

export const G4U08L2_TEACHING = {
  workedExample:
    "A triangle has sides 5 cm, 5 cm, 8 cm. Step 1: Count the equal sides. Two sides match (5 and 5); the third is different. Step 2: All three equal -> equilateral. Exactly two equal -> isosceles. None equal -> scalene. Step 3: This triangle's side name is isosceles. Second example: sides 6 cm, 7 cm, 9 cm - no matches at all -> scalene. Say it plainly: the side name is decided by counting matches among the three measurements. Nothing else.",
  selfExplanation: {
    prompt: "Why is a triangle with sides 5, 5, 8 NOT equilateral?",
    choices: [
      "Equilateral needs all THREE sides equal - here only two match",
      "Because 8 is an even number",
    ],
    answer: "Equilateral needs all THREE sides equal - here only two match",
  },
  paired: "Name this triangle by side: sides 9 cm, 9 cm, 9 cm -> Equilateral",
  faded:
    "\"Sides 4, 6, 4: two sides match, so the side name is ___\" -> isosceles",
  visuals: {
    workedExample: {
      kind: "polygons",
      shapes: [{ preset: "isoscelesTriangle", sideLabels: ["5 cm", "8 cm", "5 cm"], equalSideGroups: [[0, 2]], label: "5 cm, 5 cm, 8 cm" }],
      caption: "Count the matches: two sides are 5 cm and the third is different, so the side name is isosceles.",
    } satisfies VisualSpec,
    paired: {
      kind: "polygons",
      shapes: [{ preset: "equilateralTriangle", sideLabels: ["9 cm", "9 cm", "9 cm"], equalSideGroups: [[0, 1, 2]] }],
      caption: "All three sides measure 9 cm — every side matches, so the name is equilateral.",
    } satisfies VisualSpec,
  },
};

export const G4U08L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A triangle has sides 12 cm, 12 cm, 12 cm. What is its side name?",
    answer: "Equilateral",
    visual: {
      kind: "polygons",
      shapes: [{ preset: "equilateralTriangle", sideLabels: ["12 cm", "12 cm", "12 cm"], equalSideGroups: [[0, 1, 2]] }],
      caption: "Three matches, not two: 12 cm, 12 cm, 12 cm are all equal.",
    },
    hints: [
      "Count the matches among the three measurements.",
      "All three measurements are the same number.",
      "Three matches is the \"all equal\" name.",
    ],
    wrongFeedback: "If you said isosceles, count again: isosceles is exactly two matches. Here all three sides match.",
  },
  {
    n: 2, type: "short",
    question: "A triangle has sides 5 cm, 7 cm, 10 cm. What is its side name?",
    answer: "Scalene",
    visual: {
      kind: "polygons",
      shapes: [{ preset: "scaleneTriangle", sideLabels: ["5 cm", "7 cm", "10 cm"] }],
      caption: "No tick marks anywhere: 5 cm, 7 cm and 10 cm are all different, so no sides are equal.",
    },
    hints: [
      "Look for any repeated measurement among the three.",
      "5, 7 and 10 are all different - zero matches.",
      "Zero matches has its own name.",
    ],
    wrongFeedback: "No matches at all is a real category, not a mistake: a triangle with all sides different is scalene.",
  },
  {
    n: 3, type: "mc",
    question: "A triangle has angles 100°, 35°, 45°. Its angle name is:",
    choices: ["Right triangle", "Acute triangle", "Obtuse triangle", "Equilateral triangle"], answer: "Obtuse triangle",
    visual: {
      kind: "triangle",
      angles: [45, 35, 100], angleLabels: ["45°", "35°", "100°"], sideLabels: [null, null, null],
      caption: "Test every angle against the 90° benchmark: one angle, 100°, is wider than a right angle.",
    },
    hints: [
      "Test each angle against the right-angle benchmark (90°).",
      "35° and 45° are smaller - but check the biggest angle before you decide.",
      "100° is bigger than a right angle, and ONE bigger angle settles the name.",
    ],
    wrongFeedback: "D is a side name, not an angle name - wrong list. And B fails because of the 100° angle: one obtuse angle makes the whole triangle obtuse.",
  },
  {
    n: 4, type: "short",
    question: "A triangle has angles 60°, 60°, 60°. What is its angle name?",
    answer: "Acute triangle", accept: ["Acute"],
    visual: {
      kind: "triangle",
      angles: [60, 60, 60], angleLabels: ["60°", "60°", "60°"], sideLabels: [null, null, null],
      caption: "Every angle is 60° — narrower than a right angle, all three of them.",
    },
    hints: [
      "Compare each angle with 90°.",
      "60 is less than 90 - and all three angles are 60.",
      "When ALL angles are smaller than a right angle, the name is...",
    ],
    wrongFeedback: "Equal angles do not make a right triangle. The test is size against 90°, not whether the angles match each other.",
  },
  {
    n: 5, type: "short",
    question: "A triangular flag has sides 30 cm, 30 cm, and 40 cm. What is the flag's side name?",
    answer: "Isosceles",
    visual: {
      kind: "polygons",
      shapes: [{ preset: "isoscelesTriangle", sideLabels: ["30 cm", "40 cm", "30 cm"], equalSideGroups: [[0, 2]] }],
      caption: "The flag's matching pair is 30 cm and 30 cm; the 40 cm side stands alone.",
    },
    hints: [
      "Count matches in 30, 30, 40.",
      "One pair matches; the third side is different.",
      "Exactly two matching sides is the name...",
    ],
    wrongFeedback: "Two matches is not \"almost equilateral\" - it has its own name: isosceles.",
  },
  {
    n: 6, type: "short",
    question: "A triangle has one angle of exactly 90°, and its sides are 6 cm, 8 cm, 10 cm (all different lengths). Give BOTH of its names.",
    answer: "Scalene right triangle", accept: ["Scalene (side name - no sides equal) and right (angle name - one right angle): a scalene right triangle", "Scalene and right"],
    visual: {
      kind: "triangle",
      legs: [8, 6], sideLabels: ["8 cm", "10 cm", "6 cm"], angleLabels: ["90°", null, null],
      caption: "Two tests, two names: no sides match (6, 8, 10), and the square corner marks one right angle.",
    },
    hints: [
      "Do the two tests separately: first count side matches.",
      "Sides: zero matches. Angles: one angle is exactly a right angle.",
      "Combine the two results: zero-match side name + right angle name.",
    ],
    wrongFeedback: "Every triangle in this lesson gets two names. If you gave only one, run the test you skipped.",
  },
  {
    n: 7, type: "short",
    question: "True or false: a triangle can be both isosceles and obtuse.",
    answer: "True", accept: ["True - for example, sides 4 cm, 4 cm, 7 cm with angles 100°, 40°, 40°: two equal sides AND one angle bigger than a right angle"],
    hints: [
      "The side name and the angle name come from different tests - can a triangle pass one of each?",
      "Build the example: two equal sides, and make one angle 100°. The other two angles are 40° each.",
      "That triangle is isosceles AND obtuse - so the statement is...",
    ],
    wrongFeedback: "Side names and angle names are independent. A triangle always has one of each - any pairing is possible.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Max says a triangle with sides 5 cm, 5 cm, 9 cm is equilateral \"because two sides are equal.\" What is the correct side name?",
    answer: "Isosceles", accept: ["Equilateral means ALL THREE sides equal. Here only two sides match (5 and 5) and the third is 9, so the triangle is isosceles, not equilateral."],
    visual: {
      kind: "polygons",
      shapes: [{ preset: "isoscelesTriangle", sideLabels: ["5 cm", "9 cm", "5 cm"], equalSideGroups: [[0, 2]] }],
      caption: "Max stopped counting at two matches. The 9 cm side breaks 'all equal' — two matches is isosceles.",
    },
    hints: [
      "What does equilateral demand of ALL three sides?",
      "Compare all three measurements: 5, 5, 9 - the 9 breaks the \"all equal\" rule.",
      "Two matches has its own name - give it.",
    ],
    wrongFeedback: "\"Two equal\" and \"all equal\" are different claims with different names. Max stopped counting at two.",
  },
  {
    n: 9, type: "short",
    question: "A triangular roof truss has sides 4 m, 5 m, 6 m and angles 41°, 56°, 83°. Give both of its names.",
    answer: "Scalene acute triangle", accept: ["Scalene (all sides different) and acute (all angles smaller than a right angle): a scalene acute triangle", "Scalene and acute"],
    visual: {
      kind: "polygons",
      shapes: [{ preset: "scaleneTriangle", sideLabels: ["4 m", "5 m", "6 m"] }],
      caption: "The truss's sides are all different — 4 m, 5 m, 6 m — so its side name comes from zero matches.",
    },
    hints: [
      "Side test first: any matches among 4, 5, 6?",
      "No matches. Angle test: is any angle equal to or bigger than 90°? The biggest is 83°.",
      "All angles under the benchmark + no side matches - combine the two names.",
    ],
    wrongFeedback: "Run both tests every time. The angles 41, 56, 83 are ALL smaller than a right angle - no angle reaches 90, so it cannot be right or obtuse.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A triangle has sides 7 cm, 7 cm, 7 cm and angles 60°, 60°, 60°. Give both names and the evidence for each.",
    answer: "Equilateral acute triangle", accept: ["Equilateral - all three sides measure 7 cm, so all sides are equal. Acute - all three angles measure 60°, which is smaller than a right angle (90°), so every angle is acute-sized. Full name: an equilateral acute triangle.", "Equilateral and acute", "Equilateral, acute"],
    visual: {
      kind: "triangle",
      angles: [60, 60, 60], angleLabels: ["60°", "60°", "60°"], sideLabels: ["7 cm", "7 cm", "7 cm"], equalSides: [0, 1, 2],
      caption: "Evidence for both names: three sides of 7 cm (all ticked equal), and three angles of 60°, each smaller than a right angle.",
    },
    hints: [
      "Side evidence first: what do the three identical measurements prove?",
      "Angle evidence: compare 60° with the right-angle benchmark.",
      "Write both names, each with its measurement evidence attached.",
    ],
    wrongFeedback: "Run both tests. Sides: 7, 7, 7 - all equal, so the side name is equilateral. Angles: 60°, 60°, 60° - all smaller than 90°, so the angle name is acute.",
  },
];
