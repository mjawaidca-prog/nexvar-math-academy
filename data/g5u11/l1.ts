// Lesson G5U11 L1 - transcribed from curriculum/content/G5U11-area-perimeter.md (Lesson L1)
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G5U11L1_GOAL =
  "I can find the perimeter of any rectangle - the distance all the way around it - by adding its four sides or by doubling the sum of its length and width, and I can find a missing side when I know the perimeter.";

export const G5U11L1_VOCAB = [
  { term: "Perimeter", def: "the distance around the outside of a shape, measured in length units (cm, m, km). It is a walk around the edge, not a covering." },
  { term: "Length and width", def: "the two different side lengths of a rectangle. Opposite sides of a rectangle are equal, so the four sides are length, width, length, width." },
  { term: "Side", def: "one straight edge of the rectangle. A rectangle has 4 sides." },
];

export const G5U11L1_TEACHING = {
  workedExample:
    "A rectangular garden is 8 m long and 5 m wide. Step 1: Perimeter is a walk around the edge. Start at a corner and go all the way around: 8 m (long side), 5 m (short side), 8 m (the other long side), 5 m (the other short side). Step 2: Add them: 8 + 5 + 8 + 5 = 26. Perimeter = 26 m. Step 3: Notice the units: metres, NOT square metres. Perimeter is a length - a distance - so it takes a length unit. Say it plainly: opposite sides of a rectangle are equal, so every rectangle's perimeter is two lengths plus two widths. Forget one side and the walk never gets home.",
  selfExplanation: {
    prompt: "A rectangle is 10 cm by 4 cm. Its perimeter is found by...",
    choices: [
      "10 + 4 = 14 cm",
      "10 + 4 + 10 + 4 = 28 cm",
      "10 x 4 = 40 cm",
    ],
    answer: "10 + 4 + 10 + 4 = 28 cm",
  },
  paired: "A rectangle is 9 m by 6 m. Walk it: 9 + 6 + 9 + 6 = 30 m",
  faded:
    "\"A rectangle is 12 cm by 3 cm: P = 12 + 3 + 12 + ___ = ___ cm\" -> 3; 30 cm",
  visuals: {
    workedExample: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 8, h: 5, sideLabels: ["8 m", "5 m", "8 m", "5 m"] },
      ],
      caption:
        "Start at a corner and walk all the way around: 8 m, 5 m, 8 m, 5 m. Opposite sides are equal, and the walk adds to 26 m — a length, in plain metres.",
    } satisfies VisualSpec,
    paired: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 9, h: 6, sideLabels: ["9 m", "6 m", "9 m", "6 m"] },
      ],
      caption:
        "Walk it: 9 + 6 + 9 + 6 = 30 m. Two lengths and two widths make the whole perimeter.",
    } satisfies VisualSpec,
  },
};

