// Lesson U07 L6 - transcribed from curriculum/content/U07-L6-plotting-points-and-polygons.md
import type { PracticeItem } from "../u04";
import type { U07LessonData } from "./index";

export const U07L6_GOAL =
  "I can plot a set of points on the Cartesian plane, join them in order to form a polygon, name the polygon, describe a plotted polygon by listing its vertices, and count grid units to find the lengths of its horizontal and vertical sides.";

export const U07L6_VOCAB = [
  { term: "Plot", def: "to mark a point on the plane at its ordered pair." },
  { term: "Polygon", def: "a closed shape made of straight sides (triangles, quadrilaterals, pentagons, ...)." },
  { term: "Vertex", def: "a corner of a polygon; a polygon's vertices are listed in order around the shape (plural: vertices)." },
  { term: "Perimeter", def: "the total distance around a shape: the sum of all its side lengths." },
];

export const U07L6_TEACHING: U07LessonData["teaching"] = {
  workedExample:
    "On a plane with axes 0-10, plot A (1, 1), B (5, 1), C (5, 4) and D (1, 4). Join A to B, B to C, C to D, and D back to A. Step 1: Plot each point: across, then up. Step 2: Join them IN THE ORDER GIVEN, and close the shape by joining the last point back to the first. Skipping the closing side is the classic unfinished polygon. Step 3: Name it. The shape has 4 vertices and 4 sides; opposite sides match (bottom and top both run from x = 1 to x = 5; the sides both run from y = 1 to y = 4), and the corners are right angles. It is a rectangle.",
  selfExplanation: {
    prompt: "After joining the last point, you must also...",
    choices: [
      "Stop - the shape finishes itself",
      "Join the last point back to the first to close the polygon",
      "Measure the last side with a ruler instead",
    ],
    answer: "Join the last point back to the first to close the polygon",
  },
  paired:
    "Plot (3, 2), (7, 2) and (3, 5), joining in order and back to the start. What polygon appears? -> A triangle (3 vertices joined, closing from (3, 5) back to (3, 2)) - a right triangle with its right angle at (3, 2).",
  faded:
    "\"Points (3, 1), (7, 1), (7, 6), (3, 6) joined in order form a quadrilateral. Its name, from its matching opposite sides and right angles, is a ___\" -> rectangle",
  visuals: {
    workedExample: {
      kind: "graph",
      xRange: [0, 10],
      yRange: [0, 10],
      polygons: [
        {
          points: [
            [1, 1],
            [5, 1],
            [5, 4],
            [1, 4],
          ],
          tone: "a",
          vertexLabels: ["A", "B", "C", "D"],
        },
      ],
      points: [
        { at: [1, 1], label: "A (1, 1)" },
        { at: [5, 1], label: "B (5, 1)" },
        { at: [5, 4], label: "C (5, 4)" },
        { at: [1, 4], label: "D (1, 4)" },
      ],
      caption: "The four points plotted and joined in order — A to B to C to D and back to A to close the shape. Opposite sides match (bottom and top both run from x = 1 to x = 5; both upright sides run from y = 1 to y = 4) and every corner is a right angle: a rectangle.",
    },
    paired: {
      kind: "graph",
      xRange: [0, 10],
      yRange: [0, 10],
      polygons: [
        {
          points: [
            [3, 2],
            [7, 2],
            [3, 5],
          ],
          tone: "a",
        },
      ],
      points: [
        { at: [3, 2], label: "(3, 2)" },
        { at: [7, 2], label: "(7, 2)" },
        { at: [3, 5], label: "(3, 5)" },
      ],
      caption: "Three points joined in order and closed back to the start: a triangle. Its bottom side and its left side meet at (3, 2) in a right angle — a right triangle.",
    },
  },
};

