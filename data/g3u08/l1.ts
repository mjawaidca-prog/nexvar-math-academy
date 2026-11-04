// Lesson G3U08 L1 - transcribed from curriculum/content/G3U08-polygons.md
import type { PracticeItem } from "../u04";

export const G3U08L1_GOAL =
  "I can describe the sides of a polygon: which sides are equal, which sides are parallel (they stay the same distance apart and never meet), and which sides are perpendicular (they meet at a right angle, like a book corner).";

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
      "No - every pair of sides in a triangle meets at a corner (a vertex), and parallel sides never meet",
      "Yes, if the triangle is big enough",
    ],
    answer: "No - every pair of sides in a triangle meets at a corner (a vertex), and parallel sides never meet",
  },
  paired: "The cover of a book is a rectangle. Name a pair of parallel sides on the cover -> The top edge and the bottom edge (also: the left edge and the right edge)",
  faded:
    "\"The two rails of a railway track stay the same distance apart and never meet, so the rails are ___ sides.\" -> parallel",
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
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Max says: \"Two sides of a triangle that meet at a corner can be parallel, if the triangle is drawn carefully.\" Find Max's error.",
    answer: "Sides that meet at a corner cannot be parallel - parallel sides never meet at all, so no triangle has any parallel sides", accept: ["Max's error: sides that meet at a corner cannot be parallel, in any drawing. Parallel sides never meet at all - meeting at a vertex is exactly what rules parallelism out. No triangle has any parallel sides."],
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
    question: "A pentagon is shaped like a house: a square bottom with a triangle roof, all in one shape. Its two wall sides stand straight up and would never meet, even if they were made much longer. What word describes those two wall sides?",
    answer: "Parallel", accept: ["parallel"],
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
