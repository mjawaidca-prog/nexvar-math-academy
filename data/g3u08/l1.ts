// Lesson G3U08 L1 - transcribed from curriculum/content/G3U08-polygons.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G3U08L1_GOAL =
  "I can tell which sides of a polygon are equal, which are parallel, and which are perpendicular.";

export const G3U08L1_VOCAB = [
  { term: "Polygon", def: "a closed shape with straight sides: triangles, quadrilaterals, pentagons, hexagons, and octagons are polygons." },
  { term: "Side", def: "one straight edge of a polygon. A polygon has exactly as many sides as vertices." },
  { term: "Parallel sides", def: "sides that stay the same distance apart and never meet, like the two rails of a train track." },
  { term: "Perpendicular sides", def: "sides that meet at a right angle, like the two edges that form the corner of a book." },
];

export const G3U08L1_TEACHING = {
  workedExample:
    "Picture a rectangle drawn on the board: a long top side, a long bottom side, and two short sides joining them. The top side and the bottom side run in the same direction. They stay the same distance apart along their whole length, and if you extended them forever they would never meet. Sides like that are parallel. The left side and the right side are also parallel to each other. So a rectangle has two pairs of parallel sides. Say it plainly: parallel is not 'both slanted' or 'both straight' - the test is: same distance apart, never meeting.",
  selfExplanation: {
    prompt: "Can two sides of a triangle ever be parallel?",
    choices: [
      "No — a triangle's sides all meet at corners, and parallel sides never meet.",
      "Yes, if the triangle is big enough",
    ],
    answer: "No — a triangle's sides all meet at corners, and parallel sides never meet.",
  },
  paired: "The cover of a book is a rectangle. Name a pair of parallel sides on the cover -> The top edge and the bottom edge (also: the left edge and the right edge)",
  faded:
    "\"The two rails of a railway track stay the same distance apart and never meet, so the rails are ___ sides.\" -> parallel",
  visuals: {
    workedExample: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 6, h: 3, parallelPairs: [[0, 2], [1, 3]], rightAngles: [0, 1, 2, 3], label: "rectangle" },
      ],
      caption: "Matching arrows mark the parallel pairs: top with bottom, left with right — same distance apart, never meeting. The little squares mark right angles.",
    } satisfies VisualSpec,
  },
  teaching2: {
    workedExample:
      "Stay with the book cover. Take the top edge and the left edge: they MEET at the corner of the cover. Hold a book corner (or the corner of a piece of paper) against that meeting point - it fits exactly. Two sides that meet at a right angle like this are perpendicular. Now measure the cover's sides with a strip of paper: the top and bottom are the same length, and the left and right are the same length. Sides with the same length are equal sides. A book cover has two pairs of equal sides - the pairs facing each other. A square goes further: all four of its sides are equal, its opposite sides are parallel, and its next-door sides are perpendicular.",
    selfExplanation: {
      prompt: "A square's next-door (adjacent) sides: are they parallel or perpendicular - and how do you know?",
      choices: [
        "Perpendicular - they meet at a corner, and the book corner fits that corner exactly",
        "Parallel - because all the sides of a square are equal",
      ],
      answer: "Perpendicular - they meet at a corner, and the book corner fits that corner exactly",
    },
    paired: "A triangle drawn on grid paper has every side 5 cm long. Are any of its sides NOT equal to the others? -> No - all three sides are equal",
    faded:
      "\"Opposite sides of a rectangle are equal in length and also ___ to each other.\" -> parallel",
  },
};

