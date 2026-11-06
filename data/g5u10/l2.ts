// Lesson G5U10 L2 - transcribed from curriculum/content/G5U10-coordinate-geometry.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G5U10L2_GOAL =
  "I can plot a point from its ordered pair - start at the origin, move across (first number), then up (second number) - I can describe the moves for any point, and I can spot patterns in plotted points, like points that line up vertically.";

export const G5U10L2_VOCAB = [
  { term: "Plot", def: "to mark a point on the grid at its ordered pair." },
  { term: "Grid lines", def: "the evenly spaced lines of the grid, 1 unit apart; points sit where grid lines cross." },
  { term: "Intersect", def: "to cross; the axes intersect at the origin, and a point sits where a vertical and a horizontal grid line intersect." },
  { term: "Position", def: "where a point is on the grid, fully described by its ordered pair." },
];

export const G5U10L2_TEACHING = {
  workedExample:
    "Plot the point (6, 2). Step 1: Start at the origin - always. Every plot begins at (0, 0). Step 2: The first number is the across move: distance from the vertical axis = 6. Slide right along the horizontal axis to 6. Step 3: The second number is the up move: distance from the horizontal axis = 2. From 6, move straight up 2 units. Step 4: Mark the point where you stop: it sits where the vertical grid line through 6 crosses the horizontal grid line through 2. That is (6, 2). Step 5: Check by contrast: (2, 6) starts the same way but slides right only 2 and climbs 6 - a different point, high up near the left. Across first, then up; the order of the moves matches the order of the numbers. Say it plainly: plot = walk. Across (first number), then up (second number), then mark where the grid lines cross.",
  selfExplanation: {
    prompt: "To plot (3, 7), the first move is…",
    choices: [
      "3 units up",
      "3 units right (across)",
      "7 units right (across)",
    ],
    answer: "3 units right (across)",
  },
  paired: "Describe the moves that plot (5, 5). -> Start at the origin, move 5 right, then 5 up.",
  faded:
    "\"To plot (1, 8): start at the origin, move ___ right, then ___ up.\" -> 1; 8",
  visuals: {
    workedExample: {
      kind: "graph",
      xRange: [0, 10], yRange: [0, 10], axisLabels: { x: "distance from the vertical axis", y: "distance from the horizontal axis" }, points: [{ at: [6, 2], label: "(6, 2)", tone: "result" }, { at: [2, 6], label: "(2, 6)", tone: "b" }],
      caption:
        "Plotting is a walk from the origin: across first — 6 units, the distance from the vertical axis — then up 2, and mark (6, 2), where the vertical grid line through 6 crosses the horizontal grid line through 2. The second marked point, (2, 6), swaps the moves and lands somewhere else.",
    } satisfies VisualSpec,
    paired: {
      kind: "graph",
      xRange: [0, 10], yRange: [0, 10], axisLabels: { x: "distance from the vertical axis", y: "distance from the horizontal axis" }, points: [{ at: [5, 5], label: "(5, 5)", tone: "result" }],
      caption:
        "Start at the origin, move 5 right, then 5 up: the marked point is (5, 5), equal distances from both axes.",
    } satisfies VisualSpec,
  },
};

