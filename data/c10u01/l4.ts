// Lesson C10U01 L4 - transcribed from curriculum/content/C10U01-measurement-systems.md
import type { PracticeItem } from "../u04";
import type { C10U01LessonData } from "./index";

export const C10U01L4_GOAL =
  "I can find the perimeter of rectangles, squares, triangles, and regular polygons in SI or imperial units, work backwards from a perimeter to a missing side, and handle problems where the sides are given in mixed units by converting first.";

export const C10U01L4_VOCAB = [
  { term: "Perimeter", def: "the distance around a 2-D shape: the sum of all its side lengths, measured in a length unit (never a squared unit)." },
  { term: "Regular polygon", def: "all sides equal, all angles equal; perimeter = (number of sides) x (side length)." },
  { term: "Composite perimeter problem", def: "a real task (fencing, framing, edging) whose answer is a perimeter with an adjustment, e.g., leaving a gap for a gate." },
];

export const C10U01L4_TEACHING: C10U01LessonData["teaching"] = {
  workedExample:
    "Perimeter of a rectangle 12 cm by 7 cm. Add all four sides, or double the two different sides: P = 2(12 + 7) = 2 x 19 = 38 cm. Backwards version: a rectangle has perimeter 40 cm and length 13 cm. The two lengths use 26 cm, leaving 40 - 26 = 14 cm for the two widths, so the width is 14 / 2 = 7 cm. Say it plainly: backwards perimeter problems are just the forwards addition with one piece unknown - undo it step by step.",
  selfExplanation: {
    prompt: "In the backwards problem, why do we divide by 2 at the end?",
    choices: [
      "Because the leftover 14 cm is shared equally by the two equal widths",
      "Because rectangles have 2 sides",
      "Because the two widths are the only sides that count twice",
    ],
    answer: "Because the leftover 14 cm is shared equally by the two equal widths",
  },
  paired: "Perimeter of a square with side 9.5 m -> 38 m (4 x 9.5)",
  faded:
    "\"Triangle sides 5 in, 7 in, 9 in: P = 5 + 7 + 9 = ___ in\" -> 21 in",
  visuals: {
    workedExample: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 12, h: 7, sideLabels: ["12 cm", "7 cm", "12 cm", "7 cm"] },
      ],
      caption:
        "The rectangle, 12 cm by 7 cm. Perimeter adds the whole boundary: 12 + 7 + 12 + 7 = 38 cm — or double the two different sides, 2 × (12 + 7) = 38 cm.",
    },
    paired: {
      kind: "polygons",
      shapes: [
        { preset: "square", sideLabels: ["9.5 m", "9.5 m", "9.5 m", "9.5 m"] },
      ],
      caption:
        "The square with side 9.5 m: four equal sides, so P = 4 × 9.5 = 38 m.",
    },
  },
};

