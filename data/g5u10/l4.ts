// Lesson G5U10 L4 - transcribed from curriculum/content/G5U10-coordinate-geometry.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G5U10L4_GOAL =
  "I can model a polygon on a grid by listing its vertices in order, describe the vertices' locations, use coordinates in map and game problems (routes, shortest grid paths, hidden points), and combine everything from this unit without help.";

export const G5U10L4_VOCAB = [
  { term: "Polygon", def: "a closed flat shape with straight sides (triangles, rectangles and pentagons are polygons)." },
  { term: "Vertex", def: "a corner point of a polygon, located here by its ordered pair (plural: vertices). A polygon is modelled on a grid by listing its vertices in order around the shape." },
  { term: "Route", def: "a path described as a sequence of moves (right, up, left, down) with unit counts, from a start point to an end point." },
  { term: "Legend", def: "the key on a map that tells what each symbol or label stands for; on our grids, the list that matches landmarks to their coordinates." },
];

export const G5U10L4_TEACHING = {
  workedExample:
    "A rectangular garden plot has corners at (2, 2), (8, 2), (8, 5) and (2, 5). Model it and describe it. Step 1: Plot the vertices IN ORDER: (2, 2) bottom-left, (8, 2) bottom-right, (8, 5) top-right, (2, 5) top-left, and join back to the start. Step 2: Read the shape off the numbers: bottom vertices share second number 2 (a horizontal side); top vertices share second number 5; left vertices share first number 2; right vertices share first number 8. Horizontal and vertical sides only - a rectangle. Step 3: Measure from the pairs: width = 8 - 2 = 6 units (across); height = 5 - 2 = 3 units (up). Step 4: Describe any vertex on request: the top-right vertex is (8, 5) - 8 units from the vertical axis and 5 units from the horizontal axis. Say it plainly: a polygon on a grid IS its list of vertices, in order. Everything about it - shape, width, height - can be read straight off that list.",
  selfExplanation: {
    prompt: "A polygon is modelled on a grid by…",
    choices: [
      "Listing its vertices in order around the shape",
      "Naming its colour and area",
      "Counting the squares inside the shape",
    ],
    answer: "Listing its vertices in order around the shape",
  },
  paired: "A square plot has vertices (1, 3), (5, 3), (5, 7) and (1, 7). What is its side length? -> 4 units (across: 5 - 1 = 4; up: 7 - 3 = 4 - equal, as a square requires).",
  faded:
    "\"A rectangle's bottom side runs from (3, 2) to (9, 2). Its width is ___ units.\" -> 6 (9 - 3)",
  visuals: {
    workedExample: {
      kind: "graph",
      xRange: [0, 10], yRange: [0, 10], axisLabels: { x: "distance from the vertical axis", y: "distance from the horizontal axis" }, polygons: [{ points: [[2, 2], [8, 2], [8, 5], [2, 5]], vertexLabels: ["(2, 2)", "(8, 2)", "(8, 5)", "(2, 5)"] }],
      caption:
        "The garden plot, vertices joined in order: the bottom vertices share second number 2, the top vertices share 5, the left vertices share first number 2 and the right vertices share 8 — horizontal and vertical sides only, a rectangle. Width = 8 − 2 = 6 units across; height = 5 − 2 = 3 units up.",
    } satisfies VisualSpec,
    paired: {
      kind: "graph",
      xRange: [0, 10], yRange: [0, 10], axisLabels: { x: "distance from the vertical axis", y: "distance from the horizontal axis" }, polygons: [{ points: [[1, 3], [5, 3], [5, 7], [1, 7]], vertexLabels: ["(1, 3)", "(5, 3)", "(5, 7)", "(1, 7)"] }],
      caption:
        "The square plot, vertices joined in order. Across: 5 − 1 = 4 units. Up: 7 − 3 = 4 units. Equal, as a square requires — its side length is 4 units.",
    } satisfies VisualSpec,
  },
};

