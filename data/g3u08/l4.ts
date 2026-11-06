// Lesson G3U08 L4 - transcribed from curriculum/content/G3U08-polygons.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G3U08L4_GOAL =
  "I can sort polygons by one property rule and say what the rule is.";

export const G3U08L4_VOCAB = [
  { term: "Property", def: "a fact about a shape that can be checked: its number of sides, whether sides are parallel, whether angles are right angles." },
  { term: "Sorting rule", def: "the one property test that decides which group a shape joins: 'has parallel sides' is a sorting rule." },
  { term: "Group", def: "the set of shapes that pass the rule's test (and the set that does not)." },
  { term: "Belong", def: "a shape belongs in a group when it passes that group's test - not because it looks like the others." },
];

export const G3U08L4_TEACHING = {
  workedExample:
    "Four shape cards, described in words: A - a triangle with all sides equal. B - a square. C - a pentagon with all sides and all angles equal. D - a rectangle with sides 6 cm, 4 cm, 6 cm, 4 cm. The rule: 'all sides equal.' Test each card against the rule, one at a time: A - all sides equal, in. B - all sides equal, in. C - all sides equal, in. D - sides are 6, 4, 6, 4: NOT all equal, out. Group 'all sides equal' = {A, B, C}; D sits outside. Say it plainly: sorting is just the property test from L1-L3, run on every card. The rule never changes mid-sort.",
  selfExplanation: {
    prompt: "Why was card D left out, even though it has SOME equal sides?",
    choices: [
      "The rule says ALL sides equal — D's sides match only in opposite pairs.",
      "Because some equal sides are enough for quadrilaterals",
    ],
    answer: "The rule says ALL sides equal — D's sides match only in opposite pairs.",
  },
  paired: "New rule: 'has a right angle.' Cards: a right triangle (one book-corner angle), a square, a regular pentagon (no right angles), an equilateral triangle (no right angles). Which cards are in? -> The right triangle and the square",
  faded:
    "\"Rule: 'has parallel sides.' A square is in. A triangle is ___.\" -> out (a triangle has no parallel sides)",
  visuals: {
    workedExample: {
      kind: "polygons",
      shapes: [
        { preset: "equilateralTriangle", label: "A" },
        { preset: "square", label: "B" },
        { preset: "regularPentagon", label: "C" },
        { preset: "rectangle", w: 6, h: 4, sideLabels: ["6 cm", "4 cm", "6 cm", "4 cm"], label: "D" },
      ],
      caption: "Rule: all sides equal. A — in. B — in. C — in. D's sides go 6, 4, 6, 4: out. The rule never changes mid-sort.",
    } satisfies VisualSpec,
    paired: {
      kind: "polygons",
      shapes: [
        // The preset's right angle sits at vertex 2 (bottom-left); the marker
        // goes on the true corner (spec shorthand said [0] — see Stage D log).
        { preset: "rightTriangle", rightAngles: [2], label: "right triangle" },
        { preset: "square", label: "square" },
        { preset: "regularPentagon", label: "regular pentagon" },
        { preset: "equilateralTriangle", label: "equilateral triangle" },
      ],
      caption: "New rule: has a right angle. Only the shapes carrying the little square corner belong.",
    } satisfies VisualSpec,
  },
  teaching2: {
    workedExample:
      "A finished sort: Group 1: a square and a rectangle. Group 2: a triangle and a regular pentagon. Hunt for a property that is true of EVERY Group 1 shape and false of EVERY Group 2 shape. Test the cleanest property first: number of sides. Square: 4. Rectangle: 4. Triangle: 3. Pentagon: 5. The rule is 'has 4 sides' (Group 1 is the quadrilaterals). Say it plainly: to describe a rule, find a property that fits all of one group and none of the other - then say it in one short sentence.",
    selfExplanation: {
      prompt: "A classmate says the rule for the sort above is 'shapes I like.' Why is that not a sorting rule?",
      choices: [
        "A sorting rule must be a checkable property - anyone must be able to test a new shape and get the same grouping",
        "Because the teacher picks all rules",
      ],
      answer: "A sorting rule must be a checkable property - anyone must be able to test a new shape and get the same grouping",
    },
    paired: "Group 1: an equilateral triangle, a square, a regular pentagon. Group 2: a rectangle and a triangle with all sides different. What is the rule? -> Group 1 is the regular polygons (Group 2 shapes are both irregular)",
    faded:
      "\"Group 1: a hexagon and an octagon. Group 2: a triangle, a quadrilateral, and a pentagon. The rule is: Group 1 shapes have more than ___ sides.\" -> five (6 and 8 are more than 5; 3, 4, and 5 are not)",
  },
};

