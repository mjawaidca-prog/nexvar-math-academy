// Lesson USG3U03 L1 - US G3 rectilinear area by splitting (CCSS 3.MD.C.7d)
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import type { USG3U03LessonData } from "./index";

export const USG3U03L1_GOAL =
  "I can find the area of an L-shaped (rectilinear) figure by splitting it into non-overlapping rectangles and adding their areas.";

export const USG3U03L1_VOCAB = [
  { term: "Rectilinear figure", def: "a shape whose sides all meet at right angles, like an L shape." },
  { term: "Split", def: "to cut a figure into smaller rectangles that do not overlap and leave no gaps." },
  { term: "Area", def: "the number of square units that cover a figure, with no gaps or overlaps." },
  { term: "Square unit", def: "one square, 1 unit by 1 unit. Areas are counted in square units, like square feet." },
];

// L shape: top bar 3 wide x 2 tall on a full base 6 wide x 3 tall (total height 5).
const L_WORKED: VisualSpec = {
  kind: "polygons",
  shapes: [
    {
      preset: "rectangle",
      points: [[0, 0], [3, 0], [3, 2], [6, 2], [6, 5], [0, 5]],
      sideLabels: ["3 ft", "2 ft", "3 ft", "3 ft", "6 ft", "5 ft"],
      label: "L-shaped garden",
    },
  ],
  caption: "The L-shaped garden: top part 3 ft wide and 2 ft tall; the full bottom is 6 ft wide; the whole figure is 5 ft tall.",
};

// L shape: top bar 4 wide x 2 tall on a full base 6 wide x 2 tall (total height 4).
const L_PAIRED: VisualSpec = {
  kind: "polygons",
  shapes: [
    {
      preset: "rectangle",
      points: [[0, 0], [4, 0], [4, 2], [6, 2], [6, 4], [0, 4]],
      sideLabels: ["4 units", "2 units", "2 units", "2 units", "6 units", "4 units"],
      label: "L-shaped tile pattern",
    },
  ],
  caption: "The L-shaped tile pattern: top part 4 units wide and 2 units tall; full bottom 6 units wide; whole figure 4 units tall.",
};

const L_Q1: VisualSpec = {
  kind: "polygons",
  shapes: [
    {
      preset: "rectangle",
      points: [[0, 0], [4, 0], [4, 2], [7, 2], [7, 5], [0, 5]],
      sideLabels: ["4 ft", "2 ft", "3 ft", "3 ft", "7 ft", "5 ft"],
      label: "L-shaped patio",
    },
  ],
  caption: "The L-shaped patio: top part 4 ft wide and 2 ft tall; full bottom 7 ft wide; whole figure 5 ft tall.",
};

const L_Q2: VisualSpec = {
  kind: "polygons",
  shapes: [
    {
      preset: "rectangle",
      points: [[0, 0], [5, 0], [5, 3], [8, 3], [8, 6], [0, 6]],
      sideLabels: ["5 units", "3 units", "3 units", "3 units", "8 units", "6 units"],
      label: "L-shaped rug",
    },
  ],
  caption: "The L-shaped rug: top part 5 units wide and 3 units tall; full bottom 8 units wide; whole figure 6 units tall.",
};

const L_Q6: VisualSpec = {
  kind: "polygons",
  shapes: [
    {
      preset: "rectangle",
      points: [[0, 0], [6, 0], [6, 2], [9, 2], [9, 4], [0, 4]],
      sideLabels: ["6 in", "2 in", "3 in", "2 in", "9 in", "4 in"],
      label: "L-shaped sticker",
    },
  ],
  caption: "The L-shaped sticker: top part 6 inches wide and 2 inches tall; full bottom 9 inches wide; whole figure 4 inches tall.",
};

const L_Q7: VisualSpec = {
  kind: "polygons",
  shapes: [
    {
      preset: "rectangle",
      points: [[0, 0], [3, 0], [3, 3], [6, 3], [6, 6], [0, 6]],
      sideLabels: ["3 ft", "3 ft", "3 ft", "3 ft", "6 ft", "6 ft"],
      label: "L-shaped flower bed",
    },
  ],
  caption: "The L-shaped flower bed: top part 3 ft wide and 3 ft tall; full bottom 6 ft wide; whole figure 6 ft tall.",
};

const L_Q8: VisualSpec = {
  kind: "polygons",
  shapes: [
    {
      preset: "rectangle",
      points: [[0, 0], [4, 0], [4, 3], [7, 3], [7, 6], [0, 6]],
      sideLabels: ["4 units", "3 units", "3 units", "3 units", "7 units", "6 units"],
      label: "L-shaped sign",
    },
  ],
  caption: "The L-shaped sign: top part 4 units wide and 3 units tall; full bottom 7 units wide; whole figure 6 units tall.",
};

