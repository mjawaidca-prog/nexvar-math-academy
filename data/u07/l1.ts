// Lesson U07 L1 - transcribed from curriculum/content/U07-L1-reflection-symmetry.md
import type { PracticeItem } from "../u04";

export const U07L1_GOAL =
  "I can check whether a shape has reflection symmetry by folding or mirroring it, I can find and count its lines of symmetry, and I can complete a shape across a mirror line on a grid.";

export const U07L1_VOCAB = [
  { term: "Line of symmetry", def: "a line that divides a shape into two matching halves." },
  { term: "Reflection symmetry", def: "a shape has it when one half is the mirror image of the other half across a line of symmetry." },
  { term: "Mirror image", def: "the flipped copy of a shape: same size, same shape, facing the opposite way." },
  { term: "Vertex", def: "a corner point of a shape (plural: vertices)." },
];

export const U07L1_TEACHING = {
  workedExample:
    "Does the letter A have reflection symmetry? Step 1: Imagine a vertical line down the middle of the A. Step 2: Fold along that line. The left half lands exactly on the right half - every edge matches, nothing sticks out. Step 3: Because the fold makes the halves coincide, A HAS reflection symmetry, and the fold line is a line of symmetry. Counting lines: a square passes this test 4 ways - vertical, horizontal, and both diagonals. A rectangle passes only 2 ways: its diagonals do NOT work, because folding a rectangle corner-to-corner leaves edges sticking out.",
  selfExplanation: {
    prompt: "A shape has reflection symmetry when...",
    choices: [
      "Folding along a line makes the two halves match exactly",
      "It looks the same from far away",
    ],
    answer: "Folding along a line makes the two halves match exactly",
  },
  paired:
    "Does the letter H have a HORIZONTAL line of symmetry? -> Yes - folding top-to-bottom makes the halves match, so H has both a vertical and a horizontal line of symmetry (2 in total).",
  faded:
    "\"An equilateral triangle: fold along the line from one vertex to the middle of the opposite side. The halves match, so that line is a ___\" -> line of symmetry (an equilateral triangle has 3 lines of symmetry in total)",
};

