// Lesson G5U09 L3 - transcribed from curriculum/content/G5U09-symmetry.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G5U09L3_GOAL =
  "I can use the regular-polygon rule (equal sides = lines of symmetry = order of symmetry), I know a circle has infinitely many lines of symmetry and infinite order, I can compare a shape's symmetry counts with its equal sides and angles, and I can classify shapes by their symmetry and recognize symmetry in nature and in First Nations, Métis and Inuit designs.";

export const G5U09L3_VOCAB = [
  { term: "Regular polygon", def: "a polygon with all sides equal and all angles equal (a regular pentagon has 5 of each)." },
  { term: "Infinite", def: "without end; a circle's symmetry counts are infinite because a matching fold or turn exists at every possible angle." },
  { term: "Classify", def: "to sort shapes into groups by a chosen property - here, by their numbers of lines and order of symmetry." },
  { term: "Plane of symmetry", def: "(from L1) the flat sheet that cuts a 3-D shape into two mirror-image halves." },
];

export const G5U09L3_TEACHING = {
  workedExample:
    "A regular pentagon: 5 equal sides, 5 equal angles. Step 1: Fold test. A line from each vertex to the midpoint of the opposite side makes the halves match - that is one working fold per vertex: 5 lines of symmetry. Step 2: Turn test. The smallest turn moves each vertex to the next vertex: 360 / 5 = 72°, and the shape overlaps 5 times in a full turn - order 5. Step 3: Notice the pattern. Regular hexagon (6 equal sides): 6 lines, order 6. Regular octagon (8): 8 lines, order 8. For a regular polygon, the number of lines of symmetry and the order of symmetry both equal the number of sides - and the number of equal angles is that same number too. One count gives you all three. Step 4: The rule needs the word REGULAR. An isosceles triangle has 2 equal sides but only 1 line of symmetry and no rotation symmetry - equal sides alone do not set the counts; for non-regular shapes, run the fold and turn tests. Say it plainly: regular polygon -> count the sides once and you know both symmetry numbers. Anything else -> test, don't guess.",
  selfExplanation: {
    prompt: "The regular-polygon rule works because…",
    choices: [
      "Every regular polygon's sides are all equal AND its angles are all equal, so each vertex gives the same fold and the same turn",
      "All shapes have as many lines of symmetry as sides",
      "Because regular polygons are the only shapes with symmetry",
    ],
    answer: "Every regular polygon's sides are all equal AND its angles are all equal, so each vertex gives the same fold and the same turn",
  },
  paired: "A regular hexagon tile: state its lines of symmetry and its order of symmetry. -> 6 lines; order 6.",
  faded:
    "\"A regular polygon has 9 equal sides. Its lines of symmetry number ___, and its order of symmetry is ___.\" -> 9; 9",
  visuals: {
    workedExample: {
      kind: "polygons",
      shapes: [{ preset: "regularPentagon", label: "regular pentagon" }],
      caption:
        "A regular pentagon: 5 equal sides, 5 equal angles. One working fold from each vertex to the midpoint of the opposite side — 5 lines of symmetry. The smallest turn, 360 / 5 = 72°, overlaps it 5 times in a full turn — order 5. For a regular polygon, sides = lines of symmetry = order of symmetry.",
    } satisfies VisualSpec,
    paired: {
      kind: "polygons",
      shapes: [{ preset: "regularHexagon", label: "regular hexagon" }],
      caption:
        "A regular hexagon tile: count the sides once — 6 lines of symmetry and order 6. The regular-polygon rule gives both numbers from the one count.",
    } satisfies VisualSpec,
  },
};

