// Lesson G4U08 L3 - transcribed from curriculum/content/G4U08-shape-properties.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G4U08L3_GOAL =
  "I can sort quadrilaterals into their families using their properties, and I can explain why a special shape like a square belongs to several families at once.";

export const G4U08L3_VOCAB = [
  { term: "Quadrilateral", def: "any polygon with exactly four sides. Every shape in this lesson is one." },
  { term: "Hierarchy", def: "a family tree for shapes: a shape in a lower, more special family keeps ALL the properties of every family above it." },
  { term: "Parallelogram", def: "a quadrilateral with two pairs of parallel sides. (Its opposite sides are equal in length.)" },
  { term: "Rhombus", def: "a parallelogram with all four sides equal in length." },
];

export const G4U08L3_TEACHING = {
  workedExample:
    "Learn each family's property list - these lists are the ONLY judges in this lesson. Parallelogram: two pairs of parallel sides; opposite sides equal in length. Rectangle: a parallelogram PLUS four right angles. Rhombus: a parallelogram PLUS all four sides equal in length. Square: a parallelogram PLUS all sides equal AND four right angles - it has every property on the list. Trapezoid: a quadrilateral with a pair of parallel sides (it does not promise two pairs). Now classify: a quadrilateral with two pairs of parallel sides, sides 6, 4, 6, 4, and NO right angles. Two pairs parallel -> parallelogram family. No right angles -> not a rectangle, not a square. Sides not all equal -> not a rhombus. Verdict: parallelogram - that is its most special name.",
  selfExplanation: {
    prompt: "What decides a quadrilateral's family?",
    choices: [
      "Its measured properties checked against each family's property list",
      "What it looks like at a glance",
    ],
    answer: "Its measured properties checked against each family's property list",
  },
  paired: "Classify: all four sides 7 cm, four right angles, two pairs of parallel sides -> Square (every property present)",
  faded:
    "\"A parallelogram with all four sides equal is called a ___\" -> rhombus",
  visuals: {
    workedExample: {
      kind: "polygons",
      shapes: [{ preset: "parallelogram", w: 3, h: 2, sideLabels: ["6 cm", "4 cm", "6 cm", "4 cm"], parallelPairs: [[0, 2], [1, 3]], equalSideGroups: [[0, 2], [1, 3]], label: "parallelogram" }],
      caption: "Two pairs of parallel sides and equal opposite sides, but no right angles and no all-equal sides: parallelogram is its most special name.",
    } satisfies VisualSpec,
    paired: {
      kind: "polygons",
      shapes: [{ preset: "square", sideLabels: ["7 cm", "7 cm", "7 cm", "7 cm"], equalSideGroups: [[0, 1, 2, 3]], parallelPairs: [[0, 2], [1, 3]], rightAngles: [0, 1, 2, 3], label: "square" }],
      caption: "Every property on every list is present — all sides equal and four right angles — so its name is square.",
    } satisfies VisualSpec,
  },
};

