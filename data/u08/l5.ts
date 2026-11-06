// Lesson U08 L5 - transcribed from curriculum/content/U08-L5-what-is-volume.md
import type { PracticeItem } from "../u04";
import type { U08LessonData } from "./index";

export const U08L5_GOAL =
  "I can describe volume as the number of unit cubes that fill a solid, count cubes in a rectangular arrangement (including the ones I cannot see), and measure volume in cubic centimetres (cm3).";

export const U08L5_VOCAB = [
  { term: "Volume", def: "the amount of space a solid takes up, measured by how many unit cubes fill it." },
  { term: "Cubic unit", def: "a cube used as the measuring unit; its size must be stated, because the count depends on it." },
  { term: "Cubic centimetre (cm3)", def: "the volume of a cube 1 cm on each side; the standard unit in this unit." },
  { term: "Layer", def: "one flat sheet of cubes in an arrangement; a solid is a stack of equal layers." },
];

export const U08L5_TEACHING: U08LessonData["teaching"] = {
  workedExample:
    "A box is filled with centimetre cubes. The bottom layer is 3 cubes long and 2 cubes wide, and the cubes stack 2 layers high. Step 1: One layer holds 3 x 2 = 6 cubes. Step 2: There are 2 equal layers, so total cubes = 6 x 2 = 12 cubes. Step 3: Each cube is 1 cm3, so the volume is 12 cm3. Say it plainly: volume counts cubes that fill the space - including cubes hidden inside or behind, which you know are there because the layers are complete.",
  selfExplanation: {
    prompt: "Why can we count cubes we cannot see?",
    choices: [
      "The layers are complete and regular, so every position in the stack is filled - the hidden cubes must be there",
      "We guess that hidden cubes are probably there",
      "Because a stack with no gaps showing must be solid",
    ],
    answer: "The layers are complete and regular, so every position in the stack is filled - the hidden cubes must be there",
  },
  paired: "A single layer of cubes, 4 long and 2 wide, 1 layer high -> 4 x 2 x 1 = 8 cubes = 8 cm3",
  faded:
    "\"Layers of 5 x 3 cubes, stacked 2 high: one layer = 15 cubes; total = 15 x ___ = ___ cm3\" -> 2; 30 cm3",
  visuals: {
    workedExample: {
      kind: "array",
      layout: "grid",
      rows: 2,
      cols: 3,
      cell: "tile",
      caption: "One layer of the box: 3 cubes long and 2 cubes wide, so one layer holds 3 × 2 = 6 cubes. The box stacks 2 layers exactly like this one, so it holds 6 × 2 = 12 cubes — a volume of 12 cm³, including the cubes hidden in the second layer.",
    },
    paired: {
      kind: "array",
      layout: "grid",
      rows: 2,
      cols: 4,
      cell: "tile",
      caption: "The single layer: 4 cubes long and 2 cubes wide — 4 × 2 = 8 cubes, and with only 1 layer the volume is 8 cm³.",
    },
  },
};

