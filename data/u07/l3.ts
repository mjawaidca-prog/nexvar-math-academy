// Lesson U07 L3 - transcribed from curriculum/content/U07-L3-tessellations-and-symmetry-in-design.md
import type { PracticeItem } from "../u04";

export const U07L3_GOAL =
  "I can say whether a shape tessellates by checking the angles around a point, and I can describe the reflection and rotation symmetry in a tessellation - including the eight-pointed star design used in First Nations and Métis star blankets.";

export const U07L3_VOCAB = [
  { term: "Tessellation", def: "a pattern of shapes covering a flat surface with no gaps and no overlaps." },
  { term: "Tile", def: "one shape repeated to make a tessellation." },
  { term: "Vertex point (of a tessellation)", def: "a point where the corners of tiles meet." },
  { term: "Interior angle", def: "the angle inside a shape at one of its corners." },
];

export const U07L3_TEACHING = {
  workedExample:
    "Do regular hexagons tessellate? Step 1: The interior angle of a regular hexagon is 120°. Step 2: Around one vertex point, 3 hexagons can meet: 120° + 120° + 120° = 360°. Step 3: The angles fill the full turn exactly - no gap, no overlap. So regular hexagons DO tessellate (this is the honeycomb pattern). The test is always the same: the interior angles meeting at a point must add to exactly 360°. Squares pass (4 x 90° = 360°) and equilateral triangles pass (6 x 60° = 360°).",
  selfExplanation: {
    prompt: "A shape tessellates on its own when...",
    choices: [
      "Its interior angles can meet around a point and add to exactly 360°",
      "It has at least one line of symmetry",
    ],
    answer: "Its interior angles can meet around a point and add to exactly 360°",
  },
  paired:
    "Do regular pentagons tessellate? Interior angle of a regular pentagon = 108°. -> No. 3 pentagons give 3 x 108° = 324°, leaving a 36° gap, and 4 pentagons give 432°, which overlaps. No whole number of pentagons makes exactly 360°, so regular pentagons do NOT tessellate.",
  faded:
    "\"Square tiles meet 4 at a point: 4 x 90° = ___°, so squares tessellate.\" -> 360°",
};