export const G3U08L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Sort by the rule \"has at least one pair of parallel sides\": a square, a triangle, a rectangle, and a regular hexagon. Which shapes are in the group?",
    choices: ["The square, the rectangle, and the regular hexagon", "The square and the rectangle only", "All four shapes", "The triangle and the hexagon only"], answer: "The square, the rectangle, and the regular hexagon",
    hints: [
      "Run the rule as a yes/no test on the first shape. Then the next.",
      "Opposite sides are your best candidates: check the square, then the rectangle, then the hexagon's facing sides.",
      "The triangle is the odd one out - every pair of its sides meets. The other three all have facing parallel pairs.",
    ],
    wrongFeedback:
      "Test each shape: square (opposite sides), rectangle (opposite sides), regular hexagon (opposite sides face each other), triangle - no (every pair of sides meets).",
  },
  {
    n: 2, type: "mc",
    question: "Sort by the rule \"all angles are right angles\": a square, a rectangle, a right triangle, and a regular hexagon. Which shapes are in the group?",
    choices: ["The square and the rectangle", "The square, the rectangle, and the right triangle", "All four shapes", "The square only"], answer: "The square and the rectangle",
    hints: [
      "The rule has a strong word in it: ALL. Test every angle, not just one.",
      "The right triangle passes for one angle and fails for the other two.",
      "Only two shapes have right angles at every single corner.",
    ],
    wrongFeedback:
      "The right triangle has only ONE right angle, and the rule says ALL angles. The regular hexagon's angles are wider than a book corner - none are right angles.",
  },
  {
    n: 3, type: "short",
    question: "A finished sort: Group 1 has a triangle and a pentagon. Group 2 has a quadrilateral, a hexagon, and an octagon. Describe the rule.",
    answer: "Group 1 shapes have an odd number of sides (3, 5); Group 2 shapes have an even number of sides (4, 6, 8)", accept: ["Sort by odd vs even side counts", "Odd number of sides vs even number of sides", "Group 1 shapes have odd numbers of sides and Group 2 shapes have even numbers of sides", "Odd sides in Group 1, even sides in Group 2", "The rule is odd number of sides versus even number of sides"],
    hints: [
      "Ignore looks - count something. Sides are the easiest count.",
      "Group 1 counts: 3, 5. Group 2 counts: 4, 6, 8. What family does each list belong to?",
      "Odd counts versus even counts. Say it as one rule.",
    ],
    wrongFeedback:
      "Count sides group by group: 3 and 5 against 4, 6, 8. One family is all odd, the other all even - that split is the rule.",
  },
  {
    n: 4, type: "short",
    question: "One of these does NOT belong in the group \"regular polygons\": a square, an equilateral triangle, a rectangle, a regular hexagon. Which one, and why?",
    answer: "The rectangle", accept: ["The rectangle - it is irregular (its sides are not all equal), so it fails the group's test", "Rectangle", "The rectangle - it is irregular", "The rectangle, because its sides are not all equal"],
    hints: [
      "The group's rule is 'regular.' Run the two tests on each shape.",
      "Three shapes pass both tests. One shape's sides go 6, 4, 6, 4 style.",
      "The failing shape is the one with unequal sides.",
    ],
    wrongFeedback:
      "Run the two tests on each shape. Three pass both; the rectangle fails the side test.",
  },
  {
    n: 5, type: "mc",
    question: "An equilateral triangle, a square, and a rectangle are on the table. Which sorting rule groups the square and the rectangle together but NOT the triangle?",
    choices: ["Has 5 sides", "Has 4 sides", "All sides are equal", "Is a regular polygon"], answer: "Has 4 sides",
    hints: [
      "Test each rule against all three shapes - a rule that fits the triangle too is wrong.",
      "C) 'all sides equal' fits only the square, so it cannot group the pair. D) 'is a regular polygon' also fits only the square.",
      "Count vertices/sides: the pair shares a count the triangle lacks.",
    ],
    wrongFeedback:
      "A) fits none of them. C) fits the square only - the rectangle's sides are not all equal. D) fits the square only - the rectangle is not a regular polygon. Only B) covers exactly the square and the rectangle.",
  },
  {
    n: 6, type: "mc",
    question: "A group is sorted by the rule \"no right angles.\" Which shape belongs in the group?",
    choices: ["A square", "A rectangle", "An equilateral triangle", "A right triangle"], answer: "An equilateral triangle",
    hints: [
      "The rule is a NOT rule: the winner must have zero right angles.",
      "Square: 4 right angles - out. Right triangle: 1 - out. Rectangle: 4 - out.",
      "One shape's angles are all book-corner-narrower. That is the group member.",
    ],
    wrongFeedback:
      "A), B), and D) each have at least one right angle. The equilateral triangle's angles are all smaller than a book corner - none is a right angle.",
  },
  {
    n: 7, type: "short",
    question: "Six shape cards show a triangle, a square, a pentagon, a rectangle, a hexagon, and an octagon. How many cards belong in the group \"more than 4 sides\"?",
    answer: "3", accept: ["3 cards"],
    hints: [
      "'More than 4' is a counting rule - list each card's side count first.",
      "Counts: 3, 4, 5, 4, 6, 8. Cross out every count that is 4 or less.",
      "Three counts survive: 5, 6, 8.",
    ],
    wrongFeedback:
      "Count sides card by card: 3, 4, 5, 4, 6, 8. More than 4 means 5, 6, and 8 - three cards.",
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sorting by the rule \"has parallel sides,\" Lee put a triangle in the group because two of its sides \"look slanted the same way.\" What is Lee's error?",
    choices: ["He used looks instead of the test — a triangle's sides all meet, and parallel sides never meet", "Lee is right — slanted sides are parallel", "Triangles have parallel sides only when drawn carefully"], answer: "He used looks instead of the test — a triangle's sides all meet, and parallel sides never meet",
    hints: [
      "What is the actual test inside the rule 'has parallel sides'? Say both parts.",
      "Lee's triangle sides meet at corners. Which part of the test does that break?",
      "Meeting sides can never be parallel - 'slanted the same way' is not part of the definition.",
    ],
    wrongFeedback:
      "A sorting rule is a test, not an impression. Run the never-meet test: the triangle fails it three times out of three.",
  },
  {
    // WRONG-KEY FIX (Wave 1 panel, G3U08-L4-W1): the earlier conversion used two
    // right-angle distractors, but a regular pentagon and a regular hexagon have NO
    // right angles while a rectangle has four - so "All angles are right angles" and
    // "Has at least one right angle" produced the same two-group partition as the key
    // (pass {rectangle} / fail {pentagon, hexagon}) and were also correct. The
    // distractor set below is the panel's verified replacement: every distractor
    // partitions the three shapes differently from the key.
    n: 9, type: "mc",
    question: "Which sorting rule puts a regular pentagon and a regular hexagon in one group, and a rectangle in a different group?",
    choices: ["All sides are equal", "All angles are equal", "Has at least one pair of parallel sides", "Has an even number of sides"], answer: "All sides are equal",
    hints: [
      "Find a property the pentagon and hexagon share that the rectangle lacks. Start with sides.",
      "Both regular shapes have all sides equal; the rectangle does not.",
      "State it as a rule: 'all sides equal' - or the fuller 'is a regular polygon.'",
    ],
    wrongFeedback:
      "Your rule must pass BOTH regular shapes and fail the rectangle - or fail both and pass the rectangle is not enough here: check each choice against all three shapes. 'All angles are equal' fits all three shapes, 'parallel sides' fits the rectangle and the hexagon, and 'even number of sides' fits the rectangle and the hexagon. Only 'all sides equal' fits exactly the pentagon and the hexagon.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A finished sort: Group 1 has a square, a rectangle, and a house-shaped pentagon whose two wall sides are parallel. Group 2 has an equilateral triangle, a right triangle, and a quadrilateral with no parallel sides. Describe the sorting rule.",
    answer: "Has at least one pair of parallel sides", accept: ["Group 1: \"has at least one pair of parallel sides.\" The square and rectangle have parallel opposite sides, and the house pentagon's walls are parallel; neither triangle has any parallel sides.", "Has parallel sides", "Parallel sides", "At least one pair of parallel sides", "Shapes with parallel sides go in Group 1"],
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "square", label: "square" },
        { preset: "rectangle", label: "rectangle" },
        { preset: "housePentagon", label: "house pentagon" },
        { preset: "equilateralTriangle", label: "equilateral triangle" },
        { preset: "rightTriangle", label: "right triangle" },
        // Generic quadrilateral with NO parallel sides (the item's sixth
        // shape, added by the Wave 1 Stage A fix after the spec was written):
        // opposite-side direction cross products are 2 and -12, never 0.
        { preset: "scaleneTriangle", points: [[2, 1], [8, 2], [9, 8], [1, 7]], label: "quadrilateral" },
      ],
      caption: "Group 1 was the square, the rectangle and the house pentagon; Group 2 the two triangles and the quadrilateral. What single property do all of Group 1 share?",
    },
    hints: [
      "List Group 1's shapes and hunt for one shared property - check sides before angles.",
      "The house pentagon is the clue: its walls were described with a specific side relationship.",
      "Square: yes, rectangle: yes, house pentagon: yes (walls), triangles and quadrilateral: no. The property is parallel sides.",
    ],
    wrongFeedback:
      "The gate needs a checkable property true of all three Group 1 shapes and false of all three Group 2 shapes. Test 'parallel sides' shape by shape - it fits perfectly.",
  },
];