export const G5U10L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A triangle has vertices (1, 2), (5, 2) and (1, 6). Which vertex is the greatest distance from the horizontal axis, and what is that distance?",
    answer: "(1, 6) - 6 units from the horizontal axis", accept: ["(1, 6); 6 units", "(1, 6), 6 units"],
    visual: {
      kind: "graph",
      xRange: [0, 10], yRange: [0, 10], axisLabels: { x: "distance from the vertical axis", y: "distance from the horizontal axis" }, polygons: [{ points: [[1, 2], [5, 2], [1, 6]], vertexLabels: ["(1, 2)", "(5, 2)", "(1, 6)"] }],
      caption:
        "The triangle, vertices joined in order. Distance from the horizontal axis is the SECOND number of each pair — compare the three vertices' second numbers: 2, 2 and 6.",
    },
    hints: [
      "Distance from the horizontal axis is which number of each pair?",
      "Compare the second numbers: 2, 2 and 6.",
      "The largest second number is 6 - the vertex (1, 6), 6 units up.",
    ],
    wrongFeedback:
      "Distance from the horizontal axis is the SECOND number of each pair. The second numbers are 2, 2 and 6 - the largest is 6, owned by (1, 6).",
  },
  {
    n: 2, type: "short",
    question: "For the same triangle - vertices (1, 2), (5, 2) and (1, 6) - how long is the side along the bottom, from (1, 2) to (5, 2)?",
    answer: "4 units", accept: ["4"],
    visual: {
      kind: "graph",
      xRange: [0, 10], yRange: [0, 10], axisLabels: { x: "distance from the vertical axis", y: "distance from the horizontal axis" }, polygons: [{ points: [[1, 2], [5, 2], [1, 6]], vertexLabels: ["(1, 2)", "(5, 2)", "(1, 6)"] }],
      caption:
        "The same triangle as item 1. Its bottom side joins two vertices at the same height, so the side's length is the gap between their first numbers.",
    },
    hints: [
      "Both endpoints are at the same height, so the side's length is the gap between their first numbers.",
      "5 - 1 = ?",
      "5 - 1 = 4 units.",
    ],
    wrongFeedback:
      "Both endpoints sit at height 2, so the bottom side's length is the gap between their first numbers: 5 - 1 = 4 units. The height (2) is not part of this side's length.",
  },
  {
    n: 3, type: "mc",
    question: "A rectangle has vertices (3, 3), (9, 3), (9, 7) and (3, 7). How wide is it (its horizontal side length)?",
    choices: ["4 units", "6 units", "7 units", "9 units"], answer: "6 units",
    visual: {
      kind: "graph",
      xRange: [0, 10], yRange: [0, 10], axisLabels: { x: "distance from the vertical axis", y: "distance from the horizontal axis" }, polygons: [{ points: [[3, 3], [9, 3], [9, 7], [3, 7]], vertexLabels: ["(3, 3)", "(9, 3)", "(9, 7)", "(3, 7)"] }],
      caption:
        "The rectangle, vertices joined in order. Its width is the across gap between the left vertices' first number and the right vertices' first number — subtract the first numbers, and beware: one choice is the height instead.",
    },
    hints: [
      "The width is the across gap between the left vertices (first number 3) and the right vertices (first number 9).",
      "Subtract the first numbers: 9 - 3.",
      "9 - 3 = 6 units. (The 4 in option A is the height, 7 - 3.)",
    ],
    wrongFeedback:
      "Width is the across gap: right first number minus left first number, 9 - 3 = 6 units. The 4-unit choice is the HEIGHT (7 - 3) - a different side.",
  },
  {
    n: 4, type: "short",
    question: "In a guessing game, a hidden point is described as \"5 units from the vertical axis and 5 units from the horizontal axis.\" A player guesses (5, 4) and misses. Write the hidden point's coordinates, and say what the guess got wrong.",
    answer: "The hidden point is (5, 5); the guess had the wrong up distance - 4 instead of 5, one unit too low", accept: ["The hidden point is (5, 5). The guess (5, 4) had the right across distance (5) but the wrong up distance - 4 instead of 5, one unit too low.", "(5, 5); the guess's second number was wrong"],
    visual: {
      kind: "graph",
      xRange: [0, 10], yRange: [0, 10], axisLabels: { x: "distance from the vertical axis", y: "distance from the horizontal axis" }, points: [{ at: [5, 5], label: "?", ring: true }, { at: [5, 4], label: "(5, 4) — the guess", tone: "b" }],
      caption:
        "The ringed ? is the hidden point, described by its two distances in the fixed order; the second marked point is the guess. Compare the hidden point's row with the guess's row — which distance did the guess get wrong?",
    },
    hints: [
      "Build the hidden point's pair from the two distances, in the fixed order.",
      "Compare the hidden pair with the guess number by number: which number differs?",
      "Hidden (5, 5); the guess's second number is 4, not 5 - one unit too low.",
    ],
    wrongFeedback:
      "Build the pair in the fixed order: 5 from the vertical axis, then 5 from the horizontal axis - (5, 5). The guess (5, 4) had the across distance right but its second number put it one unit too low.",
  },
  {
    n: 5, type: "short",
    question: "On a zoo map, the lions are at (2, 8), the elephants are at (9, 8), and the penguins are at (9, 3). A visitor at the lions follows the grid paths (along grid lines only) to visit the penguins, passing the elephants on the way. How long is the visitor's route in grid units?",
    answer: "12 grid units", accept: ["12", "12 grid units (7 right from the lions to the elephants' column, then 5 down to the penguins: 7 + 5 = 12). This is also the shortest possible grid route from the lions to the penguins."],
    visual: {
      kind: "graph",
      xRange: [0, 10], yRange: [0, 10], axisLabels: { x: "distance from the vertical axis", y: "distance from the horizontal axis" }, points: [{ at: [2, 8], label: "Lions (2, 8)", tone: "a" }, { at: [9, 8], label: "Elephants (9, 8)", tone: "b" }, { at: [9, 3], label: "Penguins (9, 3)", tone: "result" }], lines: [{ p1: [2, 8], p2: [9, 8], tone: "a" }, { p1: [9, 8], p2: [9, 3], tone: "b" }],
      caption:
        "The zoo route drawn along grid lines: lions to elephants changes only the first number; elephants to penguins changes only the second. Measure each leg by the number that changes, then add the legs.",
    },
    hints: [
      "Break the route into legs: lions -> elephants, then elephants -> penguins. Which number changes on each leg?",
      "Lions (2, 8) -> elephants (9, 8): first number 2 -> 9 = 7 right, height unchanged. Elephants (9, 8) -> penguins (9, 3): second number 8 -> 3 = 5 down.",
      "7 + 5 = 12 units.",
    ],
    wrongFeedback:
      "Measure each leg with the number that changes. Lions -> elephants: first numbers 2 -> 9 = 7 right. Elephants -> penguins: second numbers 8 -> 3 = 5 down. Total route: 7 + 5 = 12 grid units.",
  },
  {
    n: 6, type: "short",
    question: "A square garden has three vertices at (4, 1), (7, 1) and (7, 4). Write the missing fourth vertex.",
    answer: "(4, 4)", accept: ["(4,4)", "4, 4"],
    visual: {
      kind: "graph",
      xRange: [0, 10], yRange: [0, 10], axisLabels: { x: "distance from the vertical axis", y: "distance from the horizontal axis" }, points: [{ at: [4, 1], label: "(4, 1)" }, { at: [7, 1], label: "(7, 1)" }, { at: [7, 4], label: "(7, 4)" }],
      caption:
        "Three corners of the square garden are marked; the fourth is NOT — it is yours to find. It must share a first number with one marked corner and a second number with another, and the side lengths must match: 3 across and 3 up.",
    },
    hints: [
      "A square's fourth corner must share a first number with one given vertex and a second number with another - which of each is still unused?",
      "First numbers present: 4, 7, 7 - the missing corner needs first number 4 (to stand over (4, 1)). Second numbers present: 1, 1, 4 - it needs second number 4 (to sit beside (7, 4)). Check the side length: 7 - 4 = 3 across and 4 - 1 = 3 up - a true square.",
      "(4, 4).",
    ],
    wrongFeedback:
      "The fourth corner must complete the matching: first numbers must pair up (4 with 4, 7 with 7) and second numbers must pair up (1 with 1, 4 with 4). The missing vertex is (4, 4).",
  },
  {
    n: 7, type: "short",
    question: "A delivery robot starts at (1, 1) and follows this route: right 4, up 3, right 2. Write the robot's final coordinates.",
    answer: "(7, 4)", accept: ["(7,4)", "7, 4"],
    visual: {
      kind: "graph",
      xRange: [0, 10], yRange: [0, 10], axisLabels: { x: "distance from the vertical axis", y: "distance from the horizontal axis" }, points: [{ at: [1, 1], label: "Start (1, 1)", tone: "a", ring: true }],
      caption:
        "Only the robot's start is marked, ringed at (1, 1) — its route is described in the question, and its final point is yours to find. Right moves change the first number, up moves change the second; add each family of moves separately.",
    },
    hints: [
      "Sort the moves: right moves change the first number, up moves change the second. Add each family separately.",
      "First number: 1 + 4 + 2 = 7. Second number: 1 + 3 = 4.",
      "Final position (7, 4). (Walk it to check: (1, 1) -> (5, 1) -> (5, 4) -> (7, 4).)",
    ],
    wrongFeedback:
      "Right moves add to the FIRST number only: 1 + 4 + 2 = 7. Up moves add to the SECOND number only: 1 + 3 = 4. The robot ends at (7, 4).",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A student lists the vertices of a shape as (2, 3), (6, 3), (6, 8) and (2, 7), and says: \"It is a rectangle, 4 units wide and 5 units tall.\" Find the mistake.",
    answer: "The fourth vertex must be (2, 8), not (2, 7)", accept: ["The last vertex is wrong. For a rectangle 4 wide and 5 tall starting at (2, 3), the top-left vertex must be (2, 8) - the same first number as (2, 3) and the same second number as (6, 8). With (2, 7), the left side is only 4 units tall (7 - 3) while the right side is 5 (8 - 3), and the top side slants - the shape is not a rectangle.", "(2, 7) should be (2, 8)"],
    visual: {
      kind: "graph",
      xRange: [0, 10], yRange: [0, 10], axisLabels: { x: "distance from the vertical axis", y: "distance from the horizontal axis" }, points: [{ at: [2, 3], label: "(2, 3)" }, { at: [6, 3], label: "(6, 3)" }, { at: [6, 8], label: "(6, 8)" }, { at: [2, 7], label: "(2, 7)", tone: "attention", ring: true }],
      caption:
        "The student's four vertices are marked, NOT joined, and the ringed vertex is the one to check. In a rectangle every first number appears twice and every second number appears twice — check the ringed vertex against its partners: which of its numbers appears only once?",
    },
    hints: [
      "In a rectangle, each vertex shares its first number with one other vertex and its second number with one other vertex. Check (2, 7) against its partners.",
      "(2, 7) shares first number 2 with (2, 3) - but its second number 7 matches NO other vertex; the top partner (6, 8) has second number 8.",
      "The unmatched 7 breaks the rectangle: the fourth vertex must be (2, 8).",
    ],
    wrongFeedback:
      "A rectangle's vertices come in matched pairs: every first number appears twice and every second number appears twice. If one number appears only once, that vertex is wrong - check the partners.",
  },
  {
    n: 9, type: "short",
    question: "On a town map, the school is at (3, 6). The pool is 4 units right of and 2 units down from the school. The rink is at (7, 1). (a) Write the pool's coordinates. (b) Is the rink directly below the pool? Explain.",
    answer: "(a) The pool is at (7, 4). (b) Yes - the rink is directly below the pool", accept: ["(a) The pool is at (7, 4). (b) Yes - the rink (7, 1) has the same first number as the pool (7), so it is in the same column, directly below the pool (3 units below: 4 - 1 = 3).", "(7, 4); yes"],
    visual: {
      kind: "graph",
      xRange: [0, 10], yRange: [0, 10], axisLabels: { x: "distance from the vertical axis", y: "distance from the horizontal axis" }, points: [{ at: [3, 6], label: "School (3, 6)", tone: "a" }, { at: [7, 1], label: "Rink (7, 1)", tone: "b" }],
      caption:
        "The school and the rink are marked; the pool is NOT — it is yours to place from the school's pair: right changes the first number, down changes the second. For part (b), \"directly below\" is a first-number test: compare the pool's first number with the rink's.",
    },
    hints: [
      "For (a): apply the two moves to the school's pair - right changes the first number, down changes the second.",
      "Pool: 3 + 4 = 7 and 6 - 2 = 4 -> (7, 4). For (b): \"directly below\" is a first-number test - compare the pool's and rink's first numbers.",
      "Both first numbers are 7 - same column, directly below.",
    ],
    wrongFeedback:
      "Pool: right 4 changes the first number (3 + 4 = 7); down 2 changes the second (6 - 2 = 4) - the pool is (7, 4). \"Directly below\" then tests first numbers: pool 7, rink 7 - same column, so yes.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A pentagon-shaped park has vertices, in order: (2, 1), (6, 2), (8, 4), (4, 7) and (1, 4). (a) Which vertex is the highest? (b) Which two vertices are at the same height as each other, and what is that height?",
    answer: "(a) (4, 7). (b) (8, 4) and (1, 4), both at height 4", accept: ["(a) (4, 7) - it is 7 units from the horizontal axis, higher than every other vertex. (b) (8, 4) and (1, 4) - both are 4 units from the horizontal axis.", "(4, 7); (8, 4) and (1, 4) at height 4"],
    visual: {
      kind: "graph",
      xRange: [0, 10], yRange: [0, 10], axisLabels: { x: "distance from the vertical axis", y: "distance from the horizontal axis" }, polygons: [{ points: [[2, 1], [6, 2], [8, 4], [4, 7], [1, 4]], vertexLabels: ["(2, 1)", "(6, 2)", "(8, 4)", "(4, 7)", "(1, 4)"] }],
      caption:
        "The pentagon-shaped park, vertices joined in order and labelled with their pairs. Height is read from the second numbers only: list them — 1, 2, 4, 7, 4. The largest names the highest vertex; the repeated one names the two vertices at the same height.",
    },
    hints: [
      "Height is read from the second numbers only. List them: 1, 2, 4, 7, 4.",
      "The largest second number is 7 - which vertex owns it? And which second number appears twice?",
      "Highest: (4, 7). The repeated height is 4, owned by (8, 4) and (1, 4).",
    ],
    wrongFeedback:
      "Height lives in the second numbers only: 1, 2, 4, 7, 4. The largest is 7, owned by (4, 7) - the highest vertex. The repeated height is 4, shared by (8, 4) and (1, 4).",
  },
];
