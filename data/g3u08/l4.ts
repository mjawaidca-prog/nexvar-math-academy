// Lesson G3U08 L4 - transcribed from curriculum/content/G3U08-polygons.md
import type { PracticeItem } from "../u04";

export const G3U08L4_GOAL =
  "I can sort polygons into groups using a geometric property, and I can describe the sorting rule so clearly that someone else could sort the same way. Given a finished sort, I can figure out and state the rule that was used.";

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
      "The rule says ALL sides equal; D's sides are equal only in opposite pairs, so D fails this rule's test",
      "Because rectangles are never allowed in any group",
    ],
    answer: "The rule says ALL sides equal; D's sides are equal only in opposite pairs, so D fails this rule's test",
  },
  paired: "New rule: 'has a right angle.' Cards: a right triangle (one book-corner angle), a square, a regular pentagon (no right angles), an equilateral triangle (no right angles). Which cards are in? -> The right triangle and the square",
  faded:
    "\"Rule: 'has parallel sides.' A square is in. A triangle is ___.\" -> out (a triangle has no parallel sides)",
};

export const G3U08L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Sort by the rule \"has at least one pair of parallel sides\": a square, a triangle, a rectangle, and a regular hexagon. Which shapes are in the group?",
    answer: "The square, the rectangle, and the regular hexagon", accept: ["Square, rectangle, and regular hexagon"],
    hints: [
      "Run the rule as a yes/no test on the first shape. Then the next.",
      "Opposite sides are your best candidates: check the square, then the rectangle, then the hexagon's facing sides.",
      "The triangle is the odd one out - every pair of its sides meets. The other three all have facing parallel pairs.",
    ],
    wrongFeedback:
      "Test each shape: square (opposite sides), rectangle (opposite sides), regular hexagon (opposite sides face each other), triangle - no (every pair of sides meets).",
  },
  {
    n: 2, type: "short",
    question: "Sort by the rule \"all angles are right angles\": a square, a rectangle, a right triangle, and a regular hexagon. Which shapes are in the group?",
    answer: "The square and the rectangle", accept: ["Square and rectangle"],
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
    answer: "Group 1 shapes have an odd number of sides (3, 5); Group 2 shapes have an even number of sides (4, 6, 8)", accept: ["Sort by odd vs even side counts", "Odd number of sides vs even number of sides"],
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
    answer: "The rectangle", accept: ["The rectangle - it is irregular (its sides are not all equal), so it fails the group's test"],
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
    choices: ["Has 5 sides", "Has 4 sides", "All sides are equal", "Has no right angles"], answer: "Has 4 sides",
    hints: [
      "Test each rule against all three shapes - a rule that fits the triangle too is wrong.",
      "C) 'all sides equal' fits only the square, so it cannot group the pair. D) fails both shapes (they HAVE right angles).",
      "Count vertices/sides: the pair shares a count the triangle lacks.",
    ],
    wrongFeedback:
      "A) fits none of them. C) fits the square only - the rectangle's sides are not all equal. D) fits none (both shapes have right angles). Only B) covers exactly the square and the rectangle.",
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
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sorting by the rule \"has parallel sides,\" Lee put a triangle in the group because two of its sides \"look slanted the same way.\" Find Lee's error.",
    answer: "Parallel sides must stay the same distance apart and never meet - a triangle's sides all meet at vertices, so no triangle can have parallel sides", accept: ["Lee's error: he used looks instead of the test. Parallel sides must stay the same distance apart and never meet - and a triangle's sides all meet at vertices, so no triangle can have parallel sides, however it is drawn."],
    hints: [
      "What is the actual test inside the rule 'has parallel sides'? Say both parts.",
      "Lee's triangle sides meet at corners. Which part of the test does that break?",
      "Meeting sides can never be parallel - 'slanted the same way' is not part of the definition.",
    ],
    wrongFeedback:
      "A sorting rule is a test, not an impression. Run the never-meet test: the triangle fails it three times out of three.",
  },
  {
    // OPEN-ITEM CONVERSION: the source item asks students to describe ANY valid
    // sorting rule ("Accept any rule the two regular shapes pass and the rectangle
    // fails"). Converted to MC per the open-item rule: the correct choice is the
    // source's own accepted example ("all sides equal"); distractors are rules the
    // source's feedback/hints show do NOT split the shapes (angle rules fail because
    // the rectangle's angles are perfect; parallel sides fail because a rectangle
    // has them and a regular pentagon does not).
    n: 9, type: "mc",
    question: "Which sorting rule puts a regular pentagon and a regular hexagon in one group, and a rectangle in a different group?",
    choices: ["All sides are equal", "All angles are right angles", "Has at least one right angle", "Has parallel sides"], answer: "All sides are equal",
    hints: [
      "Find a property the pentagon and hexagon share that the rectangle lacks. Start with sides.",
      "Both regular shapes have all sides equal; the rectangle does not.",
      "State it as a rule: 'all sides equal' - or the fuller 'is a regular polygon.'",
    ],
    wrongFeedback:
      "Your rule must pass BOTH regular shapes and fail the rectangle. Check the rectangle against your rule before you settle - its angles are perfect, so an angle rule will not split them.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A finished sort: Group 1 has a square, a rectangle, and a house-shaped pentagon whose two wall sides are parallel. Group 2 has an equilateral triangle and a right triangle. Describe the sorting rule.",
    answer: "Has at least one pair of parallel sides", accept: ["Group 1: \"has at least one pair of parallel sides.\" The square and rectangle have parallel opposite sides, and the house pentagon's walls are parallel; neither triangle has any parallel sides."],
    hints: [
      "List Group 1's shapes and hunt for one shared property - check sides before angles.",
      "The house pentagon is the clue: its walls were described with a specific side relationship.",
      "Square: yes, rectangle: yes, house pentagon: yes (walls), both triangles: no. The property is parallel sides.",
    ],
    wrongFeedback:
      "The gate needs a checkable property true of all three Group 1 shapes and false of both triangles. Test 'parallel sides' shape by shape - it fits perfectly.",
  },
];