export const U07L6_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question:
      "Plot the points (3, 2) and (3, 8) and join them. Is the segment horizontal or vertical, and how long is it?",
    answer: "Vertical, 6 units", accept: ["Vertical, 6", "Vertical - 6 units"],
    hints: [
      "The two points share which coordinate - and what does that force the segment to look like?",
      "Same x = 3 means directly above each other; length comes from the y's: 8 - 2.",
      "Vertical, 6 units.",
    ],
    wrongFeedback:
      "Same x (3) means one point sits directly above the other - vertical; the length comes from the y's: 8 - 2 = 6 units.",
    visual: {
      kind: "graph",
      xRange: [0, 10],
      yRange: [0, 10],
      lines: [
        { p1: [3, 2], p2: [3, 8], tone: "a" },
      ],
      points: [
        { at: [3, 2], label: "(3, 2)", tone: "a" },
        { at: [3, 8], label: "(3, 8)", tone: "a" },
      ],
      caption: "The segment joining (3, 2) and (3, 8): both points share x = 3, so the segment stands straight up. Its length is a grid count — subtract the y-values.",
    },
  },
  {
    n: 2, type: "mc",
    question:
      "Points (1, 4), (6, 4), (6, 7) and (1, 7) are plotted and joined in order, closing back to (1, 4). The polygon is a:",
    choices: ["Triangle", "Rectangle", "Pentagon", "Hexagon"], answer: "Rectangle",
    hints: [
      "Count the vertices first - how many sides will the polygon have?",
      "4 vertices, opposite sides equal (5 across, 3 up), right angles at each corner.",
      "A rectangle - the second choice.",
    ],
    wrongFeedback:
      "Count first: 4 vertices make a quadrilateral; opposite sides equal (5 across, 3 up) with right angles - a rectangle.",
    visual: {
      kind: "graph",
      xRange: [0, 10],
      yRange: [0, 10],
      polygons: [
        {
          points: [
            [1, 4],
            [6, 4],
            [6, 7],
            [1, 7],
          ],
          tone: "a",
        },
      ],
      points: [
        { at: [1, 4], label: "(1, 4)" },
        { at: [6, 4], label: "(6, 4)" },
        { at: [6, 7], label: "(6, 7)" },
        { at: [1, 7], label: "(1, 7)" },
      ],
      caption: "The four points plotted and joined in order, closing back to (1, 4). Count the vertices to know the family, then check the sides: opposite sides equal, right angles at every corner.",
    },
  },
  {
    n: 3, type: "short",
    question:
      "A quadrilateral is plotted with vertices, in order, (2, 2), (8, 2), (8, 6), (2, 6). List the lengths of its horizontal and vertical sides.",
    answer: "Horizontal sides 6 units; vertical sides 4 units",
    accept: ["6 units and 4 units", "Horizontal 6, vertical 4"],
    hints: [
      "Horizontal sides sit at y = 2 and y = 6 - subtract their endpoints' x values.",
      "Vertical sides sit at x = 2 and x = 8 - subtract their endpoints' y values.",
      "Horizontal 6, vertical 4.",
    ],
    wrongFeedback:
      "Subtract along each direction: horizontal sides 8 - 2 = 6 units; vertical sides 6 - 2 = 4 units.",
    visual: {
      kind: "graph",
      xRange: [0, 10],
      yRange: [0, 10],
      polygons: [
        {
          points: [
            [2, 2],
            [8, 2],
            [8, 6],
            [2, 6],
          ],
          tone: "a",
        },
      ],
      points: [
        { at: [2, 2], label: "(2, 2)" },
        { at: [8, 2], label: "(8, 2)" },
        { at: [8, 6], label: "(8, 6)" },
        { at: [2, 6], label: "(2, 6)" },
      ],
      caption: "The quadrilateral plotted from its vertices, in order. Read the horizontal sides off the bottom and top edges (subtract the x-values of their endpoints) and the vertical sides off the upright edges (subtract the y-values).",
    },
  },
  {
    n: 4, type: "mc",
    question:
      "Which ordered pair completes the rectangle whose other three vertices are (2, 1), (7, 1) and (7, 5)?",
    choices: ["(2, 5)", "(5, 2)", "(2, 7)", "(7, 2)"], answer: "(2, 5)",
    hints: [
      "The missing corner must share its x with (2, 1) and its y with (7, 5) - the corner diagonally across from (7, 1).",
      "x from the left side = 2; y from the top side = 5.",
      "(2, 5) - the first choice.",
    ],
    wrongFeedback:
      "The missing corner takes its x from the left side (2) and its y from the top side (5) - (2, 5).",
    visual: {
      kind: "graph",
      xRange: [0, 10],
      yRange: [0, 10],
      lines: [
        { p1: [2, 1], p2: [7, 1], tone: "a" },
        { p1: [7, 1], p2: [7, 5], tone: "a" },
      ],
      points: [
        { at: [2, 1], label: "(2, 1)", tone: "a" },
        { at: [7, 1], label: "(7, 1)", tone: "a" },
        { at: [7, 5], label: "(7, 5)", tone: "a" },
      ],
      caption: "Three corners of the rectangle are plotted and joined: the bottom side and the right side. The missing corner closes the shape — it must share its x with the left corner (2, 1) and its y with the top corner (7, 5).",
    },
  },
  {
    n: 5, type: "short",
    question:
      "A gardener marks a rectangular plot on grid paper with corners (1, 1), (9, 1), (9, 5) and (1, 5). Each grid unit is 1 metre. What is the perimeter of the plot?",
    answer: "24 m", accept: ["24", "24 metres"],
    hints: [
      "Perimeter needs all four sides - find the two different side lengths first.",
      "Length: 9 - 1 = 8. Width: 5 - 1 = 4.",
      "2 x (8 + 4) = 24 m (sides 8 + 4 + 8 + 4).",
    ],
    wrongFeedback:
      "Sides first: 9 - 1 = 8 m and 5 - 1 = 4 m; perimeter = 8 + 4 + 8 + 4 = 24 m.",
    visual: {
      kind: "graph",
      xRange: [0, 10],
      yRange: [0, 10],
      polygons: [
        {
          points: [
            [1, 1],
            [9, 1],
            [9, 5],
            [1, 5],
          ],
          tone: "a",
        },
      ],
      points: [
        { at: [1, 1], label: "(1, 1)" },
        { at: [9, 1], label: "(9, 1)" },
        { at: [9, 5], label: "(9, 5)" },
        { at: [1, 5], label: "(1, 5)" },
      ],
      caption: "The gardener's rectangular plot on the grid, corners (1, 1), (9, 1), (9, 5) and (1, 5). Perimeter is the walk around all four sides: count the long sides and the short sides off the grid first.",
    },
  },
  {
    n: 6, type: "short",
    question:
      "A pentagon is plotted. Its vertices, in order, are (4, 1), (7, 3), (6, 6), (2, 6) and (1, 3). How many sides does it have?",
    answer: "5", accept: ["5 sides"],
    hints: [
      "A polygon's side count always equals its... what count?",
      "Count the listed vertices: (4, 1), (7, 3), (6, 6), (2, 6), (1, 3) - five.",
      "5 vertices -> 5 sides.",
    ],
    wrongFeedback:
      "Do not name a polygon by its look. Count the vertices: 3 is a triangle, 4 a quadrilateral, 5 a pentagon, 6 a hexagon - then check sides and angles for a more exact name like rectangle.",
    visual: {
      kind: "graph",
      xRange: [0, 10],
      yRange: [0, 10],
      polygons: [
        {
          points: [
            [4, 1],
            [7, 3],
            [6, 6],
            [2, 6],
            [1, 3],
          ],
          tone: "a",
        },
      ],
      points: [
        { at: [4, 1], label: "(4, 1)" },
        { at: [7, 3], label: "(7, 3)" },
        { at: [6, 6], label: "(6, 6)" },
        { at: [2, 6], label: "(2, 6)" },
        { at: [1, 3], label: "(1, 3)" },
      ],
      caption: "The plotted pentagon with its five vertices joined in order. A polygon's side count always equals its vertex count — count the corners marked on the figure.",
    },
  },
  {
    n: 7, type: "short",
    question:
      "Look at the plotted triangle with vertices (3, 3), (9, 3) and (3, 7). Which vertex holds the right angle? (The horizontal and vertical sides meet there.)",
    answer: "(3, 3)", accept: ["(3,3)"],
    hints: [
      "Find the horizontal side (same y) and the vertical side (same x) - which vertex belongs to both?",
      "(3, 3) is an endpoint of both the bottom side and the left side.",
      "The right angle is at (3, 3).",
    ],
    wrongFeedback:
      "The right angle sits where the horizontal and vertical sides meet - both pass through (3, 3).",
    visual: {
      kind: "graph",
      xRange: [0, 10],
      yRange: [0, 10],
      polygons: [
        {
          points: [
            [3, 3],
            [9, 3],
            [3, 7],
          ],
          tone: "a",
        },
      ],
      points: [
        { at: [3, 3], label: "(3, 3)" },
        { at: [9, 3], label: "(9, 3)" },
        { at: [3, 7], label: "(3, 7)" },
      ],
      caption: "The plotted triangle: one side runs horizontally along y = 3 and one runs vertically along x = 3. The right angle sits at the one vertex where those two sides meet — find the vertex that belongs to both sides.",
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Mia joins the points (2, 2), (5, 6) and (2, 6) \"in the order written\" and says the polygon she drew is the same as the triangle with vertices (2, 2), (2, 6), (5, 6). Then she measures the side from (2, 2) to (2, 6) in her friend's list and writes \"length 2, because the points are (2, 2) and (2, 6)\". Find Mia's error in the LENGTH (the two vertex lists do name the same triangle), and give the correct length of the side from (2, 2) to (2, 6).",
    answer:
      "4 units - the side is vertical (same x = 2), so its length comes from the y-coordinates: 6 - 2 = 4. Mia read the shared coordinate instead of the changing one.",
    accept: ["4", "4 units"],
    hints: [
      "The side's endpoints share x = 2 - so which coordinates change along the side?",
      "Length of a vertical side = difference of the y's: 6 - 2.",
      "4 units, not 2.",
    ],
    wrongFeedback:
      "On a vertical side, the x-coordinate never changes, so it cannot give the length. Subtract the coordinates that DO change: y's for a vertical side, x's for a horizontal side.",
    visual: {
      kind: "graph",
      xRange: [0, 10],
      yRange: [0, 10],
      polygons: [
        {
          points: [
            [2, 2],
            [5, 6],
            [2, 6],
          ],
          tone: "a",
        },
      ],
      points: [
        { at: [2, 2], label: "(2, 2)" },
        { at: [5, 6], label: "(5, 6)" },
        { at: [2, 6], label: "(2, 6)" },
      ],
      caption: "Mia's triangle plotted from (2, 2), (5, 6) and (2, 6). The side from (2, 2) to (2, 6) is drawn standing straight up the line x = 2: along a vertical side the x never changes, so the length must come from the coordinates that DO change — count the side on the grid.",
    },
  },
  {
    n: 9, type: "short",
    question:
      "A sign is a quadrilateral plotted with vertices (5, 2), (9, 2), (8, 6) and (6, 6), in order. A friend asks for the sign's measurements. Give the lengths of the bottom side and the top side.",
    answer: "Bottom side 4 units; top side 2 units",
    accept: ["Bottom 4, top 2", "4 units and 2 units"],
    hints: [
      "The bottom side joins the two y = 2 vertices; subtract their x's.",
      "The top side joins the two y = 6 vertices; subtract their x's.",
      "Bottom 4, top 2. (The sign is narrower at the top - a trapezoid.)",
    ],
    wrongFeedback:
      "Subtract the x's at each height: bottom (y = 2): 9 - 5 = 4 units; top (y = 6): 8 - 6 = 2 units.",
    visual: {
      kind: "graph",
      xRange: [0, 10],
      yRange: [0, 10],
      polygons: [
        {
          points: [
            [5, 2],
            [9, 2],
            [8, 6],
            [6, 6],
          ],
          tone: "a",
        },
      ],
      points: [
        { at: [5, 2], label: "(5, 2)" },
        { at: [9, 2], label: "(9, 2)" },
        { at: [8, 6], label: "(8, 6)" },
        { at: [6, 6], label: "(6, 6)" },
      ],
      caption: "The sign plotted from its four vertices, in order: a quadrilateral narrower at the top — a trapezoid. The bottom side joins the two y = 2 vertices and the top side joins the two y = 6 vertices; subtract each pair's x-values.",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - complete the rectangle",
    question:
      "Three vertices of a rectangle are (3, 3), (3, 8) and (10, 8), given in order around the shape. Write the fourth vertex, and give the lengths of the rectangle's two different sides.",
    answer: "(10, 3); sides 7 units (horizontal) and 5 units (vertical)",
    accept: ["(10, 3); 7 and 5"],
    hints: [
      "Travel the given order: (3, 3) up to (3, 8), then across to (10, 8). The fourth corner closes the loop - it must sit across from (3, 3) at the same height.",
      "The fourth corner shares x with (10, 8) and y with (3, 3).",
      "(10, 3); horizontal side 10 - 3 = 7; vertical side 8 - 3 = 5.",
    ],
    wrongFeedback:
      "The fourth corner of a rectangle takes its x from one neighbour and its y from the other. Check that both neighbours' journeys agree before you write the pair.",
    visual: {
      kind: "graph",
      xRange: [0, 12],
      yRange: [0, 10],
      lines: [
        { p1: [3, 3], p2: [3, 8], tone: "a" },
        { p1: [3, 8], p2: [10, 8], tone: "a" },
      ],
      points: [
        { at: [3, 3], label: "(3, 3)", tone: "a" },
        { at: [3, 8], label: "(3, 8)", tone: "a" },
        { at: [10, 8], label: "(10, 8)", tone: "a" },
      ],
      caption: "Three corners of the rectangle, travelled in order: up the left side from (3, 3) to (3, 8), then across the top to (10, 8). The fourth corner closes the loop across from (3, 3): it takes its x from (10, 8) and its y from (3, 3). The two drawn sides give the rectangle's two side lengths.",
    },
  },
];
