// Lesson C10U01 L4 - transcribed from curriculum/content/C10U01-measurement-systems.md
import type { PracticeItem } from "../u04";

export const C10U01L4_GOAL =
  "I can find the perimeter of rectangles, squares, triangles, and regular polygons in SI or imperial units, work backwards from a perimeter to a missing side, and handle problems where the sides are given in mixed units by converting first.";

export const C10U01L4_VOCAB = [
  { term: "Perimeter", def: "the distance around a 2-D shape: the sum of all its side lengths, measured in a length unit (never a squared unit)." },
  { term: "Regular polygon", def: "all sides equal, all angles equal; perimeter = (number of sides) x (side length)." },
  { term: "Composite perimeter problem", def: "a real task (fencing, framing, edging) whose answer is a perimeter with an adjustment, e.g., leaving a gap for a gate." },
];

export const C10U01L4_TEACHING = {
  workedExample:
    "Perimeter of a rectangle 12 cm by 7 cm. Add all four sides, or double the two different sides: P = 2(12 + 7) = 2 x 19 = 38 cm. Backwards version: a rectangle has perimeter 40 cm and length 13 cm. The two lengths use 26 cm, leaving 40 - 26 = 14 cm for the two widths, so the width is 14 / 2 = 7 cm. Say it plainly: backwards perimeter problems are just the forwards addition with one piece unknown - undo it step by step.",
  selfExplanation: {
    prompt: "In the backwards problem, why do we divide by 2 at the end?",
    choices: [
      "Because the leftover 14 cm is shared equally by the two equal widths",
      "Because rectangles have 2 sides",
    ],
    answer: "Because the leftover 14 cm is shared equally by the two equal widths",
  },
  paired: "Perimeter of a square with side 9.5 m -> 38 m (4 x 9.5)",
  faded:
    "\"Triangle sides 5 in, 7 in, 9 in: P = 5 + 7 + 9 = ___ in\" -> 21 in",
};

export const C10U01L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find the perimeter of a rectangle 12 cm long and 7 cm wide.",
    answer: "38 cm",
    hints: [
      "Perimeter = distance around: which sides exist, and how many of each?",
      "P = 2(12 + 7).",
      "38 cm.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Find the perimeter of a square with side length 9.5 m.",
    answer: "38 m",
    hints: [
      "A square's four sides are equal - one multiplication.",
      "4 x 9.5.",
      "38 m.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "A triangle has sides 5 in, 7 in, and 9 in. Its perimeter is:",
    choices: ["45 in", "21 in", "16 in", "315 in"], answer: "21 in",
    hints: [
      "Perimeter adds sides - it never multiplies them together.",
      "5 + 7 + 9.",
      "21 in. (45 in is 5 x 9; 315 in multiplied all three.)",
    ],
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
  },
  {
    n: 5, type: "short",
    question: "A rectangle has perimeter 40 cm and length 13 cm. Find its width.",
    answer: "7 cm",
    hints: [
      "The two lengths take 2 x 13 = 26 cm of the perimeter - what's left for the widths?",
      "40 - 26 = 14 cm for two widths.",
      "14 / 2 = 7 cm.",
    ],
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
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ben finds \"the perimeter of a 6 m x 4 m rectangle\" and writes: P = 6 x 4 = 24 m^2. Identify BOTH of Ben's errors and give the correct perimeter.",
    answer: "20 m - Error 1: he multiplied the sides, which is the AREA procedure; perimeter adds: P = 2(6 + 4) = 20 m. Error 2: the unit - perimeter is a length, so the unit is m, not m^2", accept: ["Error 1: he multiplied the sides - that's the AREA procedure. Perimeter adds: P = 2(6 + 4) = 20 m. Error 2: the unit. Perimeter is a length, so the unit is m, not m^2 (square units belong to area).", "20 m"],
    hints: [
      "Ask: is 24 the distance around, or the surface covered? His operation answers a different question.",
      "Distance around = add the sides, doubled.",
      "P = 20 m, in metres - not square metres.",
    ],
    wrongFeedback:
      "Multiplying length x width covers the surface - that's area, and it takes square units. Perimeter walks the boundary: add the sides, and the unit stays a length unit.",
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
  },
];
