// Lesson G5U10 L2 - transcribed from curriculum/content/G5U10-coordinate-geometry.md
import type { PracticeItem } from "../u04";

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
    ],
    answer: "3 units right (across)",
  },
  paired: "Describe the moves that plot (5, 5). -> Start at the origin, move 5 right, then 5 up.",
  faded:
    "\"To plot (1, 8): start at the origin, move ___ right, then ___ up.\" -> 1; 8",
};

export const G5U10L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Describe the moves that plot the point (5, 3), starting from the origin.",
    answer: "Move 5 units right (across), then 3 units up", accept: ["5 right, then 3 up", "5 units right, then 3 units up"],
    hints: [
      "Which number is the across move, and which is the up move?",
      "First number 5 = distance from the vertical axis = the slide right. Second number 3 = the climb.",
      "5 right, then 3 up.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Describe the moves that plot the point (1, 8), starting from the origin.",
    answer: "Move 1 unit right, then 8 units up", accept: ["1 right, then 8 up", "1 unit right, then 8 units up"],
    hints: [
      "Read the pair in order: across first.",
      "Across = 1 (a short slide right); up = 8 (a long climb).",
      "1 right, then 8 up.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "Which point sits in the top-left area of the grid - a short distance from the vertical axis, but high up?",
    choices: ["(9, 2)", "(2, 9)", "(9, 9)", "(2, 2)"], answer: "(2, 9)",
    hints: [
      "\"Short distance from the vertical axis\" means a small FIRST number; \"high up\" means a large SECOND number.",
      "Check each pair: A is far right and low; C is far right and high; D is near the origin.",
      "(2, 9) - small first number, large second number.",
    ],
  },
  {
    n: 4, type: "short",
    question: "Two points are plotted: (4, 6) and (4, 1). What is the same about their positions?",
    answer: "Both are 4 units from the vertical axis, so they line up vertically", accept: ["Both are the same distance from the vertical axis - 4 units to the right - so they line up vertically (their heights differ: 6 up and 1 up).", "Same distance from the vertical axis; a vertical line"],
    hints: [
      "Compare the pairs number by number: which number matches?",
      "The first numbers match (4 and 4) - the across move is identical.",
      "Same first number = same distance from the vertical axis = a vertical line of points.",
    ],
  },
  {
    n: 5, type: "short",
    question: "Plot (0, 5) and (5, 0) in your mind. Say exactly where each point lands.",
    answer: "(0, 5) lands on the vertical axis, 5 units up from the origin; (5, 0) lands on the horizontal axis, 5 units to the right of the origin", accept: ["(0, 5) on the vertical axis 5 up; (5, 0) on the horizontal axis 5 right"],
    hints: [
      "In each pair, which number is 0 - and what does a 0 distance mean?",
      "(0, 5): across move 0 - you never leave the vertical axis; climb 5. (5, 0): slide 5 right; up move 0 - you stay on the horizontal axis.",
      "One point on each axis, each 5 units from the origin along its axis.",
    ],
  },
  {
    n: 6, type: "short",
    question: "On a treasure map grid, the palm tree stands at (2, 2). The treasure is buried at the point that is 6 units from the vertical axis and 8 units from the horizontal axis. Write the treasure's ordered pair.",
    answer: "(6, 8)", accept: ["(6,8)", "6, 8"],
    hints: [
      "An ordered pair lists the two distances in a fixed order - which axis comes first?",
      "Distance from the vertical axis (6) first, distance from the horizontal axis (8) second.",
      "(6, 8).",
    ],
  },
  {
    n: 7, type: "short",
    question: "The points (7, 3), (7, 5) and (7, 9) are plotted. Describe the pattern in their positions.",
    answer: "They line up in a vertical line, 7 units from the vertical axis; only their heights differ", accept: ["All three are the same distance from the vertical axis (7 units right), so they line up in a vertical line; only their heights differ (3, 5 and 9 units up).", "A vertical line at 7 right; heights 3, 5, 9"],
    hints: [
      "Which number is the same in all three pairs?",
      "The first number, 7 - so the across move never changes while the climb does.",
      "Same across-distance, different heights: a vertical line of points, 7 right of the vertical axis.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Marco plots the point (3, 7) by moving 3 units UP first and then 7 units RIGHT, and marks a point that is 7 units from the vertical axis and 3 units from the horizontal axis. Find Marco's mistake and describe the correct position of (3, 7).",
    answer: "Marco swapped the moves; (3, 7) is 3 units from the vertical axis and 7 units from the horizontal axis", accept: ["Marco's mistake: he swapped the moves - he used the first number as the climb and the second number as the slide. The first number is always the across move (distance from the vertical axis). Correctly plotted, (3, 7) is 3 units from the vertical axis and 7 units from the horizontal axis - near the left side of the grid and high up.", "(3, 7): 3 right, 7 up - left side, high up"],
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
    hints: [
      "The ship has three points; one is named as hit. Which one?",
      "Remove (5, 4) from the list {(4, 4), (5, 4), (6, 4)}.",
      "The points left are (4, 4) and (6, 4).",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Plot these four points in your mind and join them in order: A (1, 1), B (6, 1), C (6, 5), D (1, 5), then back to A. (a) What shape do they form? (b) How long are its horizontal sides, in grid units?",
    answer: "(a) A rectangle. (b) 5 grid units", accept: ["(a) A rectangle. (b) 5 grid units (from x-distance 1 to x-distance 6: 6 - 1 = 5)", "Rectangle; 5 units"],
    hints: [
      "Check the heights: A and B share second number 1; C and D share second number 5 - two horizontal sides. Check the sides: A and D share first number 1; B and C share first number 6 - two vertical sides.",
      "Two horizontal sides and two vertical sides meeting at right angles make a rectangle. A horizontal side runs from first number 1 to first number 6.",
      "Rectangle; horizontal side length 6 - 1 = 5 units. (The vertical sides are 5 - 1 = 4 units.)",
    ],
  },
];