const L_Q10: VisualSpec = {
  kind: "polygons",
  shapes: [
    {
      preset: "rectangle",
      points: [[0, 0], [5, 0], [5, 2], [8, 2], [8, 5], [0, 5]],
      sideLabels: ["5 ft", "2 ft", "3 ft", "3 ft", "8 ft", "5 ft"],
      label: "L-shaped deck",
    },
  ],
  caption: "The L-shaped deck: top part 5 ft wide and 2 ft tall; full bottom 8 ft wide; whole figure 5 ft tall.",
};

export const USG3U03L1_TEACHING: USG3U03LessonData["teaching"] = {
  workedExample:
    "Find the area of the L-shaped garden (top part 3 ft wide and 2 ft tall; full bottom 6 ft wide; whole figure 5 ft tall). You cannot multiply the whole shape at once, so SPLIT it. Way 1 (split across): the top rectangle is 3 ft by 2 ft, area 6 square feet. The bottom rectangle is 6 ft wide and 5 - 2 = 3 ft tall, area 18 square feet. Add: 6 + 18 = 24 square feet. Way 2 (split down): the left rectangle is 3 ft wide and 5 ft tall, area 15 square feet. The right-bottom rectangle is 3 ft wide (6 - 3) and 3 ft tall, area 9 square feet. Add: 15 + 9 = 24 square feet. Both splits agree - the rectangles never overlap and leave no gaps, so the area is 24 square feet.",
  selfExplanation: {
    prompt: "Why must the two rectangles in a split not overlap?",
    choices: [
      "Overlapping parts would be counted twice",
      "Rectangles are not allowed to touch each other at all in any area problem in this unit",
      "Overlaps make the drawing look messy",
    ],
    answer: "Overlapping parts would be counted twice",
  },
  paired:
    "Find the area of the L-shaped tile pattern (top part 4 units wide and 2 units tall; full bottom 6 units wide; whole figure 4 units tall). Split across: top 4 x 2 = 8, bottom 6 x 2 = 12. -> 8 + 12 = 20 square units",
  faded:
    "\"An L shape splits into a 4 by 2 rectangle and a 6 by 3 rectangle. Area = ___ + ___ = ___ square units.\" -> 8; 18; 26",
  visuals: {
    workedExample: L_WORKED,
    paired: L_PAIRED,
  },
};