export const U07L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question:
      "Square tiles cover a floor with no gaps and no overlaps. Is this a tessellation? Answer Yes or No.",
    answer: "Yes",
    hints: [
      "What two things must be true of the cover - what about gaps, what about overlaps?",
      "Check the floor: every corner is covered exactly once.",
      "No gaps and no overlaps - Yes, it is a tessellation.",
    ],
  },
  {
    n: 2, type: "mc",
    question: "Which regular shape does NOT tessellate on its own?",
    choices: ["Equilateral triangle", "Square", "Regular pentagon", "Regular hexagon"],
    answer: "Regular pentagon",
    hints: [
      "Run the angle test on each: can its interior angle divide 360 exactly?",
      "Triangle 60°, square 90°, hexagon 120° all divide 360 - pentagon 108°: 360 / 108 is not a whole number.",
      "Regular pentagon - the third choice.",
    ],
  },
  {
    n: 3, type: "short",
    question:
      "Equilateral triangles meet at one vertex point of a tessellation, 6 triangles around the point. What is the interior angle of each triangle? (The angles around the point add to 360°.)",
    answer: "60°", accept: ["60"],
    hints: [
      "Six equal angles add to 360 - divide.",
      "360 / 6 = 60.",
      "Each interior angle is 60°.",
    ],
  },
  {
    n: 4, type: "mc",
    question:
      "A single tile shape leaves a small wedge-shaped gap every time tiles meet at a point. The tile does NOT tessellate. The best explanation is:",
    choices: [
      "The tile has no lines of symmetry",
      "The interior angles meeting at the point do not add to exactly 360°",
      "The tile is too small",
      "The tile is curved",
    ],
    answer: "The interior angles meeting at the point do not add to exactly 360°",
    hints: [
      "What does the gap tell you about the angle sum at that point?",
      "A gap means the angles add to less than 360°; an overlap would mean more. Tessellating needs exactly 360°.",
      "The angle sum is not exactly 360° - the second choice.",
    ],
    wrongFeedback:
      "A tessellation allows no gaps at all. If the angles around a point add to less than 360°, the leftover wedge is a gap, and the pattern is not a tessellation of that shape alone.",
  },
  {
    n: 5, type: "short",
    question:
      "A kitchen backsplash uses regular hexagon tiles. At each vertex point of the pattern, 3 hexagons meet. What is the interior angle of a regular hexagon? Show the division you use.",
    answer: "120°", accept: ["120", "360 / 3 = 120°", "120 degrees"],
    hints: [
      "Three equal angles fill 360° around the point.",
      "Divide 360 by the number of tiles at the point.",
      "360 / 3 = 120°.",
    ],
  },
  {
    n: 6, type: "short",
    question: "How many points does the star at the centre of a star blanket design have?",
    answer: "8", accept: ["8 points"],
    hints: [
      "Count the tips radiating from the centre of the described design.",
      "The worked example counted the star's tips one by one around the centre.",
      "The star has 8 points.",
    ],
  },
  {
    n: 7, type: "short",
    question: "How many lines of symmetry does the eight-pointed star have?",
    answer: "8", accept: ["8 lines of symmetry", "8 lines"],
    hints: [
      "Count folds through opposite points first, then folds through the gaps between points.",
      "4 point-to-point lines + 4 gap-to-gap lines.",
      "4 + 4 = 8 lines of symmetry.",
    ],
    wrongFeedback:
      "The eight-pointed star folds two ways: through opposite points AND through the gaps between points. Count both families: 4 + 4 = 8.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Noah says: \"A regular pentagon tessellates, because it has 5 lines of symmetry, and shapes with symmetry always tile.\" Find Noah's mistake and state whether a regular pentagon tessellates.",
    answer:
      "Noah is wrong - a regular pentagon does NOT tessellate: its interior angle is 108°, and no whole number of 108° angles adds to exactly 360° (3 x 108° = 324° leaves a gap; 4 x 108° = 432° overlaps). Symmetry and tiling are different tests.",
    accept: ["No", "It does not tessellate"],
    hints: [
      "Which test decides tiling - the fold test or the angle-around-a-point test?",
      "Try to fill 360° with 108° angles: what do 3 and 4 pentagons give?",
      "324° (gap) and 432° (overlap) - neither is 360°, so pentagons do not tessellate, whatever their symmetry.",
    ],
    wrongFeedback:
      "Symmetry is about a shape matching itself; tessellation is about angles filling 360° around a point. A regular pentagon has 5 lines of symmetry and still cannot tile - run the angle test, not the fold test.",
  },
  {
    n: 9, type: "short",
    question:
      "One of the diamond pieces in the star design has angles of 45° and 135°. Around the centre of the star, 8 diamonds meet tip to tip, each using its 45° angle at the centre. What is the total of the angles around the centre, and does the design close with no gap?",
    answer: "360°, and Yes - the design closes exactly, with no gap and no overlap",
    accept: ["360°", "360°, Yes", "360 degrees, yes"],
    hints: [
      "Multiply the number of diamonds by the angle each one puts at the centre.",
      "8 x 45°.",
      "8 x 45° = 360° - exactly a full turn, so the centre closes perfectly.",
    ],
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - design description",
    question:
      "Which statement describes BOTH symmetries of the eight-pointed star design correctly?",
    choices: [
      "4 lines of symmetry; smallest turn 90°",
      "8 lines of symmetry; smallest turn 45°",
      "8 lines of symmetry; smallest turn 90°",
      "0 lines of symmetry; smallest turn 45°",
    ],
    answer: "8 lines of symmetry; smallest turn 45°",
    hints: [
      "Get the lines first: point-to-point folds plus gap-to-gap folds.",
      "Then the turn: smallest turn = 360 / 8 points.",
      "8 lines of symmetry and smallest turn 45° - the second choice.",
    ],
  },
];
