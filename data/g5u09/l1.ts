// Lesson G5U09 L1 - transcribed from curriculum/content/G5U09-symmetry.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G5U09L1_GOAL =
  "I can test a shape for reflection symmetry with the fold test, I can find and count a shape's lines of symmetry, and I can describe where a line of symmetry runs in words. I can also recognize a plane of symmetry in a 3-D shape.";

export const G5U09L1_VOCAB = [
  { term: "Reflection symmetry", def: "a shape has it when one half is the mirror image of the other half." },
  { term: "Line of symmetry", def: "the line a shape can be folded on so the two halves match exactly." },
  { term: "Mirror image", def: "the flipped copy of a shape: same size, same shape, facing the opposite way." },
  { term: "Vertex", def: "a corner point of a shape (plural: vertices)." },
];

export const G5U09L1_TEACHING = {
  workedExample:
    "Does the letter A have reflection symmetry, and how many lines of symmetry do a square and a rectangle have? Step 1: The test is a fold. Imagine a vertical line down the middle of the letter A and fold along it. The left half lands exactly on the right half - every edge matches, nothing sticks out. So A HAS reflection symmetry, and that fold line is a line of symmetry. Step 2: Run the same test on a square, four ways: vertical fold - match. Horizontal fold - match. Diagonal fold corner to corner - match. Other diagonal - match. A square has 4 lines of symmetry. Step 3: Run it on a rectangle (longer than it is wide). Vertical and horizontal folds match. But fold corner to corner along a diagonal and the edges stick out past each other - the halves do NOT match. A rectangle has only 2 lines of symmetry. Say it plainly: never guess from the shape's name or from having \"pairs of equal sides.\" Run the fold test, one candidate line at a time.",
  selfExplanation: {
    prompt: "A shape has reflection symmetry when…",
    choices: [
      "Folding along a line makes the two halves match exactly",
      "It has at least one pair of equal sides",
      "It has two pairs of matching sides",
    ],
    answer: "Folding along a line makes the two halves match exactly",
  },
  paired: "Does the letter H have a HORIZONTAL line of symmetry? -> Yes - folding top to bottom makes the halves match, so H has both a vertical and a horizontal line (2 in total).",
  faded:
    "\"Fold an equilateral triangle along the line from one vertex to the middle of the opposite side. The halves match, so that line is a ___\" -> line of symmetry (the triangle has 3 such lines in total, one from each vertex)",
  visuals: {
    workedExample: {
      kind: "polygons",
      shapes: [{ preset: "square", label: "square" }, { preset: "rectangle", w: 8, h: 4, label: "rectangle" }],
      caption:
        "Run the fold test on each shape, one candidate line at a time. The square matches on 4 folds — vertical, horizontal and both diagonals. The rectangle matches only on the vertical and horizontal folds; folded corner to corner, its edges stick out. The square has 4 lines of symmetry; the rectangle has 2.",
    } satisfies VisualSpec,
  },
};