export const C10U01L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find the perimeter of a rectangle 15 cm long and 6 cm wide.",
    answer: "42 cm",
    hints: [
      "Perimeter = distance around: which sides exist, and how many of each?",
      "P = 2(15 + 6).",
      "42 cm.",
    ],
    wrongFeedback:
      "Perimeter adds the boundary: P = 2(15 + 6) = 42 cm. Multiplying 15 x 6 = 90 is the area procedure - a different question, with square units.",
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 15, h: 6, sideLabels: ["15 cm", "6 cm", "15 cm", "6 cm"] },
      ],
      caption:
        "The rectangle, 15 cm long and 6 cm wide. Add all four sides of the boundary — the perimeter is ?.",
    },
  },
  {
    n: 2, type: "short",
    question: "Find the perimeter of a square with side length 7.5 m.",
    answer: "30 m",
    hints: [
      "A square's four sides are equal - one multiplication.",
      "4 x 7.5.",
      "30 m.",
    ],
    wrongFeedback:
      "All four sides are equal: 4 x 7.5 = 30 m. Counting only two sides gives 15 m - a square has four sides to walk.",
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "square", sideLabels: ["7.5 m", "7.5 m", "7.5 m", "7.5 m"] },
      ],
      caption:
        "A square with side 7.5 m. All four sides are equal — the perimeter is ?.",
    },
  },
  {
    n: 3, type: "mc",
    question: "A triangle has sides 6 in, 9 in, and 11 in. Its perimeter is:",
    choices: ["54 in", "26 in", "20 in", "594 in"], answer: "26 in",
    hints: [
      "Perimeter adds sides - it never multiplies them together.",
      "6 + 9 + 11.",
      "26 in. (54 in is 6 x 9; 594 in multiplied all three.)",
    ],
    wrongFeedback:
      "Add, do not multiply: 6 + 9 + 11 = 26 in. 54 in is 6 x 9 and 594 in multiplies all three sides - neither is a perimeter.",
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "scaleneTriangle", sideLabels: ["6 in", "9 in", "11 in"] },
      ],
      caption:
        "The triangle's three sides: 6 in, 9 in and 11 in. Perimeter is the sum of the three — read it off the choices.",
    },
  },
  {
    n: 4, type: "short",
    question: "A rectangular garden is 8 m long and 5 m wide. Fencing is installed all the way around except for a 1 m gate opening. How many metres of fencing are needed?",
    answer: "25 m",
    hints: [
      "Full perimeter first, then adjust for the gate.",
      "2(8 + 5) = 26 m; the gate is NOT fenced.",
      "26 - 1 = 25 m.",
    ],
    wrongFeedback:
      "Full perimeter first: 2(8 + 5) = 26 m, then take out the 1 m gate opening: 25 m. The gate is not fenced.",
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 8, h: 5, sideLabels: ["8 m", "5 m", "8 m", "5 m"] },
      ],
      caption:
        "The garden, 8 m by 5 m. The fence follows the whole boundary EXCEPT a 1 m gate opening: find the full perimeter from the sides, then take the gate's metre away.",
    },
  },
  {
    n: 5, type: "short",
    question: "A rectangle has perimeter 46 cm and length 14 cm. Find its width.",
    answer: "9 cm",
    hints: [
      "The two lengths take 2 x 14 = 28 cm of the perimeter - what's left for the widths?",
      "46 - 28 = 18 cm for two widths.",
      "18 / 2 = 9 cm.",
    ],
    wrongFeedback:
      "The two lengths use 2 x 14 = 28 cm, leaving 46 - 28 = 18 cm for both widths. Halve it: 9 cm. 18 cm is the pair of widths, not one width.",
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 14, h: 9, sideLabels: ["14 cm", "?", "14 cm", "?"] },
      ],
      caption:
        "The rectangle with perimeter 46 cm. The two lengths are labelled 14 cm; the two widths are the ?. The lengths use 28 cm of the 46 — what is left is split between the two widths.",
    },
  },
  {
    n: 6, type: "short",
    question: "How much picture-frame molding is needed for a frame 18 in wide and 24 in long? Give the answer in inches, then in feet.",
    answer: "84 in = 7 ft", accept: ["84 in, which is 7 ft", "84 in = 7 ft (2(18 + 24) = 84 in; 84 / 12 = 7 ft)"],
    hints: [
      "Perimeter first, in the unit given.",
      "2 x 42 = 84 in.",
      "84 / 12 = 7 ft.",
    ],
    wrongFeedback:
      "Perimeter first: 2(18 + 24) = 84 in. Then convert: 84 / 12 = 7 ft. Reporting 84 as feet would inflate the frame twelvefold.",
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 24, h: 18, sideLabels: ["24 in", "18 in", "24 in", "18 in"] },
      ],
      caption:
        "The picture frame, 24 in by 18 in. Molding follows the whole boundary: the perimeter in inches is the first answer; then convert it to feet for the second.",
    },
  },
  {
    n: 7, type: "short",
    question: "Find the perimeter of a regular hexagon with side length 6.5 cm.",
    answer: "39 cm",
    hints: [
      "Regular = all sides equal; a hexagon has 6 sides.",
      "6 x 6.5.",
      "39 cm.",
    ],
    wrongFeedback:
      "Regular means all six sides are 6.5 cm: 6 x 6.5 = 39 cm. A hexagon has six sides, not five or eight.",
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "regularHexagon", sideLabels: ["6.5 cm", "6.5 cm", "6.5 cm", "6.5 cm", "6.5 cm", "6.5 cm"] },
      ],
      caption:
        "A regular hexagon: all six sides are 6.5 cm. Regular means every side counts the same — the perimeter is six copies of one side.",
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ben finds \"the perimeter of a 6 m x 4 m rectangle\" and writes: P = 6 x 4 = 24 m^2. Identify BOTH of Ben's errors and give the correct perimeter.",
    answer: "20 m - Error 1: he multiplied the sides, which is the AREA procedure; perimeter adds: P = 2(6 + 4) = 20 m. Error 2: the unit - perimeter is a length, so the unit is m, not m^2", accept: ["Error 1: he multiplied the sides - that's the AREA procedure. Perimeter adds: P = 2(6 + 4) = 20 m. Error 2: the unit. Perimeter is a length, so the unit is m, not m^2 (square units belong to area)."],
    hints: [
      "Ask: is 24 the distance around, or the surface covered? His operation answers a different question.",
      "Distance around = add the sides, doubled.",
      "P = 20 m, in metres - not square metres.",
    ],
    wrongFeedback:
      "Multiplying length x width covers the surface - that's area, and it takes square units. Perimeter walks the boundary: add the sides, and the unit stays a length unit.",
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 6, h: 4, sideLabels: ["6 m", "4 m", "6 m", "4 m"] },
      ],
      caption:
        "The 6 m by 4 m rectangle. Ben multiplied the two sides and labelled the product m² — that is the AREA procedure, and area units. Perimeter is a LENGTH: add the boundary, and give the answer in metres. The perimeter is ?.",
    },
  },
  {
    n: 9, type: "short",
    question: "A rectangular sign is 120 cm long and 0.8 m wide. Find its perimeter, in metres.",
    answer: "4.0 m", accept: ["4 m", "4.0 m (120 cm = 1.2 m; 2(1.2 + 0.8) = 4.0 m)"],
    hints: [
      "Two units are present - convert before combining.",
      "120 cm = 1.2 m; P = 2(1.2 + 0.8).",
      "4.0 m.",
    ],
    wrongFeedback:
      "Use one unit first: 120 cm = 1.2 m. Then P = 2(1.2 + 0.8) = 4.0 m. Adding 120 and 0.8 as if they shared a unit is the trap in this item.",
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 12, h: 8, sideLabels: ["120 cm", "0.8 m", "120 cm", "0.8 m"] },
      ],
      caption:
        "The sign with its sides labelled exactly as the problem gives them — 120 cm and 0.8 m, in MIXED units. Convert to one unit first (the answer is asked in metres), then add the boundary.",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A farmer builds a rectangular pen 15 yd long and 10 yd wide and runs three complete strands of wire around it. How many feet of wire are needed?",
    answer: "450 ft", accept: ["450 ft (P = 2(15 + 10) = 50 yd per strand; 3 strands: 150 yd; 150 x 3 = 450 ft)"],
    hints: [
      "One trip around the pen is a perimeter - find it in yards first.",
      "50 yd x 3 strands = 150 yd of wire.",
      "Convert at the end: 150 x 3 = 450 ft.",
    ],
    wrongFeedback:
      "One strand is the perimeter: 2(15 + 10) = 50 yd. Three strands: 150 yd. Yards to feet is x3, so 150 x 3 = 450 ft of wire.",
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 15, h: 10, sideLabels: ["15 yd", "10 yd", "15 yd", "10 yd"] },
      ],
      caption:
        "The pen, 15 yd by 10 yd. One strand of wire follows this whole boundary; the farmer runs THREE strands, and the answer is asked in feet — so: perimeter in yards, times three, then convert yards to feet.",
    },
  },
];
