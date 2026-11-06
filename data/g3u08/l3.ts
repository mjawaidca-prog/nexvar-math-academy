// Lesson G3U08 L3 - transcribed from curriculum/content/G3U08-polygons.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G3U08L3_GOAL =
  "I can classify a polygon as regular or irregular. A regular polygon has ALL sides equal AND ALL angles equal - I check both, every time.";

export const G3U08L3_VOCAB = [
  { term: "Regular polygon", def: "a polygon whose sides are all equal AND whose angles are all equal, like a square or a stop-sign octagon." },
  { term: "Irregular polygon", def: "a polygon that fails at least one of those tests: some sides differ, or some angles differ (or both)." },
  { term: "Equal sides", def: "(from L1) sides with exactly the same length, checked against each other." },
  { term: "Equal angles", def: "(from L2) angles with exactly the same opening, checked against each other or against a shared referent." },
];

export const G3U08L3_TEACHING = {
  workedExample:
    "Classify two shapes. Shape 1 - a square: Side test: all 4 sides equal. Angle test: all 4 angles are right angles, so all equal. BOTH tests pass -> the square is a regular quadrilateral. Shape 2 - a triangle with every side 6 cm and every angle the same opening: side test passes, angle test passes -> regular triangle. Say it plainly: regular is a two-key lock. One key is equal sides. The other key is equal angles. The lock opens only when both keys turn.",
  selfExplanation: {
    prompt: "A rectangle (not a square) passes the angle test - all 4 angles are equal right angles. Why is it still irregular?",
    choices: [
      "Regular needs both tests — its sides are not all equal, so it fails.",
      "Because only squares can be regular",
    ],
    answer: "Regular needs both tests — its sides are not all equal, so it fails.",
  },
  paired: "A pentagon has all 5 sides 4 cm long and all 5 angles equal. Regular or irregular? -> Regular (both tests pass)",
  faded:
    "\"A shape has all sides equal, but one angle is bigger than the others. It fails the angle test, so it is ___.\" -> irregular",
  visuals: {
    workedExample: {
      kind: "polygons",
      shapes: [
        { preset: "square", equalSideGroups: [[0, 1, 2, 3]], rightAngles: [0, 1, 2, 3], label: "Shape 1 — square" },
        { preset: "equilateralTriangle", equalSideGroups: [[0, 1, 2]], label: "Shape 2 — triangle" },
      ],
      caption: "Both shapes pass BOTH tests — every side ticked equal, every angle equal. Regular is a two-key lock, and both keys turn.",
    } satisfies VisualSpec,
    paired: {
      kind: "polygons",
      shapes: [
        { preset: "regularPentagon", equalSideGroups: [[0, 1, 2, 3, 4]], label: "pentagon" },
      ],
      caption: "All 5 sides equal and all 5 angles equal: a regular pentagon.",
    } satisfies VisualSpec,
  },
  teaching2: {
    workedExample:
      "Classify a diamond shape (a rhombus that is not a square): all 4 sides are equal - the side test passes with room to spare. Now the angle test: two opposite angles are wide openings, and the other two are narrow openings. The angles are NOT all equal. One failed test is enough: the diamond is irregular. Mirror case: a hexagon drawn with all angles equal but one side clearly shorter than the others fails the side test - irregular, even though its angles are perfect.",
    selfExplanation: {
      prompt: "Why is 'all sides equal' not enough to call a polygon regular?",
      choices: [
        "Because regularity is about the whole shape: the angles must also be checked, and one unequal angle makes it irregular",
        "Because side lengths are not real properties",
      ],
      answer: "Because regularity is about the whole shape: the angles must also be checked, and one unequal angle makes it irregular",
    },
    paired: "A hexagon has all 6 sides equal, but its angles are not all equal. Regular or irregular? -> Irregular (angle test fails)",
    faded:
      "\"To be regular, a polygon needs equal ___ AND equal ___.\" -> sides; angles",
  },
};