export const G5U09L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "How many lines of symmetry does a regular decagon (10 equal sides, 10 equal angles) have?",
    answer: "10",
    visual: {
      kind: "polygons",
      shapes: [{ preset: "regularOctagon", points: [[5, 0], [7.9, 1], [9.8, 3.5], [9.8, 6.5], [7.9, 9], [5, 10], [2.1, 9], [0.2, 6.5], [0.2, 3.5], [2.1, 1]], label: "regular decagon — 10 equal sides" }],
      caption:
        "A regular decagon: all sides equal, all angles equal. For a regular polygon the line count equals the side count — count the sides.",
    },
    hints: [
      "Is a decagon with all sides and angles equal \"regular\"? Which rule applies?",
      "For a regular polygon, lines of symmetry = number of sides.",
      "10 sides - 10 lines of symmetry.",
    ],
    wrongFeedback:
      "Apply the regular-polygon rule: for a regular polygon, the lines of symmetry equal the number of sides. A regular decagon has 10 sides - 10 lines of symmetry.",
  },
  {
    n: 2, type: "short",
    question: "What is the order of symmetry of a regular dodecagon (12 equal sides, 12 equal angles)?",
    answer: "12",
    visual: {
      kind: "polygons",
      shapes: [{ preset: "regularOctagon", points: [[5, 0], [7.5, 0.7], [9.3, 2.5], [10, 5], [9.3, 7.5], [7.5, 9.3], [5, 10], [2.5, 9.3], [0.7, 7.5], [0, 5], [0.7, 2.5], [2.5, 0.7]], label: "regular dodecagon — 12 equal sides" }],
      caption:
        "A regular dodecagon: 12 equal sides, 12 equal angles. Apply the regular-polygon rule to the TURN test — the shape overlaps once per side in a full turn.",
    },
    hints: [
      "Apply the regular-polygon rule to the turn test.",
      "The smallest turn moves each vertex to the next: the shape overlaps once per side.",
      "12 sides - order 12.",
    ],
    wrongFeedback:
      "The order of a regular polygon equals its side count. A regular dodecagon has 12 sides - it overlaps 12 times in a full turn, so its order is 12.",
  },
  {
    n: 3, type: "mc",
    question: "Which shape has infinitely many lines of symmetry?",
    choices: ["A regular hexagon", "A circle", "A square", "A regular pentagon"], answer: "A circle",
    hints: [
      "Which of these passes the fold test on a line at ANY angle through its centre?",
      "Polygons have a fixed, countable set of folds; only the circle matches on every diameter line.",
      "The circle - a circle.",
    ],
    wrongFeedback:
      "A circle is not a polygon with a fixed set of folds: ANY line through its centre passes the fold test, and there is no end to how many such lines exist - infinitely many lines of symmetry.",
  },
  {
    n: 4, type: "short",
    question: "A regular heptagon has 7 equal sides and 7 equal angles. State (a) its number of lines of symmetry and (b) its order of symmetry.",
    answer: "(a) 7 lines; (b) order 7", accept: ["7 lines; order 7", "7; 7"],
    visual: {
      kind: "polygons",
      shapes: [{ preset: "regularHexagon", points: [[5, 0.5], [8.5, 2.2], [9.4, 6], [7, 9.1], [3, 9.1], [0.6, 6], [1.5, 2.2]], label: "regular heptagon — 7 equal sides" }],
      caption:
        "A regular heptagon (drawn to its 7 equal sides and 7 equal angles): one rule gives both symmetry numbers for a regular polygon, and both equal the number of sides.",
    },
    hints: [
      "One rule gives both numbers - what is it?",
      "For a regular polygon, both symmetry counts equal the number of sides.",
      "7 sides - 7 lines and order 7.",
    ],
    wrongFeedback:
      "The heptagon is regular, so the rule gives both numbers from the side count: 7 sides means 7 lines of symmetry AND order 7.",
  },
  {
    n: 5, type: "short",
    question: "A square has 4 equal sides and 4 equal angles. Compare: how do its number of lines of symmetry and its order of symmetry relate to the number 4?",
    answer: "Both equal 4", accept: ["Both equal 4 - the square is a regular polygon, so lines of symmetry = order of symmetry = number of equal sides = 4.", "Lines 4, order 4 - both equal the number of sides"],
    visual: {
      kind: "polygons",
      shapes: [{ preset: "square", label: "square" }],
      caption:
        "The square is a regular polygon — 4 equal sides and 4 equal angles. Compare its two symmetry numbers with that side count: the rule from the worked example says how all three numbers relate.",
    },
    hints: [
      "What kind of polygon is a square - regular or not?",
      "Regular polygons follow the rule from Chunk A: count the sides once.",
      "Lines 4, order 4, sides 4 - all the same number.",
    ],
    wrongFeedback:
      "For a regular polygon the two counts are EQUAL to the side count - they are not added together. A square has 4 sides, so it has 4 lines of symmetry and order 4, not 8 of either.",
  },
  {
    n: 6, type: "short",
    question: "In a Wampum belt pattern, each diamond is a rhombus whose two diagonals have different lengths. How many lines of symmetry does each diamond have?",
    answer: "2", accept: ["2 - the two diagonals"],
    visual: {
      kind: "polygons",
      shapes: [{ preset: "rhombus", label: "rhombus — one Wampum-belt diamond" }],
      caption:
        "One diamond of the belt: a rhombus whose two diagonals have different lengths. Its mirror lines run corner to corner — test a fold on EACH diagonal, then test whether any side-midpoint line can work.",
    },
    hints: [
      "A rhombus's mirror lines run corner to corner. Which lines are those?",
      "Folding on either diagonal lands the two halves exactly on each other (the different diagonal lengths do not stop the diagonals themselves being fold lines).",
      "Both diagonals work, and no side-midpoint line does - 2 lines.",
    ],
    wrongFeedback:
      "The rhombus's fold lines are its two diagonals: folding on either diagonal lands the equal sides on each other. A fold joining the midpoints of opposite sides would pair shorter edges with longer ones and fail.",
  },
  {
    n: 7, type: "short",
    question: "A quilt block is a square divided by its two diagonals into 4 triangles. The top and bottom triangles are red; the left and right triangles are blue. Counting the colours as part of the design, how many lines of symmetry does the block have?",
    answer: "2", accept: ["2 - the vertical and horizontal lines only. (Folding on a diagonal would land red on blue, so the design would not match, even though the square's outline would.)", "2 - vertical and horizontal only"],
    hints: [
      "In a design, what has to match after a fold - only the outline, or the colours too?",
      "Test the vertical fold: left blue lands on right blue, and each red triangle lands on itself. Now test the horizontal fold: top red lands on bottom red, and each blue triangle lands on itself.",
      "Vertical and horizontal folds match shape AND colour; diagonal folds swap red with blue and fail - 2 lines.",
    ],
    wrongFeedback:
      "The colours are part of the design. The diagonal folds would land red squares on blue squares, so they fail the match test even though the outline fits. Only the two side-midpoint folds keep every colour in place - 2 lines.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Jayden says: \"A regular pentagon has 10 lines of symmetry, because it has 5 sides and 5 angles and you add them together.\" Find Jayden's mistake and state the correct number of lines of symmetry and the order of symmetry.",
    answer: "5 lines of symmetry and order 5", accept: ["Jayden's mistake: the angles are not extra folds to add - for a regular polygon the number of lines of symmetry EQUALS the number of sides (and the angles count the same vertices). A regular pentagon has 5 lines of symmetry and order 5, not 10.", "5 lines; order 5"],
    visual: {
      kind: "polygons",
      shapes: [{ preset: "regularPentagon", label: "regular pentagon" }],
      caption:
        "Count the working folds directly on the regular pentagon: one from each vertex to the midpoint of the opposite side. The angles are not extra folds to add — for a regular polygon, one number does everything.",
    },
    hints: [
      "What does the regular-polygon rule say the line count equals?",
      "Count the working folds directly: one from each vertex to the midpoint of the opposite side - how many vertices are there?",
      "5 vertices give 5 folds and 5 overlaps - 5 lines, order 5.",
    ],
    wrongFeedback:
      "The angles are not extra folds. For a regular polygon, one number does everything: sides = lines of symmetry = order of symmetry. A regular pentagon is 5, 5, 5 - not 10.",
  },
  {
    n: 9, type: "short",
    question: "A snowflake has 6 identical branches, evenly spaced around its centre. (a) What is its order of symmetry? (b) How many lines of symmetry does it have?",
    answer: "(a) Order 6. (b) 6 lines of symmetry", accept: ["Order 6; 6 lines", "6; 6"],
    hints: [
      "How many identical parts are spaced around the centre?",
      "Each part gives one overlap in a full turn - and the arrangement matches the regular 6-sided pattern from Chunk A.",
      "6 parts - order 6 and 6 lines.",
    ],
    wrongFeedback:
      "Six identical branches give one overlap per branch: the smallest turn moves each branch onto the next, and the snowflake overlaps 6 times in a full turn - order 6 (with 6 lines of symmetry too).",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Three shapes are described by their symmetry numbers. Shape A: 0 lines of symmetry, no rotation symmetry. Shape B: 2 lines of symmetry, order 2. Shape C: 5 lines of symmetry, order 5. Which shape could be a regular polygon, and how many sides does it have?",
    answer: "Shape C - a regular pentagon with 5 sides", accept: ["Shape C - a regular polygon's two symmetry numbers are equal (both equal its number of sides), so C is a regular pentagon with 5 sides. (A fails because a regular polygon always has lines; B's numbers are equal too, but no regular polygon has exactly 2 sides... rather, B matches a rectangle or rhombus, whose counts are not produced by the regular-polygon rule.)", "Shape C; 5 sides"],
    hints: [
      "What must be true of the two numbers for the regular-polygon rule to apply?",
      "They must be equal AND both equal the side count. Check C: 5 and 5.",
      "Shape C - 5 sides.",
    ],
    wrongFeedback:
      "The regular-polygon rule needs the two numbers EQUAL - lines = order = sides. Only Shape C qualifies (5 and 5), so it is a regular pentagon with 5 sides. Shape B's numbers match too, but no regular polygon has 2 sides.",
  },
];