export const G3U08L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A polygon has 6 sides. What is it called?",
    answer: "A hexagon", accept: ["Hexagon", "hexagon"],
    hints: [
      "Count the sides out loud.",
      "Match the count to a name: 5 is pentagon - what is 6?",
      "Six sides is the hexagon family.",
    ],
    wrongFeedback:
      "Count the sides and use the name for that count: 3 triangle, 4 quadrilateral, 5 pentagon, 6 hexagon, 8 octagon.",
  },
  {
    n: 2, type: "short",
    question: "True or false: the two long edges of a ruler stay the same distance apart along the whole ruler, so they are parallel.",
    answer: "True", accept: ["true"],
    hints: [
      "What are the two tests for parallel?",
      "Do the ruler's long edges stay the same distance apart? Would they meet if extended?",
      "Both tests pass - so the statement is...",
    ],
    wrongFeedback:
      "Same distance apart and never meeting is exactly what parallel means. The ruler's long edges pass both tests.",
  },
  {
    n: 3, type: "short",
    question: "A quadrilateral's sides going around are 8 cm, 5 cm, 8 cm, 5 cm. How many pairs of equal sides does it have?",
    answer: "2 pairs", accept: ["2"],
    hints: [
      "List the four lengths in order.",
      "Pair each length with an identical length somewhere in the list.",
      "8 matches 8 and 5 matches 5 - count the matched pairs.",
    ],
    wrongFeedback:
      "Match the lengths: 8 pairs with 8, and 5 pairs with 5. Equal sides facing each other still count as a pair.",
  },
  {
    n: 4, type: "short",
    question: "A triangle has sides 4 cm, 4 cm, and 6 cm. How many of its sides are equal to another side?",
    answer: "2 sides", accept: ["2"],
    hints: [
      "Which length appears more than once?",
      "A side 'is equal to another side' only if a twin exists.",
      "The 4 cm length appears twice - that is how many sides have a twin.",
    ],
    wrongFeedback:
      "Only the matching lengths count. Two sides share the length 4 cm; the third side is alone.",
  },
  {
    n: 5, type: "mc",
    question: "Which pair of sides is perpendicular?",
    choices: ["The two rails of a train track", "The top edge and the side edge of a book cover, where they meet at the corner", "The top and bottom edges of a door", "Two opposite sides of a square"], answer: "The top edge and the side edge of a book cover, where they meet at the corner",
    hints: [
      "Perpendicular pairs must MEET. Cross out every pair that never meets.",
      "Rails, door edges, and opposite square sides are facing pairs - they never meet.",
      "The only pair that meets at a corner is on the book cover.",
    ],
    wrongFeedback:
      "Perpendicular sides MEET at a right angle. A, C, and D are all pairs that never meet - those are parallel pairs.",
  },
  {
    n: 6, type: "mc",
    question: "A square and a rectangle that is not a square are compared. Which statement is true?",
    choices: ["Only the square has parallel sides", "Both have two pairs of parallel sides", "Only the rectangle has equal sides", "Neither has perpendicular sides"], answer: "Both have two pairs of parallel sides",
    hints: [
      "Count the parallel pairs in a rectangle first: how many?",
      "Now the square: same count. A statement claiming only one shape has them must be wrong.",
      "Both shapes share the same facing-side structure: two pairs each.",
    ],
    wrongFeedback:
      "Opposite sides of both shapes are parallel - that is two pairs each. A) misses the rectangle's pairs; D) is wrong because both shapes have book-corner corners.",
  },
  {
    n: 7, type: "short",
    question: "A rectangular garden bed has long sides of 6 m and short sides of 3 m. Are its two long sides parallel or perpendicular to each other?",
    answer: "Parallel", accept: ["parallel"],
    hints: [
      "Where are the two long sides - next-door, or facing each other?",
      "Perpendicular sides have to touch at a corner. Do the long sides touch?",
      "Facing sides of a rectangle are the parallel ones.",
    ],
    wrongFeedback:
      "The two long sides face each other across the bed. Facing (opposite) sides of a rectangle never meet - they are parallel. Perpendicular sides must actually meet.",
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Max says: \"Two sides of a triangle that meet at a corner can be parallel, if the triangle is drawn carefully.\" What is Max's error?",
    choices: ["Sides that meet can never be parallel — parallel sides never meet at all", "Max is right if the triangle is drawn carefully", "Only big triangles have parallel sides"], answer: "Sides that meet can never be parallel — parallel sides never meet at all",
    hints: [
      "What does parallel require - say the definition first.",
      "Max's sides MEET at a corner. Can sides that meet pass the 'never meet' test?",
      "Meeting at a vertex is the one thing parallel sides never do. That is the error.",
    ],
    wrongFeedback:
      "Use the definition as the test: do the sides meet? If they meet - even at one point - they are not parallel.",
  },
  {
    n: 9, type: "short",
    question: "A house-shaped pentagon has two wall sides. They stand straight up and would never meet, even if made much longer. What word describes those two wall sides?",
    answer: "Parallel", accept: ["parallel"],
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "housePentagon", parallelPairs: [[1, 3]], label: "pentagon — a house shape" },
      ],
      caption: "The two wall sides carry the same arrow mark: they stand parallel, and would never meet however long they grew.",
    },
    hints: [
      "Ignore the roof - what is special about the two walls?",
      "They stand in the same direction and never get closer or farther apart.",
      "Same distance apart + never meeting = the word from Chunk A.",
    ],
    wrongFeedback:
      "Never meeting, no matter how far they are extended, is the test for parallel sides.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A quadrilateral has sides 5 cm, 7 cm, 5 cm, 7 cm going around. Describe its equal sides: are the equal sides opposite each other or next-door to each other?",
    answer: "Opposite each other", accept: ["The equal sides are opposite each other: the two 5 cm sides face each other, and the two 7 cm sides face each other. Next-door sides (5 beside 7) are not equal.", "opposite"],
    hints: [
      "Write the side lengths in a circle, in order: 5, 7, 5, 7.",
      "Join each 5 to the other 5 with your eyes - do the lines cross the middle of the shape, or run along its edge?",
      "Matching lengths sit across from each other: opposite, not next-door.",
    ],
    wrongFeedback:
      "The gate needs the positions, not just the lengths: going around 5, 7, 5, 7, the matching lengths sit across the shape from each other.",
  },
];
