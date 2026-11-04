// Lesson G3U08 L2 - transcribed from curriculum/content/G3U08-polygons.md
import type { PracticeItem } from "../u04";

export const G3U08L2_GOAL =
  "I can count the vertices and angles of a polygon, and I can test an angle with the corner of a book or a piece of paper: if the corner fits exactly, the angle is a right angle. I can say whether a polygon's angles are all equal.";

export const G3U08L2_VOCAB = [
  { term: "Vertex", def: "a corner of a polygon, where two sides meet. (More than one are called vertices.)" },
  { term: "Angle", def: "the opening at a vertex, between the two sides that meet there." },
  { term: "Right angle", def: "an angle that matches the corner of a book or a piece of paper exactly. The capital letter L shows one." },
  { term: "Referent", def: "a familiar object you compare against. The book corner is our referent for a right angle: we test angles against it instead of measuring." },
];

export const G3U08L2_TEACHING = {
  workedExample:
    "Count around a quadrilateral drawn on the board: side, corner, side, corner... It has 4 sides and 4 vertices, and at each vertex there is an angle - the opening between the two sides that meet there. Sides, vertices, and angles always come in the same count. Now test one angle: hold the corner of a piece of paper against it. The paper corner slides in with no gap and no overlap - it fits EXACTLY. That angle is a right angle. The paper corner is our referent: an angle is a right angle if the referent fits it exactly, a smaller angle if the opening is narrower than the corner, and a bigger angle if the opening is wider.",
  selfExplanation: {
    prompt: "Why do we test with a book corner instead of just looking at the angle?",
    choices: [
      "Looks can fool you - the referent gives the same exact test every time: fit means right angle, gap or overlap means not",
      "Because books are always nearby",
    ],
    answer: "Looks can fool you - the referent gives the same exact test every time: fit means right angle, gap or overlap means not",
  },
  paired: "How many vertices and how many angles does a hexagon have? -> 6 vertices and 6 angles",
  faded:
    "\"An octagon has ___ vertices and ___ angles.\" -> 8; 8",
};