export const U07L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question:
      "A paper heart is folded along a vertical line and the two halves match exactly. Does the heart have reflection symmetry? Answer Yes or No.",
    answer: "Yes",
    hints: [
      "What does the fold test ask the two halves to do?",
      "Picture the fold: does any edge stick out past the other half?",
      "The halves match exactly, so the fold line is a line of symmetry - Yes.",
    ],
  },
  {
    n: 2, type: "mc",
    question: "How many lines of symmetry does a square have?",
    choices: ["2", "4", "1", "8"], answer: "4",
    hints: [
      "Test four folds: vertical, horizontal, and the two diagonals.",
      "On the dot grid, every one of those folds makes the halves match - count them.",
      "Vertical 1 + horizontal 1 + diagonals 2 = 4.",
    ],
  },
  {
    n: 3, type: "short",
    question:
      "A rectangle is folded along a diagonal line, corner to corner. Do the two halves match exactly? Answer Yes or No, and say why in a few words.",
    answer: "No - the corners stick out past the edges, so a diagonal is not a line of symmetry of a rectangle.",
    accept: ["No", "No, the halves do not match"],
    hints: [
      "A rectangle is longer than it is wide - what happens to the long edge when you fold corner to corner?",
      "Picture the fold: the top edge lands past the side edge.",
      "The halves do not coincide, so the diagonal fold fails the test - No.",
    ],
    wrongFeedback:
      "A square's diagonals pass the fold test, but a rectangle's do not - folding corner to corner leaves edges sticking out. Rectangles have exactly 2 lines of symmetry.",
  },
  {
    n: 4, type: "mc",
    question: "Which letter has NO line of symmetry?",
    choices: ["A", "H", "F", "O"], answer: "F",
    hints: [
      "Fold each letter both ways in your mind - vertical, then horizontal.",
      "A folds vertically, H folds both ways, O folds both ways; F matches no fold.",
      "F has no line of symmetry - the third choice.",
    ],
  },
  {
    n: 5, type: "short",
    question:
      "Amara cuts a paper snowflake by folding a square sheet twice and cutting shapes along the folds. When she unfolds it, the snowflake matches itself across both fold lines. How many lines of symmetry does her snowflake have, at least from those folds?",
    answer: "2", accept: ["2 lines of symmetry", "2 lines"],
    hints: [
      "Each fold that matches becomes what, when the paper is opened?",
      "The two folds were at right angles: one vertical, one horizontal.",
      "Each fold line is a line of symmetry, so at least 2.",
    ],
  },
  {
    n: 6, type: "short",
    question:
      "Mirror line x = 5 on a dot grid (columns 1-9, rows 1-9). Point A is at (2, 7). Write the mirror image A' as an ordered pair.",
    answer: "(8, 7)", accept: ["(8,7)"],
    hints: [
      "How far is A from the mirror line, and which coordinate does a vertical mirror change?",
      "Distance: 5 - 2 = 3. The image is 3 on the other side: 5 + 3. The row stays 7.",
      "A' = (8, 7).",
    ],
    wrongFeedback:
      "A vertical mirror flips left and right only. The point stays in the same row; only its column moves, to the same distance on the other side of the line.",
  },
  {
    n: 7, type: "short",
    question:
      "Mirror line is the horizontal line y = 4. Point B is at (6, 1). Write B' as an ordered pair.",
    answer: "(6, 7)", accept: ["(6,7)"],
    hints: [
      "A horizontal mirror line flips a point up-down - which coordinate changes now?",
      "B is 4 - 1 = 3 rows below the line, so B' is 3 rows above it: 4 + 3 = 7. The column stays 6.",
      "B' = (6, 7).",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Jay says: \"A parallelogram with vertices (1, 1), (6, 1), (8, 3) and (3, 3) has a vertical line of symmetry, because it has two long sides and two short sides like a rectangle.\" Find Jay's mistake and state whether the shape has a vertical line of symmetry.",
    answer:
      "Jay is wrong - the parallelogram has NO vertical line of symmetry (in fact, no line of symmetry at all): its slanted sides lean the same way, so the reflected halves never match.",
    accept: ["No", "No vertical line of symmetry", "Jay is wrong; it has no line of symmetry at all"],
    hints: [
      "A rectangle's sides are vertical and horizontal; what is different about this shape's left and right sides?",
      "Try the mirror test on one vertex: reflect (1, 1) and (8, 3) across x = 4.5 - do the images land on vertices of the shape?",
      "The reflected points do not land on the shape's vertices, so the halves cannot match - Jay confused \"two pairs of equal sides\" with symmetry.",
    ],
    wrongFeedback:
      "Having pairs of equal sides is not the test. The test is the fold: if the halves do not land exactly on each other, there is no symmetry across that line - like the slanted parallelogram.",
  },
  {
    n: 9, type: "short",
    question:
      "A tile pattern is drawn on a dot grid with mirror line x = 6. One half of the pattern has points (4, 8) and (2, 5). Write the two mirror points needed to complete the pattern.",
    answer: "(8, 8); (10, 5)",
    accept: ["(8, 8), (10, 5)", "(8,8); (10,5)", "(8,8), (10,5)", "(10, 5); (8, 8)"],
    hints: [
      "Work one point at a time: how far is each from x = 6?",
      "(4, 8) is 2 left of the line -> 2 right: (8, 8). (2, 5) is 4 left -> 4 right: (10, 5). Rows never change across a vertical mirror.",
      "Mirror points: (8, 8) and (10, 5).",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - counting lines",
    question:
      "How many lines of symmetry does a regular hexagon (a 6-sided shape with all sides and angles equal) have?",
    answer: "6", accept: ["6 lines of symmetry", "6 lines"],
    hints: [
      "Count the folds vertex-to-opposite-vertex first.",
      "A regular hexagon has 3 vertex-to-vertex lines and 3 side-midpoint-to-side-midpoint lines.",
      "3 + 3 = 6 lines of symmetry.",
    ],
    wrongFeedback:
      "Do not guess from the name. Count the folds that actually work: vertex-to-vertex lines and midpoint-to-midpoint lines, one test at a time.",
  },
];