export const U08L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "An arrangement of centimetre cubes is 3 cubes long, 3 cubes wide, and 2 cubes tall. What is its volume?",
    answer: "18 cm3", accept: ["18 cm³", "18", "18 cubic cm"],
    hints: [
      "Count by layers - how many cubes in one layer, and how many layers?",
      "Bottom layer: 3 x 3 = 9; the second layer sits exactly on it.",
      "9 x 2 = 18 cubes = 18 cm3.",
    ],
    wrongFeedback:
      "Count by layers: one layer holds 3 x 3 = 9 cubes; two layers give 9 x 2 = 18 cubes = 18 cm3.",
    visual: {
      kind: "array",
      layout: "grid",
      rows: 3,
      cols: 3,
      cell: "tile",
      caption: "One layer: 3 cubes by 3 cubes, 9 cubes. The arrangement stacks 2 layers exactly like this one — count both layers, including the cubes you cannot see.",
    },
  },
  {
    n: 2, type: "short",
    question: "A single flat layer of centimetre cubes is 5 cubes long and 4 cubes wide. What is its volume?",
    answer: "20 cm3", accept: ["20 cm³", "20", "20 cubic cm"],
    hints: [
      "How many layers are there - and does that change the count?",
      "The layer is a 5 x 4 sheet of cubes: 20 cubes, each 1 cm3.",
      "5 x 4 x 1 = 20 cm3.",
    ],
    wrongFeedback:
      "One flat layer is still a volume count: 5 x 4 = 20 cubes, each 1 cm3 - 20 cm3.",
    visual: {
      kind: "array",
      layout: "grid",
      rows: 4,
      cols: 5,
      cell: "tile",
      caption: "The one flat layer itself: 5 cubes long and 4 cubes wide. Every tile is one centimetre cube, worth 1 cm³.",
    },
  },
  {
    n: 3, type: "mc",
    question: "Volume is measured in:",
    choices: ["cm", "cm2", "cm3", "m"], answer: "cm3",
    hints: [
      "Volume fills space - how many dimensions does the unit need?",
      "cm measures a length, cm2 covers a surface; volume needs a cube: cm x cm x cm.",
      "Cubic centimetres, cm3.",
    ],
    wrongFeedback:
      "Volume fills space in three dimensions, so its unit is a cube: cm3. (cm is a length; cm2 covers a flat surface.)",
  },
  {
    n: 4, type: "short",
    question: "A small box holds exactly 24 centimetre cubes, with no gaps. What is the volume of the inside of the box?",
    answer: "24 cm3", accept: ["24 cm³", "24", "24 cubic cm"],
    hints: [
      "If cubes fill a space with no gaps, what does the count tell you?",
      "Each cube is 1 cm3 of space; 24 cubes fill 24 of them.",
      "Volume = 24 cm3.",
    ],
    wrongFeedback:
      "Cubes that fill a space with no gaps measure it exactly: 24 cubes x 1 cm3 = 24 cm3.",
  },
  {
    n: 5, type: "short",
    question: "Each layer of a cube stack holds 8 cubes, and the stack is 4 layers high. What is the volume?",
    answer: "32 cm3", accept: ["32 cm³", "32", "32 cubic cm"],
    hints: [
      "Layers first: what repeats, and how many times?",
      "Layer after layer of 8: 8, 16, 24, 32.",
      "8 x 4 = 32 cm3.",
    ],
    wrongFeedback:
      "Multiply layers by cubes per layer: 8 x 4 = 32 cm3.",
  },
  {
    n: 6, type: "mc",
    question: "Which arrangement of centimetre cubes has a volume of 18 cm3?",
    choices: ["3 long x 3 wide x 3 tall", "9 long x 2 wide x 1 tall", "4 long x 4 wide x 2 tall", "6 long x 2 wide x 2 tall"], answer: "9 long x 2 wide x 1 tall",
    hints: [
      "Multiply length x width x height for each candidate.",
      "A) 27; B) 18; C) 32; D) 24 - the layers model: B is one layer of 18.",
      "Only B equals 18 cm3.",
    ],
    wrongFeedback:
      "Multiply all three dimensions for each: 27, 18, 32, 24 - only 9 x 2 x 1 gives 18 cm3.",
  },
  {
    n: 7, type: "short",
    question: "A solid is built from centimetre cubes. Its bottom layer is 3 cubes by 3 cubes, and it is 3 layers high. What is its volume?",
    answer: "27 cm3", accept: ["27 cm³", "27", "27 cubic cm"],
    hints: [
      "Find one layer first.",
      "One layer: 3 x 3 = 9 cubes; three layers stack to a full cube of cubes.",
      "9 x 3 = 27 cm3.",
    ],
    wrongFeedback:
      "One layer is 3 x 3 = 9 cubes; 3 layers: 9 x 3 = 27 cm3.",
    visual: {
      kind: "array",
      layout: "grid",
      rows: 3,
      cols: 3,
      cell: "tile",
      caption: "One layer: 3 cubes by 3 cubes, 9 cubes. The solid stacks 3 layers exactly like this one, up to a full cube of cubes.",
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis, units",
    question:
      "Omar says: \"The volume of this box is 36 cm2.\" What is wrong with Omar's statement, and how should it be written?",
    answer: "36 cm3",
    accept: ["36 cm³", "36 cubic cm", "The unit is wrong - volume is measured in cubic units, not square units: 36 cm3"],
    hints: [
      "cm2 counts squares covering a surface. Is a box's volume a surface?",
      "Volume fills space with cubes: the unit is cm x cm x cm.",
      "Write 36 cm3.",
    ],
    wrongFeedback:
      "cm2 measures a flat surface covered by squares. Volume fills space with cubes, so its unit is the cubic centimetre, cm3.",
  },
  {
    n: 9, type: "short",
    question: "A cube-shaped storage crate is 1 m on each side. Its volume is 1 m3. How many cubic centimetres is that?",
    answer: "1,000,000 cm3", accept: ["1000000 cm3", "1,000,000", "1000000", "1,000,000 cm³", "1,000,000 cubic cm"],
    hints: [
      "First change the side length: 1 m is how many centimetres?",
      "The crate is 100 cm x 100 cm x 100 cm: one layer is 10,000 cm3, and there are 100 layers.",
      "1 m3 = 1,000,000 cm3.",
    ],
    wrongFeedback:
      "Convert the side first: 1 m = 100 cm, so the crate is 100 x 100 x 100 = 1,000,000 cm3.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - hidden cubes",
    question:
      "A block made of centimetre cubes is 4 cubes long, 3 cubes wide, and 3 cubes tall. Ben counts only the cubes he can see from the front and top and says the volume is much less than the full count. Find the correct volume, and say why Ben's method undercounts.",
    answer: "36 cm3",
    accept: ["36 cm³", "36", "36 cubic cm", "Ben misses the hidden cubes; each layer is 4 x 3 = 12 cubes, and 3 layers give 12 x 3 = 36 cm3"],
    hints: [
      "Count by layers instead of by faces: how many in one layer?",
      "One layer is 4 x 3 = 12 cubes, including the ones behind the front row. There are 3 such layers.",
      "12 x 3 = 36 cm3.",
    ],
    wrongFeedback:
      "You counted only the cubes on the faces. The arrangement is built in complete layers - the hidden cubes are really there. Count one full layer, then multiply by the number of layers.",
    visual: {
      kind: "array",
      layout: "grid",
      rows: 3,
      cols: 4,
      cell: "tile",
      caption: "One full layer: 4 cubes by 3 cubes, 12 cubes — including the cubes in the back rows, behind the front row Ben counted. The block stacks 3 layers exactly like this one.",
    },
  },
];