export const G5U09L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A paper butterfly is folded along the vertical line down its middle, and the two halves match exactly. Does the butterfly have reflection symmetry? Answer Yes or No.",
    answer: "Yes",
    hints: [
      "What does the fold test ask the two halves to do?",
      "Picture the fold - does any edge or wing tip stick out past the other half?",
      "The halves match exactly, so the fold line is a line of symmetry - Yes.",
    ],
    wrongFeedback:
      "The fold test is the whole test: the halves match exactly, so the fold line is a line of symmetry - the butterfly has reflection symmetry.",
  },
  {
    n: 2, type: "mc",
    question: "A kite has two short sides of equal length next to each other at the top, and two long sides of equal length next to each other at the bottom. How many lines of symmetry does the kite have?",
    choices: ["2", "4", "1", "0"], answer: "1",
    visual: {
      kind: "polygons",
      shapes: [{ preset: "rhombus", points: [[5, 0], [8, 4], [5, 10], [2, 4]], label: "kite" }],
      caption:
        "Test the kite's candidate folds one at a time: only the fold from the top vertex straight down to the bottom vertex lands the two short sides on each other and the two long sides on each other. Count the folds whose halves match exactly.",
    },
    hints: [
      "Run the fold test: which fold could land the two short sides on each other AND the two long sides on each other?",
      "Only the vertical line through the top and bottom vertices works - it swaps the two short sides and swaps the two long sides. A horizontal fold would put a short side against a long side.",
      "Exactly one fold makes the halves match - count it.",
    ],
    wrongFeedback:
      "A kite is not a square: only the fold through its top and bottom vertices matches. Every other candidate fold pairs a short side with a long side, and different lengths never land on each other.",
  },
  {
    n: 3, type: "short",
    question: "A rectangle measures 6 cm by 4 cm. It is folded along a diagonal, corner to corner. Do the two halves match exactly? Answer Yes or No, and say why in a few words.",
    answer: "No - the rectangle is longer than it is wide, so the folded corners stick out; a diagonal is not a line of symmetry of this rectangle", accept: ["No", "No, the edges stick out", "No, the corners stick out", "No, they do not match", "No - the rectangle is longer than it is wide, so the folded corners and edges stick out past each other; a diagonal is not a line of symmetry of this rectangle"],
    visual: {
      kind: "polygons",
      shapes: [{ preset: "rectangle", w: 6, h: 4, label: "rectangle — 6 cm by 4 cm" }],
      caption:
        "This rectangle is longer than it is wide. Fold it corner to corner along a diagonal and watch where the end of the long top edge lands compared with the short side edge.",
    },
    hints: [
      "What is different about this rectangle compared with a square?",
      "Picture the long top edge folding over - where does its end land compared with the short side edge?",
      "The halves do not coincide, so the diagonal fold fails the test - No.",
    ],
    wrongFeedback:
      "A diagonal fold matches only when the corners land exactly on each other. This rectangle is longer than it is wide, so the folded corners stick out - the diagonal fails the fold test.",
  },
  {
    n: 4, type: "mc",
    question: "Which letter has NO line of symmetry?",
    choices: ["M", "H", "J", "T"], answer: "J",
    hints: [
      "Fold each letter both ways in your mind - vertical, then horizontal.",
      "M and T fold vertically; H folds both ways; J matches no fold either way.",
      "J has no line of symmetry - J.",
    ],
    wrongFeedback:
      "Test each letter with both folds. M and T match on a vertical fold, and H matches both ways. J matches no fold - it is the one with no line of symmetry.",
  },
  {
    n: 5, type: "short",
    question: "An isosceles triangle has two equal sides and one different side. How many lines of symmetry does it have?",
    answer: "1",
    visual: {
      kind: "polygons",
      shapes: [{ preset: "isoscelesTriangle", label: "isosceles triangle", equalSideGroups: [[0, 2]] }],
      caption:
        "The ticked sides are the two equal sides. A matching fold must land those two sides exactly on each other — test the fold from the vertex between them to the midpoint of the base.",
    },
    hints: [
      "Which fold could make the two equal sides land on each other?",
      "Only the line from the vertex between the equal sides to the midpoint of the base works - folding any other way puts a long side against the short base.",
      "Exactly 1 line of symmetry.",
    ],
    wrongFeedback:
      "Only one fold can work: the line from the vertex between the two equal sides to the midpoint of the base. Any other fold pairs an equal side with the different side, and different lengths never match.",
  },
  {
    n: 6, type: "short",
    question: "A scalene triangle has sides of 3 cm, 5 cm and 7 cm - all different. How many lines of symmetry does it have?",
    answer: "0",
    visual: {
      kind: "triangle",
      sides: [3, 5, 7], sideLabels: ["3 cm", "5 cm", "7 cm"],
      caption:
        "Every side of this scalene triangle has a different length — 3 cm, 5 cm and 7 cm. A matching fold would have to land two equal-length sides on each other.",
    },
    hints: [
      "For a fold to match, equal-length sides must land on each other. Are there any equal sides here?",
      "Every side has a different length, so every fold puts two different lengths together.",
      "No fold can match - 0 lines of symmetry.",
    ],
    wrongFeedback:
      "A matching fold must land equal-length sides on each other. All three sides here have different lengths, so every fold fails - 0 lines of symmetry.",
  },
  {
    n: 7, type: "short",
    question: "For an equilateral triangle, describe one line of symmetry in words, and state the total number of lines of symmetry.",
    answer: "From a vertex to the midpoint of the opposite side; 3", accept: ["One line runs from any vertex to the midpoint of the opposite side; the total is 3 (one from each vertex)", "Vertex to midpoint of opposite side; 3 total"],
    visual: {
      kind: "polygons",
      shapes: [{ preset: "equilateralTriangle", label: "equilateral triangle" }],
      caption:
        "Fold from a vertex straight to the midpoint of the opposite side: the halves match. Count how many vertices offer that same fold.",
    },
    hints: [
      "Which point and which midpoint does a working fold connect in a triangle?",
      "From a corner (vertex) straight to the middle of the side across from it.",
      "There are 3 vertices, so 3 such lines.",
    ],
    wrongFeedback:
      "Each line runs from a vertex straight to the midpoint of the opposite side. There is one such line per vertex, and the triangle has 3 vertices - 3 lines in total.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ben says: \"A rectangle has 4 lines of symmetry, just like a square, because both shapes have 4 sides and 4 right angles.\" Find Ben's mistake and state the correct number of lines of symmetry for a rectangle.",
    answer: "A rectangle has 2 lines of symmetry", accept: ["Ben's mistake: having 4 sides and right angles is not the test - the fold is. A rectangle's diagonals fail the fold test (the halves stick out, because the rectangle is longer than it is wide), so a rectangle has 2 lines of symmetry, not 4.", "2"],
    visual: {
      kind: "polygons",
      shapes: [{ preset: "rectangle", w: 8, h: 4, label: "rectangle" }],
      caption:
        "Ben counted candidate lines; the test is the fold, not the count of sides. Fold this rectangle corner to corner: the edges land PAST each other. Only folds through the midpoints of opposite sides make its halves match.",
    },
    hints: [
      "Which two candidate lines does Ben think work that actually fail?",
      "Fold the rectangle corner to corner: do the edges land on each other, or past each other?",
      "The diagonals fail; only the vertical and horizontal midlines pass - 2 lines.",
    ],
    wrongFeedback:
      "A square's diagonals pass the fold test, but a rectangle's do not - folding corner to corner leaves edges sticking out. A rectangle has exactly 2 lines of symmetry.",
  },
  {
    n: 9, type: "short",
    question: "A gift box is a perfect cube. Is there a plane that cuts it into two halves that are mirror images of each other? Describe one such plane.",
    answer: "Yes", accept: ["Yes. For example, the plane through the middle of the box, parallel to the top face and halfway between the top and bottom faces - the top half mirrors the bottom half exactly. (Vertical planes through the middle, parallel to a side face, also work.)", "Yes - a plane through the middle, parallel to the top face"],
    hints: [
      "In 3-D, the \"fold line\" becomes a flat sheet - what is it called?",
      "Picture the sheet sliding in halfway up, level with the table: what sits above it, and what sits below?",
      "Equal mirror-image halves above and below - yes, that plane is a plane of symmetry.",
    ],
    wrongFeedback:
      "In 3-D the fold line becomes a flat plane. A plane through the middle of the cube, parallel to a face, leaves two halves that are exact mirror images - that is a plane of symmetry.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "An isosceles trapezoid has one pair of parallel sides: the top side is 4 cm and the bottom side is 8 cm, centred over each other, and its two slanted sides are equal in length. How many lines of symmetry does it have, and describe the line.",
    answer: "1", accept: ["1 line of symmetry: the vertical line through the midpoints of the two parallel sides", "1 - the vertical line through the midpoints of the top and bottom sides"],
    visual: {
      kind: "polygons",
      shapes: [{ preset: "parallelogram", points: [[3, 2], [7, 2], [9, 8], [1, 8]], label: "isosceles trapezoid", sideLabels: ["4 cm", null, "8 cm", null] }],
      caption:
        "The top side is 4 cm, the bottom side is 8 cm, centred over each other, and the two slanted sides are equal. A matching fold must land one slanted side exactly on the other — and it cannot land the 4 cm top on the 8 cm bottom.",
    },
    hints: [
      "The two slanted sides are equal - which fold would land one slanted side exactly on the other?",
      "A vertical fold swaps left and right and keeps the centred top and bottom sides on the line. A horizontal fold would have to match the 4 cm top with the 8 cm bottom - it cannot.",
      "Exactly 1 line: vertical, through both midpoints.",
    ],
    wrongFeedback:
      "Test each candidate fold. The horizontal fold would have to match the 4 cm top with the 8 cm bottom - different lengths never land on each other. The vertical fold swaps the two equal slanted sides exactly: 1 line of symmetry.",
  },
];