export const G5U10L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Describe the moves that plot the point (5, 3), starting from the origin.",
    answer: "Move 5 units right (across), then 3 units up", accept: ["5 right, then 3 up", "5 units right, then 3 units up"],
    visual: {
      kind: "graph",
      xRange: [0, 10], yRange: [0, 10], axisLabels: { x: "distance from the vertical axis", y: "distance from the horizontal axis" }, points: [{ at: [5, 3], label: "(5, 3)", tone: "a" }],
      caption:
        "The marked point sits in the column 5 units from the vertical axis and the row 3 units from the horizontal axis. Describe the walk from the origin that lands there — across move first, then the climb.",
    },
    hints: [
      "Which number is the across move, and which is the up move?",
      "First number 5 = distance from the vertical axis = the slide right. Second number 3 = the climb.",
      "5 right, then 3 up.",
    ],
    wrongFeedback:
      "The walk copies the pair in order: across first (first number, 5 right), then up (second number, 3 up). Walking up first plots the swapped point (3, 5).",
  },
  {
    n: 2, type: "short",
    question: "Describe the moves that plot the point (4, 7), starting from the origin.",
    answer: "Move 4 units right, then 7 units up", accept: ["4 right, then 7 up", "4 units right, then 7 units up"],
    visual: {
      kind: "graph",
      xRange: [0, 10], yRange: [0, 10], axisLabels: { x: "distance from the vertical axis", y: "distance from the horizontal axis" }, points: [{ at: [4, 7], label: "(4, 7)", tone: "a" }],
      caption:
        "The marked point sits in the column 4 units from the vertical axis and the row 7 units from the horizontal axis. Describe the walk from the origin that lands there — across move first, then the climb.",
    },
    hints: [
      "Read the pair in order: across first.",
      "Across = 4 (the slide right); up = 7 (the climb).",
      "4 right, then 7 up.",
    ],
    wrongFeedback:
      "Read the pair in order: the first number is the slide right (4), the second is the climb (7). Describing 7 right and 4 up plots (7, 4) - the swapped point.",
  },
  {
    n: 3, type: "mc",
    question: "Which point sits in the top-left area of the grid - a short distance from the vertical axis, but high up?",
    choices: ["(9, 2)", "(2, 9)", "(9, 9)", "(2, 2)"], answer: "(2, 9)",
    visual: {
      kind: "graph",
      xRange: [0, 10], yRange: [0, 10], axisLabels: { x: "distance from the vertical axis", y: "distance from the horizontal axis" }, points: [{ at: [9, 2], label: "(9, 2)" }, { at: [2, 9], label: "(2, 9)", tone: "a" }, { at: [9, 9], label: "(9, 9)" }, { at: [2, 2], label: "(2, 2)" }],
      caption:
        "All four choices are marked with their pairs. \"Top-left area\" means a SMALL first number — near the vertical axis — with a LARGE second number — high up. Find the marked point that fits both halves of the description.",
    },
    hints: [
      "\"Short distance from the vertical axis\" means a small FIRST number; \"high up\" means a large SECOND number.",
      "Check each pair: A is far right and low; C is far right and high; D is near the origin.",
      "(2, 9) - small first number, large second number.",
    ],
    wrongFeedback:
      "\"Top-left\" needs a SMALL first number (near the vertical axis, on the left) and a LARGE second number (high up). Only (2, 9) has both.",
  },
  {
    n: 4, type: "short",
    question: "Two points are plotted: (4, 6) and (4, 1). What is the same about their positions?",
    answer: "Both are 4 units from the vertical axis, so they line up vertically", accept: ["Both are the same distance from the vertical axis - 4 units to the right - so they line up vertically (their heights differ: 6 up and 1 up).", "Same distance from the vertical axis; a vertical line"],
    visual: {
      kind: "graph",
      xRange: [0, 10], yRange: [0, 10], axisLabels: { x: "distance from the vertical axis", y: "distance from the horizontal axis" }, points: [{ at: [4, 6], label: "(4, 6)", tone: "a" }, { at: [4, 1], label: "(4, 1)", tone: "a" }],
      caption:
        "Two points are marked, one above the other in the same column; their rows are different. Compare their pairs number by number — what is the same about their positions?",
    },
    hints: [
      "Compare the pairs number by number: which number matches?",
      "The first numbers match (4 and 4) - the across move is identical.",
      "Same first number = same distance from the vertical axis = a vertical line of points.",
    ],
    wrongFeedback:
      "Compare the pairs number by number. The first numbers match (4 and 4): both points are the same distance from the vertical axis, so they line up vertically. Their heights (6 and 1) are what differ.",
  },
  {
    n: 5, type: "short",
    question: "Plot (0, 5) and (5, 0) in your mind. Say exactly where each point lands.",
    answer: "(0, 5) lands on the vertical axis, 5 units up from the origin; (5, 0) lands on the horizontal axis, 5 units to the right of the origin", accept: ["(0, 5) on the vertical axis 5 up; (5, 0) on the horizontal axis 5 right", "(0, 5) on the y-axis; (5, 0) on the x-axis"],
    visual: {
      kind: "graph",
      xRange: [0, 10], yRange: [0, 10], axisLabels: { x: "distance from the vertical axis", y: "distance from the horizontal axis" }, points: [{ at: [0, 5], label: "(0, 5)", tone: "a" }, { at: [5, 0], label: "(5, 0)", tone: "b" }],
      caption:
        "Each marked point has one zero in its pair, so each point never leaves one of the axes: one stands on the vertical axis, the other lies on the horizontal axis. Say exactly where each one lands.",
    },
    hints: [
      "In each pair, which number is 0 - and what does a 0 distance mean?",
      "(0, 5): across move 0 - you never leave the vertical axis; climb 5. (5, 0): slide 5 right; up move 0 - you stay on the horizontal axis.",
      "One point on each axis, each 5 units from the origin along its axis.",
    ],
    wrongFeedback:
      "A 0 in a pair means zero distance from that axis - the point sits ON the axis. (0, 5) never leaves the vertical axis; (5, 0) never leaves the horizontal axis.",
  },
  {
    n: 6, type: "short",
    question: "On a treasure map grid, the palm tree stands at (2, 2). The treasure is buried at the point that is 6 units from the vertical axis and 8 units from the horizontal axis. Write the treasure's ordered pair.",
    answer: "(6, 8)", accept: ["(6,8)", "6, 8"],
    visual: {
      kind: "graph",
      xRange: [0, 10], yRange: [0, 10], axisLabels: { x: "distance from the vertical axis", y: "distance from the horizontal axis" }, points: [{ at: [2, 2], label: "Palm tree (2, 2)", tone: "b" }, { at: [6, 8], label: "?", tone: "attention", ring: true }],
      caption:
        "The palm tree is marked at (2, 2). The ringed ? is the treasure: its column is the given distance from the vertical axis, its row is the given distance from the horizontal axis. Write its pair in the fixed order.",
    },
    hints: [
      "An ordered pair lists the two distances in a fixed order - which axis comes first?",
      "Distance from the vertical axis (6) first, distance from the horizontal axis (8) second.",
      "(6, 8).",
    ],
    wrongFeedback:
      "Write the distances in the fixed order: from the vertical axis first (6), then from the horizontal axis (8). (8, 6) is a different point.",
  },
  {
    n: 7, type: "short",
    question: "The points (7, 3), (7, 5) and (7, 9) are plotted. Describe the pattern in their positions.",
    answer: "They line up in a vertical line, 7 units from the vertical axis; only their heights differ", accept: ["All three are the same distance from the vertical axis (7 units right), so they line up in a vertical line; only their heights differ (3, 5 and 9 units up).", "A vertical line at 7 right; heights 3, 5, 9"],
    visual: {
      kind: "graph",
      xRange: [0, 10], yRange: [0, 10], axisLabels: { x: "distance from the vertical axis", y: "distance from the horizontal axis" }, points: [{ at: [7, 3], label: "(7, 3)", tone: "a" }, { at: [7, 5], label: "(7, 5)", tone: "a" }, { at: [7, 9], label: "(7, 9)", tone: "a" }],
      caption:
        "Three points are marked, all in one column, at three different rows. Describe the pattern in their positions — which number of their pairs never changes?",
    },
    hints: [
      "Which number is the same in all three pairs?",
      "The first number, 7 - so the across move never changes while the climb does.",
      "Same across-distance, different heights: a vertical line of points, 7 right of the vertical axis.",
    ],
    wrongFeedback:
      "The first number never changes (7, 7, 7), so every point is the same distance from the vertical axis - they stack in a vertical line. Only the heights (second numbers) differ.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Marco plots the point (3, 7) by moving 3 units UP first and then 7 units RIGHT, and marks a point that is 7 units from the vertical axis and 3 units from the horizontal axis. Find Marco's mistake and describe the correct position of (3, 7).",
    answer: "Marco swapped the moves; (3, 7) is 3 units from the vertical axis and 7 units from the horizontal axis", accept: ["Marco's mistake: he swapped the moves - he used the first number as the climb and the second number as the slide. The first number is always the across move (distance from the vertical axis). Correctly plotted, (3, 7) is 3 units from the vertical axis and 7 units from the horizontal axis - near the left side of the grid and high up.", "(3, 7): 3 right, 7 up - left side, high up"],
    visual: {
      kind: "graph",
      xRange: [0, 10], yRange: [0, 10], axisLabels: { x: "distance from the vertical axis", y: "distance from the horizontal axis" }, points: [{ at: [7, 3], label: "Marco's mark", tone: "b" }, { at: [3, 7], label: "(3, 7)", tone: "a" }],
      caption:
        "Two marks: Marco's sits far across and low — he walked the pair backwards, up first. The point (3, 7) sits near the left and high up. The walk copies the pair in order: across — the first number — then up.",
    },
    hints: [
      "In (3, 7), which number measures the distance from the vertical axis?",
      "The FIRST number, 3 - so the slide right is the short move, and the climb of 7 is the long one. Marco did the opposite.",
      "(3, 7): 3 right, 7 up - left side, high up.",
    ],
    wrongFeedback:
      "The walk copies the pair in order: ACROSS first - the first number, the distance from the vertical axis - then UP. Walking up first lands you on the mirror-wrong point.",
  },
  {
    n: 9, type: "short",
    question: "In a grid game, a ship covers the three points (4, 4), (5, 4) and (6, 4). A guess of (5, 4) hits the ship. Which two points of the ship have NOT been hit yet?",
    answer: "(4, 4) and (6, 4)", accept: ["(4,4) and (6,4)"],
    visual: {
      kind: "graph",
      xRange: [0, 10], yRange: [0, 10], axisLabels: { x: "distance from the vertical axis", y: "distance from the horizontal axis" }, points: [{ at: [4, 4], label: "(4, 4)", tone: "a" }, { at: [5, 4], label: "(5, 4) — hit", ring: true }, { at: [6, 4], label: "(6, 4)", tone: "a" }],
      caption:
        "The ship's three points are marked in one row; the ringed point is the hit. Name the ship's two points that have not been hit yet.",
    },
    hints: [
      "The ship has three points; one is named as hit. Which one?",
      "Remove (5, 4) from the list {(4, 4), (5, 4), (6, 4)}.",
      "The points left are (4, 4) and (6, 4).",
    ],
    wrongFeedback:
      "Cross off the hit point and read what remains: the ship's points are (4, 4), (5, 4) and (6, 4); (5, 4) is hit, leaving (4, 4) and (6, 4).",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Plot these four points in your mind and join them in order: A (1, 1), B (6, 1), C (6, 5), D (1, 5), then back to A. (a) What shape do they form? (b) How long are its horizontal sides, in grid units?",
    answer: "(a) A rectangle. (b) 5 grid units", accept: ["(a) A rectangle. (b) 5 grid units (from x-distance 1 to x-distance 6: 6 - 1 = 5)", "Rectangle; 5 units"],
    visual: {
      kind: "graph",
      xRange: [0, 10], yRange: [0, 10], axisLabels: { x: "distance from the vertical axis", y: "distance from the horizontal axis" }, points: [{ at: [1, 1], label: "A (1, 1)" }, { at: [6, 1], label: "B (6, 1)" }, { at: [6, 5], label: "C (6, 5)" }, { at: [1, 5], label: "D (1, 5)" }],
      caption:
        "The four points A, B, C and D are marked, NOT joined — joining them in order is your work. A and B share a row, C and D share a row, A and D share a column, B and C share a column. Name the shape the joins make, and measure a horizontal side from the first numbers.",
    },
    hints: [
      "Check the heights: A and B share second number 1; C and D share second number 5 - two horizontal sides. Check the sides: A and D share first number 1; B and C share first number 6 - two vertical sides.",
      "Two horizontal sides and two vertical sides meeting at right angles make a rectangle. A horizontal side runs from first number 1 to first number 6.",
      "Rectangle; horizontal side length 6 - 1 = 5 units. (The vertical sides are 5 - 1 = 4 units.)",
    ],
    wrongFeedback:
      "Match the shared numbers: A and B share height 1, C and D share height 5, A and D share across 1, B and C share across 6 - two horizontal and two vertical sides make a rectangle. A horizontal side runs from across 1 to across 6: 6 - 1 = 5 units.",
  },
];
