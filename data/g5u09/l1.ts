// Lesson G5U09 L1 - transcribed from curriculum/content/G5U09-symmetry.md
import type { PracticeItem } from "../u04";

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
    ],
    answer: "Folding along a line makes the two halves match exactly",
  },
  paired: "Does the letter H have a HORIZONTAL line of symmetry? -> Yes - folding top to bottom makes the halves match, so H has both a vertical and a horizontal line (2 in total).",
  faded:
    "\"Fold an equilateral triangle along the line from one vertex to the middle of the opposite side. The halves match, so that line is a ___\" -> line of symmetry (the triangle has 3 such lines in total, one from each vertex)",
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
  },
  {
    n: 2, type: "mc",
    question: "How many lines of symmetry does a square have?",
    choices: ["2", "4", "1", "6"], answer: "4",
    hints: [
      "Test four folds: vertical, horizontal, and the two diagonals.",
      "Every one of those folds makes the halves match - count them.",
      "Vertical 1 + horizontal 1 + diagonals 2 = 4.",
    ],
  },
  {
    n: 3, type: "short",
    question: "A rectangle measures 6 cm by 4 cm. It is folded along a diagonal, corner to corner. Do the two halves match exactly? Answer Yes or No, and say why in a few words.",
    answer: "No", accept: ["No - the rectangle is longer than it is wide, so the folded corners and edges stick out past each other; a diagonal is not a line of symmetry of this rectangle", "No, the edges stick out"],
    hints: [
      "What is different about this rectangle compared with a square?",
      "Picture the long top edge folding over - where does its end land compared with the short side edge?",
      "The halves do not coincide, so the diagonal fold fails the test - No.",
    ],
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
  },
  {
    n: 5, type: "short",
    question: "An isosceles triangle has two equal sides and one different side. How many lines of symmetry does it have?",
    answer: "1",
    hints: [
      "Which fold could make the two equal sides land on each other?",
      "Only the line from the vertex between the equal sides to the midpoint of the base works - folding any other way puts a long side against the short base.",
      "Exactly 1 line of symmetry.",
    ],
  },
  {
    n: 6, type: "short",
    question: "A scalene triangle has sides of 3 cm, 5 cm and 7 cm - all different. How many lines of symmetry does it have?",
    answer: "0",
    hints: [
      "For a fold to match, equal-length sides must land on each other. Are there any equal sides here?",
      "Every side has a different length, so every fold puts two different lengths together.",
      "No fold can match - 0 lines of symmetry.",
    ],
  },
  {
    n: 7, type: "short",
    question: "For an equilateral triangle, describe one line of symmetry in words, and state the total number of lines of symmetry.",
    answer: "From a vertex to the midpoint of the opposite side; 3", accept: ["One line runs from any vertex to the midpoint of the opposite side; the total is 3 (one from each vertex)", "Vertex to midpoint of opposite side; 3 total"],
    hints: [
      "Which point and which midpoint does a working fold connect in a triangle?",
      "From a corner (vertex) straight to the middle of the side across from it.",
      "There are 3 vertices, so 3 such lines.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ben says: \"A rectangle has 4 lines of symmetry, just like a square, because both shapes have 4 sides and 4 right angles.\" Find Ben's mistake and state the correct number of lines of symmetry for a rectangle.",
    answer: "A rectangle has 2 lines of symmetry", accept: ["Ben's mistake: having 4 sides and right angles is not the test - the fold is. A rectangle's diagonals fail the fold test (the halves stick out, because the rectangle is longer than it is wide), so a rectangle has 2 lines of symmetry, not 4.", "2"],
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
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "An isosceles trapezoid has one pair of parallel sides: the top side is 4 cm and the bottom side is 8 cm, centred over each other, and its two slanted sides are equal in length. How many lines of symmetry does it have, and describe the line.",
    answer: "1", accept: ["1 line of symmetry: the vertical line through the midpoints of the two parallel sides", "1 - the vertical line through the midpoints of the top and bottom sides"],
    hints: [
      "The two slanted sides are equal - which fold would land one slanted side exactly on the other?",
      "A vertical fold swaps left and right and keeps the centred top and bottom sides on the line. A horizontal fold would have to match the 4 cm top with the 8 cm bottom - it cannot.",
      "Exactly 1 line: vertical, through both midpoints.",
    ],
  },
];