export const G3U08L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A hexagon has all sides 3 cm and all angles equal. Regular or irregular?",
    answer: "Regular", accept: ["regular"],
    hints: [
      "How many tests does 'regular' have?",
      "Run them in order: sides first, then angles, using exactly what the item tells you.",
      "Both statements say 'all equal' - two passes.",
    ],
    wrongFeedback:
      "Run both tests: sides all equal, angles all equal. Two passes mean regular.",
  },
  {
    n: 2, type: "short",
    question: "A quadrilateral has all sides 8 cm, but two of its angles are wide and two are narrow. Regular or irregular?",
    answer: "Irregular", accept: ["irregular"],
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "rhombus", w: 8, h: 5, equalSideGroups: [[0, 1, 2, 3]], angleLabels: ["wide", "narrow", "wide", "narrow"], label: "quadrilateral — all sides 8 cm" },
      ],
      caption: "Every side is ticked equal — but look at the angles: two wide, two narrow. One key turns; the lock stays shut. Irregular.",
    },
    hints: [
      "The sides are perfect. What is the second test?",
      "Wide and narrow openings: are those 'all equal'?",
      "One failed test means one verdict.",
    ],
    wrongFeedback:
      "The side test passes, but the angle test fails - wide and narrow angles are not all equal. One failed test settles it.",
  },
  {
    n: 3, type: "short",
    question: "A hexagon has all angles equal, but one side is shorter than the other five. Regular or irregular?",
    answer: "Irregular", accept: ["irregular"],
    hints: [
      "Which test does 'all angles equal' pass - and which test is still open?",
      "One side is shorter. What does the side test say?",
      "A failed side test settles the classification.",
    ],
    wrongFeedback:
      "Equal angles are only one key. A shorter side fails the side test, so the shape is irregular.",
  },
  {
    n: 4, type: "short",
    question: "What two things must BOTH be true for a polygon to be regular?",
    answer: "All sides equal AND all angles equal", accept: ["All sides equal and all angles equal"],
    hints: [
      "Think of the two-key lock from the lesson. What is each key?",
      "One key is about lengths; the other is about openings at vertices.",
      "Name both: sides..., angles...",
    ],
    wrongFeedback:
      "Two keys: equal sides and equal angles. If your answer names only one, it is only half the rule.",
  },
  {
    n: 5, type: "mc",
    question: "Which shape is regular?",
    choices: ["A rectangle with sides 6 cm, 4 cm, 6 cm, 4 cm", "A square with all sides 5 cm and 4 right angles", "A triangle with sides 3 cm, 4 cm, 5 cm", "A pentagon with all sides equal but angles that are not all equal"], answer: "A square with all sides 5 cm and 4 right angles",
    hints: [
      "Eliminate with the side test first: which options have all sides equal?",
      "B) and D) survive the side test. Now the angle test on those two.",
      "D)'s angles are not all equal. B) has 4 right angles - all equal.",
    ],
    wrongFeedback:
      "A) fails the side test. C) fails both tests. D) fails the angle test. Only B) passes both.",
  },
  {
    n: 6, type: "mc",
    question: "A stop sign is a regular octagon. Which statement describes it correctly?",
    choices: ["It has 8 sides, all equal", "It has 8 sides, all different", "It has 6 sides, all equal", "It has 4 sides, all equal"], answer: "It has 8 sides, all equal",
    hints: [
      "Two facts are packed in 'regular octagon.' Split them: the count word and the regular word.",
      "Octagon gives the count; regular gives the comparison.",
      "Count = 8; comparison = all equal.",
    ],
    wrongFeedback:
      "Octagon means 8 sides, and regular means they are all equal (and so are the angles).",
  },
  {
    n: 7, type: "short",
    question: "A quadrilateral tile has all sides 10 cm, with two wide angles and two sharp angles. Is the tile regular or irregular?",
    answer: "Irregular", accept: ["irregular"],
    hints: [
      "Which test do the equal sides pass? Which test is described by 'two wide and two sharp'?",
      "Wide is not sharp, so the angle collection is not all equal.",
      "A failed angle test gives the verdict.",
    ],
    wrongFeedback:
      "Do not let the equal sides rush you: the angles are two wide and two sharp - not all equal. The angle test fails.",
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Kai says: \"A rectangle is a regular polygon because all its angles are equal right angles.\" What is Kai's error?",
    choices: ["He checked only the angles — a rectangle's sides are not all equal, so it is irregular", "Kai is right — equal angles make a polygon regular", "Rectangles are regular only when they are long"], answer: "He checked only the angles — a rectangle's sides are not all equal, so it is irregular",
    hints: [
      "Kai's fact is true - the angles ARE equal. So what did he skip?",
      "Regular is a two-test rule. Run the test Kai skipped, on a rectangle's sides: 6, 4, 6, 4 style.",
      "Sides not all equal -> the classification fails. That skip is the error.",
    ],
    wrongFeedback:
      "One passing test is not a classification. Name both tests, then run both, before you decide.",
  },
  {
    n: 9, type: "short",
    question: "A polygon has 5 sides, all equal, and 5 angles, all equal. What is the polygon called, and is it regular?",
    answer: "A regular pentagon - yes, it is regular", accept: ["Regular pentagon", "a regular pentagon"],
    hints: [
      "First the name: count the sides.",
      "Now the verdict: run both tests on what the item states.",
      "Five sides = pentagon; two passes = regular.",
    ],
    wrongFeedback:
      "5 sides names it a pentagon; passing both tests makes it regular. Name and verdict, both parts.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A hexagon has all 6 sides equal. Is that enough to call it regular? What else must you check?",
    answer: "No - you must also check that all 6 angles are equal", accept: ["No; check that all the angles are equal too", "No - not enough; the angles must also be checked", "No, you must check the angles are all equal"],
    hints: [
      "Equal sides turn one key. What is the other key?",
      "Until the angles are checked, the classification is undecided - not regular-by-default.",
      "Name the unchecked test: all angles equal.",
    ],
    wrongFeedback:
      "The gate needs the missing test named: sides are only half the rule.",
  },
];