export const G5U11L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A rectangle is 7 cm long and 4 cm wide. Find its perimeter.",
    answer: "22 cm", accept: ["22"],
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 7, h: 4, sideLabels: ["7 cm", "4 cm", "7 cm", "4 cm"] },
      ],
      caption: "The full walk has four sides: 7 cm, 4 cm, 7 cm, 4 cm. Add all four — adding only 7 and 4 is half the walk.",
    },
    hints: [
      "How many sides does the full walk have, and what are their lengths?",
      "The sides are 7, 4, 7, 4 - add all four.",
      "P = 7 + 4 + 7 + (last side) - finish the addition.",
    ],
    wrongFeedback:
      "If you got 11 cm, you added only one length and one width - that is HALF the walk.",
  },
  {
    n: 2, type: "short",
    question: "A rectangle is 12 m long and 6 m wide. Find its perimeter using the doubling shortcut.",
    answer: "36 m", accept: ["36"],
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 12, h: 6, sideLabels: ["12 m", "6 m", "12 m", "6 m"] },
      ],
      caption: "The doubling shortcut walks the same four sides: double the half-walk, 2 × (12 + 6).",
    },
    hints: [
      "The shortcut has two steps: add, then...?",
      "P = 2 x (12 + 6).",
      "First 12 + 6 = 18; now double 18.",
    ],
    wrongFeedback:
      "18 m is just 12 + 6 - you still have to double it.",
  },
  {
    n: 3, type: "mc",
    question: "A rectangle is 9 cm long and 5 cm wide. Its perimeter is:",
    choices: ["14 cm", "28 cm", "45 cm2", "28 cm2"], answer: "28 cm",
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 9, h: 5, sideLabels: ["9 cm", "5 cm", "9 cm", "5 cm"] },
      ],
      caption: "Perimeter is a walk, not a covering: add the four sides, and the answer wears plain centimetres, never cm².",
    },
    hints: [
      "Is perimeter a covering (multiplication) or a walk (addition)?",
      "Walk all four sides: 9 + 5 + 9 + 5, and check the unit a distance must have.",
      "9 + 5 + 9 + the last side gives a number of plain centimetres.",
    ],
    wrongFeedback:
      "A adds only two sides; C is the AREA (9 x 5) wearing a square unit; D has the right number but perimeter is a length, so it cannot wear cm2.",
  },
  {
    n: 4, type: "short",
    question: "A square garden plot has sides of 6 m. (A square is a rectangle with all sides equal.) Find its perimeter.",
    answer: "24 m", accept: ["24"],
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "square", sideLabels: ["6 m", "6 m", "6 m", "6 m"], equalSideGroups: [[0, 1, 2, 3]] },
      ],
      caption: "A square is a rectangle with all sides equal — the ticks say so. Its walk is four sides of 6 m.",
    },
    hints: [
      "All four sides are 6 m - are you adding or multiplying for a walk around?",
      "P = 6 + 6 + 6 + 6, or 4 x 6.",
      "Four sides of 6 m each make a walk of 4 x 6 metres.",
    ],
    wrongFeedback:
      "36 would be the AREA (6 x 6); perimeter adds the sides.",
  },
  {
    n: 5, type: "short",
    question: "A picture frame is 40 cm long and 25 cm wide. A strip of wood trim goes around all four edges of the frame. How many centimetres of trim are needed?",
    answer: "130 cm", accept: ["130"],
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 8, h: 5, sideLabels: ["40 cm", "25 cm", "40 cm", "25 cm"] },
      ],
      caption: "Trim goes around all four edges — that is a perimeter. The four edges are 40 cm, 25 cm, 40 cm, 25 cm.",
    },
    hints: [
      "\"Around all four edges\" - which measure is that?",
      "P = 2 x (40 + 25).",
      "40 + 25 = 65; double it for the full frame.",
    ],
    wrongFeedback:
      "65 cm is only halfway around the frame.",
  },
  {
    n: 6, type: "short",
    question: "A rectangle has perimeter 44 cm. One side is 13 cm. Find the other side.",
    answer: "9 cm", accept: ["9"],
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 6, h: 4, sideLabels: ["13 cm", "?", "13 cm", "?"] },
      ],
      caption: "The 13 cm side appears twice in the 44 cm walk, and so does the unknown side. Half the perimeter, 22 cm, is 13 + ?.",
    },
    hints: [
      "Use the key: half the perimeter equals length + width. What is half of 44?",
      "Half is 22, and 22 = 13 + (other side).",
      "The other side is 22 - 13 - compute it, then check with 13 + ? + 13 + ?.",
    ],
    wrongFeedback:
      "31 cm comes from 44 - 13, but the perimeter contains TWO 13 cm sides.",
  },
  {
    n: 7, type: "short",
    question: "A rectangle is 11 m long and 3 m wide. Find its perimeter.",
    answer: "28 m", accept: ["28"],
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 11, h: 3, sideLabels: ["11 m", "3 m", "11 m", "3 m"] },
      ],
      caption: "11 and 3 each appear twice: walk it as 11 + 3 + 11 + 3, or double it as 2 × (11 + 3).",
    },
    hints: [
      "Walk it or double it - your choice; which two numbers repeat?",
      "11 and 3 each appear twice: 11 + 3 + 11 + 3, or 2 x (11 + 3).",
      "2 x 14 gives the full walk in metres.",
    ],
    wrongFeedback:
      "14 m is half the walk; 33 m2 is the area.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Jae measures a rectangle that is 10 cm long and 6 cm wide. Jae writes: \"Perimeter = 10 + 6 = 16 cm.\" Find Jae's mistake and write the correct perimeter.",
    answer: "32 cm", accept: ["Jae added only two of the four sides - one length and one width - which is only half the walk around. Correct: P = 10 + 6 + 10 + 6 = 32 cm.", "32"],
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 10, h: 6, sideLabels: ["10 cm", "6 cm", "10 cm", "6 cm"] },
      ],
      caption: "Count the sides in the picture: four. Jae's addition, 10 + 6, used only two of them — exactly half this walk.",
    },
    hints: [
      "How many sides does a rectangle have, and how many appear in Jae's addition?",
      "Jae's 16 cm is exactly HALF the perimeter. The full walk needs the 10 and the 6 twice each.",
      "Write all four side lengths in a row - 10, 6, 10, 6 - and add them.",
    ],
    wrongFeedback:
      "If your correction gives 16 cm with more words, you have repeated Jae's mistake - count the sides in your addition.",
  },
  {
    n: 9, type: "short",
    question: "A rectangular yard is 20 m long and 12 m wide. A fence is built along all four sides. How many metres of fencing are needed?",
    answer: "64 m", accept: ["64"],
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 10, h: 6, sideLabels: ["20 m", "12 m", "20 m", "12 m"] },
      ],
      caption: "A fence along all four sides is a perimeter: 20 m, 12 m, 20 m, 12 m of fencing.",
    },
    hints: [
      "Fencing \"along all four sides\" is which measure?",
      "P = 2 x (20 + 12).",
      "20 + 12 = 32; the full fence is double that.",
    ],
    wrongFeedback:
      "32 m fences only two sides - the yard would be wide open.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A rectangular poster has perimeter 50 cm. Its width is 9 cm. Find its length, and check your answer by adding all four sides.",
    answer: "16 cm", accept: ["16 cm. Check: 16 + 9 + 16 + 9 = 50.", "16"],
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 6, h: 4, sideLabels: ["?", "9 cm", "?", "9 cm"] },
      ],
      caption: "The width, 9 cm, appears twice in the 50 cm perimeter. Half the perimeter is 25 cm — that is the unknown length plus 9.",
    },
    hints: [
      "What does half of 50 tell you about length + width together?",
      "Half the perimeter is 25, and 25 = length + 9.",
      "Length = 25 - 9; then run the check: length + 9 + length + 9 must come back to 50.",
    ],
    wrongFeedback:
      "41 cm comes from 50 - 9 - but the width appears twice in the perimeter.",
  },
];