export const USG3U03L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find the area of the L-shaped patio (top part 4 ft wide and 2 ft tall; full bottom 7 ft wide; whole figure 5 ft tall). Write the number of square feet.",
    answer: "29", accept: ["29 square feet", "29 sq ft"],
    hints: [
      "Split across: the top rectangle is 4 by 2. The bottom is 7 wide and 5 - 2 tall.",
      "Top: 4 x 2 = 8. Bottom: 7 x 3 = 21.",
      "Add the two rectangle areas.",
    ],
    wrongFeedback:
      "Split across: top 4 x 2 = 8 square feet; bottom 7 x 3 = 21 square feet (the bottom height is 5 - 2 = 3). Total 8 + 21 = 29 square feet. Check by splitting down: left 4 x 5 = 20, right-bottom 3 x 3 = 9, and 20 + 9 = 29.",
    visual: L_Q1,
  },
  {
    n: 2, type: "short",
    question: "Find the area of the L-shaped rug (top part 5 units wide and 3 units tall; full bottom 8 units wide; whole figure 6 units tall). Write the number of square units.",
    answer: "39", accept: ["39 square units"],
    hints: [
      "Split across: top is 5 by 3. The bottom is 8 wide and 6 - 3 tall.",
      "Top: 5 x 3 = 15. Bottom: 8 x 3 = 24.",
      "Add the two areas.",
    ],
    wrongFeedback:
      "Top 5 x 3 = 15; bottom 8 x 3 = 24; total 15 + 24 = 39 square units. Check by splitting down: left 5 x 6 = 30, right-bottom 3 x 3 = 9, and 30 + 9 = 39.",
    visual: L_Q2,
  },
  {
    n: 3, type: "short",
    question: "An L-shaped garden bed splits into a top rectangle 2 ft by 3 ft and a bottom rectangle 5 ft by 3 ft. What is the total area? Write the number of square feet.",
    answer: "21", accept: ["21 square feet", "21 sq ft"],
    hints: [
      "Find each rectangle's area first, then add.",
      "Top: 2 x 3 = 6. Bottom: 5 x 3 = 15.",
      "Add 6 and 15.",
    ],
    wrongFeedback:
      "Top area 2 x 3 = 6 square feet; bottom area 5 x 3 = 15 square feet; total 6 + 15 = 21 square feet.",
  },
  {
    n: 4, type: "mc",
    question: "Which split correctly breaks an L-shaped figure into rectangles for area?",
    choices: [
      "Two rectangles that do not overlap and leave no gaps",
      "Two rectangles that overlap in the corner",
      "One rectangle plus the whole bounding box",
      "Three squares of any sizes placed anywhere",
    ],
    answer: "Two rectangles that do not overlap and leave no gaps",
    hints: [
      "Area counts every square unit exactly once.",
      "Overlaps count some squares twice; gaps leave some squares uncounted.",
      "Pick the split that covers the figure exactly once.",
    ],
    wrongFeedback:
      "A correct split covers the whole figure exactly once: no overlaps (which double-count) and no gaps (which miss area).",
  },
  {
    n: 5, type: "short",
    question: "An L shape is split into Rectangle A, 4 units by 3 units, and Rectangle B, 5 units by 2 units. What is the total area? Write the number of square units.",
    answer: "22", accept: ["22 square units"],
    hints: ["Area of A: 4 x 3. Area of B: 5 x 2.", "A is 12 and B is 10.", "Add the two areas."],
    wrongFeedback: "A: 4 x 3 = 12. B: 5 x 2 = 10. Total 12 + 10 = 22 square units.",
  },
  {
    n: 6, type: "short",
    question: "Find the area of the L-shaped sticker (top part 6 inches wide and 2 inches tall; full bottom 9 inches wide; whole figure 4 inches tall). Write the number of square inches.",
    answer: "30", accept: ["30 square inches", "30 sq in"],
    hints: [
      "Split across: top is 6 by 2. The bottom is 9 wide and 4 - 2 tall.",
      "Top: 6 x 2 = 12. Bottom: 9 x 2 = 18.",
      "Add the two areas.",
    ],
    wrongFeedback:
      "Top 6 x 2 = 12; bottom 9 x 2 = 18; total 12 + 18 = 30 square inches. Check by splitting down: left 6 x 4 = 24, right-bottom 3 x 2 = 6, and 24 + 6 = 30.",
    visual: L_Q6,
  },
  {
    n: 7, type: "short",
    question: "Find the area of the L-shaped flower bed (top part 3 ft wide and 3 ft tall; full bottom 6 ft wide; whole figure 6 ft tall). Write the number of square feet.",
    answer: "27", accept: ["27 square feet", "27 sq ft"],
    hints: [
      "Split across: top is 3 by 3. The bottom is 6 wide and 6 - 3 tall.",
      "Top: 3 x 3 = 9. Bottom: 6 x 3 = 18.",
      "Add the two areas.",
    ],
    wrongFeedback:
      "Top 3 x 3 = 9; bottom 6 x 3 = 18; total 9 + 18 = 27 square feet. Check by splitting down: left 3 x 6 = 18, right-bottom 3 x 3 = 9, and 18 + 9 = 27.",
    visual: L_Q7,
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Nia finds the area of the L-shaped sign (top part 4 units wide and 3 units tall; full bottom 7 units wide; whole figure 6 units tall) by multiplying the whole bounding box: 7 x 6 = 42. Find Nia's mistake: what is the correct area? Write the number of square units.",
    answer: "33", accept: ["33 square units"],
    hints: [
      "The bounding box includes the empty notch that is not part of the sign.",
      "Split across instead: top 4 x 3, bottom 7 x 3.",
      "Top is 12 and bottom is 21 - add them.",
    ],
    wrongFeedback:
      "The 7 by 6 bounding box counts the missing notch as if it were part of the sign. Split the L itself: top 4 x 3 = 12, bottom 7 x 3 = 21, total 33 square units. Check by splitting down: left 4 x 6 = 24, right-bottom 3 x 3 = 9, and 24 + 9 = 33.",
    visual: L_Q8,
  },
  {
    n: 9, type: "short",
    question: "An L shape splits into a 3 by 4 rectangle and a 6 by 2 rectangle. What is its area? Write the number of square units.",
    answer: "24", accept: ["24 square units"],
    hints: ["First rectangle: 3 x 4. Second: 6 x 2.", "The areas are 12 and 12.", "Add them."],
    wrongFeedback: "3 x 4 = 12 and 6 x 2 = 12, so the total area is 12 + 12 = 24 square units.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Find the area of the L-shaped deck (top part 5 ft wide and 2 ft tall; full bottom 8 ft wide; whole figure 5 ft tall). Write the number of square feet.",
    answer: "34", accept: ["34 square feet", "34 sq ft"],
    hints: [
      "Split across: top is 5 by 2. The bottom is 8 wide and 5 - 2 tall.",
      "Top: 5 x 2 = 10. Bottom: 8 x 3 = 24.",
      "Add the two areas.",
    ],
    wrongFeedback:
      "Top 5 x 2 = 10; bottom 8 x 3 = 24; total 10 + 24 = 34 square feet. Check by splitting down: left 5 x 5 = 25, right-bottom 3 x 3 = 9, and 25 + 9 = 34.",
    visual: L_Q10,
  },
];