export const G3U08L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "How many vertices does a hexagon have?",
    answer: "6", accept: ["6 vertices"],
    hints: [
      "Count the sides of a hexagon first.",
      "Every side ends at a vertex - sides and vertices always match in count.",
      "Six sides means six corners.",
    ],
    wrongFeedback:
      "Vertices match sides one-for-one. A hexagon has 6 sides, so count 6 corners.",
  },
  {
    n: 2, type: "short",
    question: "You hold the corner of a book against an angle of a shape and it fits exactly, with no gap and no overlap. What kind of angle is it?",
    answer: "A right angle", accept: ["Right angle", "right angle"],
    hints: [
      "What tool did we use, and what does an exact fit mean?",
      "The book corner IS our known angle. Matching it exactly copies that angle.",
      "The known angle the corner shows is the...",
    ],
    wrongFeedback:
      "An exact fit with the book-corner referent is the test. That is the definition we use.",
  },
  {
    n: 3, type: "short",
    question: "A quadrilateral has 4 right angles, and its sides going around are 6 cm, 4 cm, 6 cm, 4 cm. Is it a square? Answer yes or no and say why.",
    answer: "No", accept: ["No - its sides are not all equal (6, 4, 6, 4), so it is a rectangle. A square also needs all sides equal.", "no"],
    hints: [
      "What does a square require - one property or two?",
      "This shape passes the angle test. Now run the side test on 6, 4, 6, 4.",
      "Sides not all equal -> it fails the full square test. It is the other right-angled quadrilateral.",
    ],
    wrongFeedback:
      "Right angles alone do not make a square. Check the sides too: a square needs 4 right angles AND 4 equal sides.",
  },
  {
    n: 4, type: "short",
    question: "True or false: all the angles of a square are equal.",
    answer: "True", accept: ["true"],
    hints: [
      "What does the book corner say about ONE corner of a square?",
      "It says the same thing about all four corners.",
      "Four angles that all match one referent match each other.",
    ],
    wrongFeedback:
      "Each angle matches the same book corner exactly. Angles that match the same referent are equal to each other.",
  },
  {
    n: 5, type: "mc",
    question: "Which shape has exactly ONE right angle?",
    choices: ["A square", "A rectangle", "A triangle in which one corner fits the book corner exactly and the other two corners are sharper (narrower)", "A regular pentagon, whose angles are all equal and none fits the book corner"], answer: "A triangle in which one corner fits the book corner exactly and the other two corners are sharper (narrower)",
    hints: [
      "Count right angles shape by shape - do not stop at the first shape with any.",
      "Square: 4. Rectangle: 4. Regular pentagon: 0.",
      "'Exactly one' is a counting answer - only one shape's count is 1.",
    ],
    wrongFeedback:
      "A) and B) have FOUR right angles each. D) has none - its angles are all equal but wider than the book corner. Only C) has exactly one.",
  },
  {
    n: 6, type: "mc",
    question: "Which is a good referent for testing a right angle?",
    choices: ["The corner of a book", "The point of a sharp pencil", "A round coin", "A slanted slide"], answer: "The corner of a book",
    hints: [
      "A referent must show the exact angle we are testing for. Which option IS a right angle?",
      "A pencil point is narrower; a coin has no angle; a slide is slanted wider.",
      "The classroom object whose corner is a true right angle is the...",
    ],
    wrongFeedback:
      "A referent must BE a known right angle itself. Only the book corner is one; B) is a point, C) has no corner, and D) is slanted.",
  },
  {
    n: 7, type: "short",
    question: "A picture frame is a rectangle, and a book corner fits exactly into one of its corners. How many right angles does the frame have in total?",
    answer: "4", accept: ["4 right angles"],
    hints: [
      "What kind of angle does the book-corner fit prove for that one corner?",
      "Rectangles have the same angle at every corner - how many corners does a frame have?",
      "One fit x four identical corners = the total.",
    ],
    wrongFeedback:
      "A rectangle's corners all behave the same way: if one corner is a book-corner fit, all four are. Count them: 4.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Tom says: \"The angles of a rectangle cannot be equal, because its sides are not all equal.\" Find Tom's error.",
    answer: "Tom mixed up two different properties - a rectangle's angles are all right angles, so its angles are all equal whatever its sides do", accept: ["Tom's error: he mixed up two different properties. Side lengths and angles are separate - a rectangle's sides are equal only in opposite pairs, but all 4 of its angles are right angles, so its angles ARE all equal."],
    hints: [
      "Tom uses the SIDES to judge the ANGLES. Are those the same property?",
      "Test the angles directly: how does each corner of a rectangle do against the book corner?",
      "All four fit the referent - so the angles are equal, whatever the sides do.",
    ],
    wrongFeedback:
      "Judge each property with its own test: lengths with a measure, angles with the book corner. One property's answer never decides the other's.",
  },
  {
    n: 9, type: "short",
    question: "An angle opens wider than the corner of a book. Is it a right angle?",
    answer: "No", accept: ["No - it is greater than a right angle", "no"],
    hints: [
      "What does the book-corner test demand - close, or exact?",
      "Wider than the corner means the opening is bigger than the referent angle.",
      "Bigger than a right angle is not a right angle.",
    ],
    wrongFeedback:
      "The referent test is exact: a right angle fits the book corner with no gap and no overlap. Wider fails the test.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A quadrilateral has these angles: right angle, right angle, right angle, and one angle narrower than a book corner. Sam says it could be a rectangle. Is Sam right? Explain.",
    answer: "No", accept: ["No. A rectangle has 4 right angles - every corner must fit the book corner exactly. This shape has only 3 right angles, so it is not a rectangle.", "no"],
    hints: [
      "List the rectangle's requirements: how many right angles, exactly?",
      "Count this shape's right angles: three. Compare the counts.",
      "3 is not 4 - the shape fails the rectangle test. Say why, using the count.",
    ],
    wrongFeedback:
      "The gate needs the count: rectangles pass the book-corner test FOUR times. Three passes is not a rectangle.",
  },
];