export const G4U08L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A quadrilateral has two pairs of parallel sides and opposite sides equal in length, sides 8 cm, 3 cm, 8 cm, 3 cm, and no right angles. What is its most special family name?",
    answer: "Parallelogram", accept: ["Parallelogram (not a rectangle - no right angles; not a rhombus - sides are not all equal)"],
    visual: {
      kind: "polygons",
      shapes: [{ preset: "parallelogram", w: 3, h: 2, sideLabels: ["8 cm", "3 cm", "8 cm", "3 cm"], parallelPairs: [[0, 2], [1, 3]], equalSideGroups: [[0, 2], [1, 3]] }],
      caption: "It passes the parallelogram list and fails both special tests — no right angles, and 8 is not equal to 3.",
    },
    hints: [
      "Run the property lists from the top: does it have two pairs of parallel sides?",
      "Yes - it is at least a parallelogram. Now test the more special families: right angles for rectangle? All sides equal for rhombus?",
      "It fails both special tests (no right angles; 8 is not equal to 3), so its most special name is the family it fully passes.",
    ],
    wrongFeedback: "Most special name = the LOWEST family on the tree whose whole list the shape passes. This shape passes only the parallelogram list.",
  },
  {
    n: 2, type: "short",
    question: "A quadrilateral has all four sides measuring 11 cm and four right angles. What is its most special family name?",
    answer: "Square",
    visual: {
      kind: "polygons",
      shapes: [{ preset: "square", sideLabels: ["11 cm", "11 cm", "11 cm", "11 cm"], equalSideGroups: [[0, 1, 2, 3]], parallelPairs: [[0, 2], [1, 3]], rightAngles: [0, 1, 2, 3] }],
      caption: "All sides 11 cm AND four right angles: this shape passes the rhombus list and the rectangle list at once.",
    },
    hints: [
      "Check the square's full list: all sides equal? Four right angles?",
      "Both are given: 11, 11, 11, 11 and four right angles (which also gives two pairs of parallel sides).",
      "A shape passing the complete square list earns the most special name.",
    ],
    wrongFeedback: "If you said rhombus or rectangle, you stopped one family too early - this shape passes BOTH of their lists AND combines them.",
  },
  {
    n: 3, type: "mc",
    question: "Every square is also a:",
    choices: ["Trapezoid only", "Rectangle", "Triangle", "Pentagon"], answer: "Rectangle",
    hints: [
      "Use the worked example's test: which option's property list does a square fully pass?",
      "C and D are not even quadrilateral families. Between A and B, one claims \"only\" a wide family - the hierarchy gives squares several families, including one very close relative.",
      "A square has four right angles and opposite sides equal and parallel - that is exactly the... family list.",
    ],
    wrongFeedback: "\"Trapezoid only\" is the trap: \"only\" is false, because a square belongs to many families. Check lists, not looks.",
  },
  {
    n: 4, type: "short",
    question: "True or false: every rectangle is a square. Explain.",
    answer: "False", accept: ["False. A rectangle must have four right angles and opposite sides equal, but its neighbouring sides can be different lengths (e.g. 10 cm and 6 cm) - a square demands ALL sides equal."],
    hints: [
      "What extra rule does a square have that a rectangle does not?",
      "All sides equal. Build a rectangle that breaks it: right angles, sides 10, 6, 10, 6.",
      "That shape is a rectangle but fails the square list - so the statement is...",
    ],
    wrongFeedback: "The tree runs one way: special shapes inherit UP, but general shapes do not gain the special rules. Most rectangles are longer than they are wide.",
  },
  {
    n: 5, type: "short",
    question: "A floor tile has 4 sides. Its opposite sides are parallel, all four sides measure 5 cm, and it has no right angles. What is the tile's most special family name?",
    answer: "Rhombus", accept: ["Rhombus (a parallelogram with all sides equal and no right angles - so not a square)"],
    visual: {
      kind: "polygons",
      shapes: [{ preset: "rhombus", sideLabels: ["5 cm", "5 cm", "5 cm", "5 cm"], equalSideGroups: [[0, 1, 2, 3]], parallelPairs: [[0, 2], [1, 3]], label: "floor tile" }],
      caption: "All four sides are 5 cm, but there is not one square corner — a rhombus, not a square.",
    },
    hints: [
      "Two pairs of parallel sides puts it in the parallelogram family - now test the special branches.",
      "All sides equal (5 cm) matches one branch; no right angles rules out the square and rectangle branches.",
      "Parallelogram + all sides equal + no right angles = the... branch.",
    ],
    wrongFeedback: "If you said square, you skipped the right-angle check. Rhombus and square both have all sides equal; only the square demands square corners.",
  },
  {
    n: 6, type: "short",
    question: "A quadrilateral has exactly one pair of parallel sides. Its sides are 5 cm, 7 cm, 6 cm, 8 cm (no sides equal), and it has no right angles. Which family is it in, and why can it NOT be a parallelogram?",
    answer: "Trapezoid", accept: ["It is a trapezoid. It cannot be a parallelogram because a parallelogram needs TWO pairs of parallel sides, and this shape has only one pair."],
    visual: {
      kind: "polygons",
      shapes: [{ preset: "rectangle", points: [[1, 2], [9, 2], [7, 8], [2, 8]], sideLabels: ["5 cm", "7 cm", "6 cm", "8 cm"], parallelPairs: [[0, 2]] }],
      caption: "Only one pair of sides carries arrowheads — one parallel pair, and a parallelogram needs two.",
    },
    hints: [
      "Count the parallel pairs first - how many does this shape have?",
      "One pair. Now recall the parallelogram's entry rule: two pairs.",
      "One pair earns the trapezoid name and fails the parallelogram rule - state both.",
    ],
    wrongFeedback: "Parallel pairs are counted, not estimated. One pair is not two pairs, and that single count decides this whole item.",
  },
  {
    n: 7, type: "short",
    question: "A quadrilateral has two pairs of parallel sides, four right angles, and sides 10 cm, 6 cm, 10 cm, 6 cm. What is its most special family name?",
    answer: "Rectangle", accept: ["Rectangle (parallelogram + four right angles; not a square because sides are not all equal: 10 is not equal to 6)"],
    visual: {
      kind: "polygons",
      shapes: [{ preset: "rectangle", w: 5, h: 3, sideLabels: ["10 cm", "6 cm", "10 cm", "6 cm"], parallelPairs: [[0, 2], [1, 3]], equalSideGroups: [[0, 2], [1, 3]], rightAngles: [0, 1, 2, 3], label: "rectangle" }],
      caption: "Four right angles earn the rectangle branch — but 10 is not equal to 6, so it is not a square.",
    },
    hints: [
      "Start with the parallel pairs, then test right angles, then test all-sides-equal.",
      "Right angles: yes (rectangle branch). All sides equal? 10 and 6 differ.",
      "Passing the rectangle list but failing the square list gives the name...",
    ],
    wrongFeedback: "If you said square, compare the side lengths: a square cannot have sides of 10 and 6. Rectangle is the most special name this shape earns.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Zoe says: \"A square is NOT a rectangle, because rectangles are long and squares are not.\" Correct Zoe using properties, not looks.",
    answer: "A square IS a rectangle", accept: ["Shape families are decided by property lists, not by looks. A rectangle's list is: two pairs of parallel sides, opposite sides equal, four right angles. A square passes every line of that list (its sides are ALL equal, so its opposite sides are certainly equal, and it has four right angles). So a square IS a rectangle - the most special kind.", "A square is a rectangle", "Yes - a square is a rectangle", "Zoe is wrong - a square is a rectangle", "A square is a rectangle - it has four right angles and opposite sides equal"],
    visual: {
      kind: "polygons",
      shapes: [{ preset: "square", parallelPairs: [[0, 2], [1, 3]], rightAngles: [0, 1, 2, 3], label: "square" }, { preset: "rectangle", w: 6, h: 4, parallelPairs: [[0, 2], [1, 3]], rightAngles: [0, 1, 2, 3], label: "rectangle" }],
      caption: "Check the square against the rectangle's list: parallel pairs — yes; opposite sides equal — yes; four right angles — yes. A square IS a rectangle.",
    },
    hints: [
      "What should decide family membership - appearance, or a property list?",
      "Write the rectangle's list and check a square against it line by line: parallel pairs? opposite sides equal? right angles?",
      "The square passes all three checks, so Zoe's conclusion is...",
    ],
    wrongFeedback: "\"Long\" is not a property on any family's list - no rectangle rule mentions length being greater than width. Properties decide; looks are not evidence.",
  },
  {
    n: 9, type: "short",
    question: "A garden bed has four right angles and sides 3 m, 5 m, 3 m, 5 m. Which of these names fit it? Choose ALL that fit: quadrilateral, parallelogram, rectangle, square.",
    answer: "Quadrilateral, parallelogram, and rectangle - but NOT square", accept: ["Quadrilateral, parallelogram, rectangle"],
    visual: {
      kind: "polygons",
      shapes: [{ preset: "rectangle", w: 3, h: 5, sideLabels: ["3 m", "5 m", "3 m", "5 m"], parallelPairs: [[0, 2], [1, 3]], equalSideGroups: [[0, 2], [1, 3]], rightAngles: [0, 1, 2, 3] }],
      caption: "The bed passes quadrilateral, parallelogram and rectangle — and fails only square, because 3 is not equal to 5.",
    },
    hints: [
      "Test the names one at a time, starting with the widest family.",
      "Four sides -> quadrilateral. Opposite sides equal (3 = 3, 5 = 5) with four right angles -> the sides run parallel in pairs: parallelogram; four right angles -> rectangle.",
      "One name remains untested: does it pass the all-sides-equal rule?",
    ],
    wrongFeedback: "Shapes collect names - a shape is not limited to one. The only name this bed fails is square, and it fails on the measurements 3 is not equal to 5.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A shape has: 4 sides; both pairs of opposite sides parallel; all four sides measuring 9 cm; and four right angles. List EVERY family it belongs to (from: quadrilateral, trapezoid, parallelogram, rhombus, rectangle, square) and give its most special name.",
    answer: "Quadrilateral, trapezoid, parallelogram, rhombus, rectangle, and square; most special name: square", accept: ["It belongs to: quadrilateral, trapezoid, parallelogram, rhombus, rectangle, and square. Most special name: square.", "Quadrilateral, trapezoid, parallelogram, rhombus, rectangle, square", "Quadrilateral, trapezoid, parallelogram, rhombus, rectangle and square - square", "All of them - most special name square"],
    visual: {
      kind: "polygons",
      shapes: [{ preset: "square", sideLabels: ["9 cm", "9 cm", "9 cm", "9 cm"], equalSideGroups: [[0, 1, 2, 3]], parallelPairs: [[0, 2], [1, 3]], rightAngles: [0, 1, 2, 3] }],
      caption: "Claim every family whose list it fully passes — quadrilateral, parallelogram, rhombus, rectangle — and its most special name is square.",
    },
    hints: [
      "Start at the top of the tree: it has 4 sides, so the widest family is certain. Then work down.",
      "Parallel sides -> trapezoid (one pair is enough - this shape has two). Two parallel pairs -> parallelogram. All sides equal -> rhombus. Four right angles -> rectangle. Passing both of those at once leads to one name at the bottom.",
      "List the families top-to-bottom, then name the bottom one.",
    ],
    wrongFeedback: "Work the tree in order and claim every family whose list is fully passed. Stopping at the first match (parallelogram) leaves three earned names unclaimed.",
  },
];
