// Lesson C10U02 L1 - transcribed from curriculum/content/C10U02-surface-area-volume.md
import type { PracticeItem } from "../u04";
import type { C10U02LessonData } from "./index";

export const C10U02L1_GOAL =
  "I can find the surface area of any right prism by unfolding it into a net: two congruent bases plus one rectangle for each side face - and I only count the faces the problem actually has (an open top has no lid).";

export const C10U02L1_VOCAB = [
  { term: "Surface area", def: "the total area of all the faces of a 3-D object, in SQUARE units (cm2, m2, ft2). It answers \"how much material covers it?\"" },
  { term: "Right prism", def: "a solid with two congruent, parallel polygon bases and rectangle side faces standing straight up from the base edges. (A cardboard box is a right prism whose base is a rectangle.)" },
  { term: "Net", def: "the flat pattern you get by unfolding a solid. Every face of the solid appears exactly once in the net." },
  { term: "Lateral faces", def: "the rectangle side faces of a prism - everything except the two bases." },
];

export const C10U02L1_TEACHING: C10U02LessonData["teaching"] = {
  workedExample:
    "Sketch and label first (always). A rectangular prism measures 8 cm by 5 cm by 3 cm. Find its surface area. Step 1: List the face pairs from the net. Front/back: 8 x 5 = 40 cm2 each. Top/bottom: 8 x 3 = 24 cm2 each. Ends: 5 x 3 = 15 cm2 each. Step 2: Add one of each, then double: 40 + 24 + 15 = 79 cm2. Step 3: SA = 2 x 79 = 158 cm2. Sanity check: six faces, the biggest is 40 - a total between 100 and 200 is reasonable. Formula form: SA = 2(lw + lh + wh) for length l, width w, height h.",
  selfExplanation: {
    prompt: "Why is the \"add then double\" move legal here?",
    choices: [
      "Every face is a rectangle, so doubling works for any solid",
      "The faces come in congruent pairs - front/back, top/bottom, left/right - so one of each pair is enough, doubled",
      "Because the three face areas are the only faces a prism has",
    ],
    answer: "The faces come in congruent pairs - front/back, top/bottom, left/right - so one of each pair is enough, doubled",
  },
  paired: "Prism 7 cm by 2 cm by 4 cm -> 2(14 + 28 + 8) = 2 x 50 = 100 cm2",
  faded:
    "\"Prism 9 cm by 6 cm by 2 cm: SA = 2(54 + 18 + 12) = 2 x 84 = ___ cm2\" -> 168 cm2",
  visuals: {
    workedExample: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 8, h: 5, sideLabels: ["8 cm", "5 cm", "8 cm", "5 cm"], areaLabel: "40 cm²", label: "front/back face — appears twice" },
        { preset: "rectangle", w: 8, h: 3, sideLabels: ["8 cm", "3 cm", "8 cm", "3 cm"], areaLabel: "24 cm²", label: "top/bottom face — appears twice" },
        { preset: "rectangle", w: 5, h: 3, sideLabels: ["5 cm", "3 cm", "5 cm", "3 cm"], areaLabel: "15 cm²", label: "end face — appears twice" },
      ],
      caption:
        "The 8 by 5 by 3 prism unfolded into its three face pairs, drawn separately: 40 cm², 24 cm² and 15 cm². Add one of each — 79 — then double for the twins: SA = 2 × 79 = 158 cm².",
    },
    paired: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 7, h: 2, sideLabels: ["7 cm", "2 cm", "7 cm", "2 cm"], areaLabel: "14 cm²", label: "a 7 × 2 face — appears twice" },
        { preset: "rectangle", w: 7, h: 4, sideLabels: ["7 cm", "4 cm", "7 cm", "4 cm"], areaLabel: "28 cm²", label: "a 7 × 4 face — appears twice" },
        { preset: "rectangle", w: 2, h: 4, sideLabels: ["2 cm", "4 cm", "2 cm", "4 cm"], areaLabel: "8 cm²", label: "a 2 × 4 face — appears twice" },
      ],
      caption:
        "The 7 by 2 by 4 prism's face pairs: 14 + 28 + 8 = 50, doubled — SA = 2 × 50 = 100 cm².",
    },
  },
};

export const C10U02L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find the surface area of a rectangular prism measuring 6 cm by 4 cm by 2 cm.",
    answer: "88 cm2", accept: ["88 cm²"],
    hints: [
      "How many different face sizes are there, and what are their dimensions?",
      "Pairs: 6 x 4, 6 x 2, 4 x 2.",
      "SA = 2(24 + 12 + 8) = 2 x 44 = ___ cm2.",
    ],
    wrongFeedback:
      "Doubling is the step most often dropped here: the three face sizes are 24, 12 and 8, but each appears twice, so SA = 2(24 + 12 + 8) = 88 cm2 - not 44, and not the volume 6 x 4 x 2 = 48.",
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 6, h: 4, sideLabels: ["6 cm", "4 cm", "6 cm", "4 cm"], areaLabel: "?", label: "a 6 × 4 face — appears twice" },
        { preset: "rectangle", w: 6, h: 2, sideLabels: ["6 cm", "2 cm", "6 cm", "2 cm"], areaLabel: "?", label: "a 6 × 2 face — appears twice" },
        { preset: "rectangle", w: 4, h: 2, sideLabels: ["4 cm", "2 cm", "4 cm", "2 cm"], areaLabel: "?", label: "a 4 × 2 face — appears twice" },
      ],
      caption:
        "The 6 by 4 by 2 prism's three face pairs, drawn separately. Find each ? area, add one of each, then double — every face has an identical twin.",
    },
  },
  {
    n: 2, type: "short",
    question: "A cube has edge length 5 m. Find its surface area.",
    answer: "150 m2", accept: ["150 m²"],
    hints: [
      "How many faces does a cube have, and are they all the same?",
      "One face: 5 x 5 = 25 m2.",
      "SA = 6 x 25 = ___ m2.",
    ],
    wrongFeedback:
      "A cube has six identical faces, not one: one face is 5 x 5 = 25 m2, so SA = 6 x 25 = 150 m2. 125 is the volume (5 cubed) - wrong job, wrong units.",
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "square", sideLabels: ["5 m", "5 m", "5 m", "5 m"], areaLabel: "?", label: "one face of the cube" },
      ],
      caption:
        "One face of the cube: a 5 m square, area ?. A cube has six identical faces — the surface area is that area six times over.",
    },
  },
  {
    n: 3, type: "mc",
    question: "The surface area of a rectangular prism 10 in. by 3 in. by 4 in. is:",
    choices: ["164 in2", "120 in2", "82 in2", "224 in2"], answer: "164 in2",
    hints: [
      "Three face sizes first: multiply the dimensions in pairs.",
      "lw = 30, lh = 40, wh = 12. 120 in2 is the prism's VOLUME (10 x 3 x 4) - wrong job. 82 in2 is one of each face, undoubled.",
      "SA = 2(30 + 40 + 12) = 2 x 82 = ___ in2.",
    ],
    wrongFeedback:
      "120 in2 is this prism's volume (10 x 3 x 4), not its covering. Face pairs are 30, 40 and 12; double their sum: 2(30 + 40 + 12) = 164 in2. 82 in2 stopped after one of each face.",
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 10, h: 3, sideLabels: ["10 in", "3 in", "10 in", "3 in"], label: "a 10 × 3 face — appears twice" },
        { preset: "rectangle", w: 10, h: 4, sideLabels: ["10 in", "4 in", "10 in", "4 in"], label: "a 10 × 4 face — appears twice" },
        { preset: "rectangle", w: 3, h: 4, sideLabels: ["3 in", "4 in", "3 in", "4 in"], label: "a 3 × 4 face — appears twice" },
      ],
      caption:
        "The prism's three face pairs, drawn separately. Compute each pair's area, double it, and add — then read the total off the choices.",
    },
  },
  {
    n: 4, type: "short",
    question: "An open-top storage box (no lid) measures 50 cm long, 30 cm wide, and 40 cm tall. How much cardboard is in the box, counting the bottom and all four sides?",
    answer: "7900 cm2", accept: ["7900 cm²", "7,900 cm2"],
    hints: [
      "How many faces does this box actually have? Sketch it and cross out the missing one.",
      "Bottom: 50 x 30 = 1500. Long sides: 50 x 40 each. Short sides: 30 x 40 each.",
      "SA = 1500 + 2(2000) + 2(1200) = 1500 + 4000 + 2400 = ___ cm2.",
    ],
    wrongFeedback:
      "Open top means NO lid - do not add the 50 x 30 face a second time. Bottom 1500 + two long sides 4000 + two short sides 2400 = 7900 cm2. Adding a lid gives 9400, which covers a box this one is not.",
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 50, h: 30, sideLabels: ["50 cm", "30 cm", "50 cm", "30 cm"], label: "the bottom" },
        { preset: "rectangle", w: 50, h: 40, sideLabels: ["50 cm", "40 cm", "50 cm", "40 cm"], label: "a long wall — there are 2" },
        { preset: "rectangle", w: 30, h: 40, sideLabels: ["30 cm", "40 cm", "30 cm", "40 cm"], label: "a short wall — there are 2" },
      ],
      caption:
        "The open box's cardboard census, drawn as separate pieces: the bottom and the four walls — two long, two short. Notice what is NOT drawn: the lid. An open-top box has five faces, not six.",
    },
  },
  {
    n: 5, type: "short",
    question: "A right triangular prism has a triangular base with sides 5 cm, 5 cm, 6 cm; the height of the triangle (to the 6 cm side) is 4 cm. The prism is 9 cm long. Find its surface area.",
    answer: "168 cm2", accept: ["168 cm²"],
    hints: [
      "Two parts: the triangle bases, then the side rectangles. What is one triangle's area?",
      "Bases: 2 x (1/2 x 6 x 4) = 24. Lateral: (5 + 5 + 6) x 9.",
      "SA = 24 + 16 x 9 = 24 + 144 = ___ cm2.",
    ],
    wrongFeedback:
      "Split the census: the two triangles give 2 x (1/2 x 6 x 4) = 24, and the three side rectangles give (5 + 5 + 6) x 9 = 144. SA = 168 cm2. Using the 5 cm edges as the triangle's height mixes the slant edges into the base area.",
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "isoscelesTriangle", sideLabels: ["5 cm", "6 cm", "5 cm"], dashedHeight: { label: "4 cm" }, label: "triangular base — there are 2" },
        { preset: "rectangle", w: 9, h: 6, sideLabels: ["9 cm", "6 cm", "9 cm", "6 cm"], label: "rectangle on the 6 cm edge" },
        { preset: "rectangle", w: 9, h: 5, sideLabels: ["9 cm", "5 cm", "9 cm", "5 cm"], label: "rectangle on a 5 cm edge — there are 2" },
      ],
      caption:
        "The prism unfolded into its separate faces: two triangles (base 6 cm, dashed height 4 cm) and three rectangles, each 9 cm long — the prism's length — and as wide as one triangle edge. Area every face, then add the census.",
    },
  },
  {
    n: 6, type: "mc",
    question: "A net is described face by face: two rectangles 3 cm by 7 cm, two rectangles 3 cm by 2 cm, and two rectangles 7 cm by 2 cm. The surface area of the solid is:",
    choices: ["82 cm2", "41 cm2", "42 cm2", "62 cm2"], answer: "82 cm2",
    hints: [
      "Find the area of one rectangle of each size, then use the \"two of each\" pattern.",
      "The three sizes are 21, 6, and 14 cm2. 41 cm2 is one of each face only; 42 cm2 is the VOLUME of the 3 by 7 by 2 prism.",
      "SA = 2(21 + 6 + 14) = 2 x 41 = ___ cm2.",
    ],
    wrongFeedback:
      "41 cm2 is only one of each rectangle (21 + 6 + 14). The net lists TWO of each, so SA = 2 x 41 = 82 cm2. 42 cm2 is the volume 3 x 7 x 2 - an area answer cannot come from multiplying all three dimensions.",
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 3, h: 7, sideLabels: ["3 cm", "7 cm", "3 cm", "7 cm"], label: "3 × 7 — there are 2" },
        { preset: "rectangle", w: 3, h: 2, sideLabels: ["3 cm", "2 cm", "3 cm", "2 cm"], label: "3 × 2 — there are 2" },
        { preset: "rectangle", w: 7, h: 2, sideLabels: ["7 cm", "2 cm", "7 cm", "2 cm"], label: "7 × 2 — there are 2" },
      ],
      caption:
        "The net described in the question, drawn as its separate rectangles: two of each size. The surface area is the sum of all six faces — compute it, then read it off the choices.",
    },
  },
  {
    n: 7, type: "short",
    question: "A closed wooden crate measures 3 ft by 2 ft by 2 ft. How many square feet of wood cover its outside?",
    answer: "32 ft2", accept: ["32 ft²"],
    hints: [
      "Closed means all six faces. Face pairs?",
      "Pairs: 3 x 2 = 6, 3 x 2 = 6, 2 x 2 = 4.",
      "SA = 2(6 + 6 + 4) = 2 x 16 = ___ ft2.",
    ],
    wrongFeedback:
      "Closed means all six faces count. Pairs are 6, 6 and 4, so SA = 2(6 + 6 + 4) = 32 ft2. Dropping a pair, or counting a face only once, undercounts the wood.",
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 3, h: 2, sideLabels: ["3 ft", "2 ft", "3 ft", "2 ft"], label: "a 3 × 2 face — there are 4" },
        { preset: "square", sideLabels: ["2 ft", "2 ft", "2 ft", "2 ft"], label: "a 2 × 2 end — there are 2" },
      ],
      caption:
        "The crate's census, drawn separately: because two of its dimensions are both 2 ft, the 3 by 2 face appears FOUR times, and the two ends are 2 by 2 squares. Count the census before you multiply.",
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Priya's problem: \"Find the surface area of a rectangular prism 5 cm by 4 cm by 6 cm.\" Priya writes: SA = 5 x 4 + 5 x 6 + 4 x 6 = 20 + 30 + 24 = 74 cm2. Find Priya's mistake and write the correct surface area.",
    answer: "148 cm2 - Priya counted each face size only once; the faces come in congruent pairs, so each of 20, 30, 24 must be doubled: SA = 2(20 + 30 + 24) = 2 x 74 = 148 cm2", accept: ["Priya counted each face size only once. The faces come in congruent pairs, so each of 20, 30, 24 must be doubled. Correct: SA = 2(20 + 30 + 24) = 2 x 74 = 148 cm2."],
    hints: [
      "Put your hand on the front face of a box. Is there another face exactly like it? How many faces total did Priya pay for?",
      "She bought 3 faces; a closed prism has 6. Each of her three areas appears twice.",
      "Correct: SA = 2 x (20 + 30 + 24) = 2 x 74 = ___ cm2.",
    ],
    wrongFeedback:
      "A closed prism's faces come in congruent pairs. You priced 3 faces; the solid has 6. Double the sum of one-of-each - or list all six faces and add them.",
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 5, h: 4, sideLabels: ["5 cm", "4 cm", "5 cm", "4 cm"], label: "a 5 × 4 face — it has a twin" },
        { preset: "rectangle", w: 5, h: 6, sideLabels: ["5 cm", "6 cm", "5 cm", "6 cm"], label: "a 5 × 6 face — it has a twin" },
        { preset: "rectangle", w: 4, h: 6, sideLabels: ["4 cm", "6 cm", "4 cm", "6 cm"], label: "a 4 × 6 face — it has a twin" },
      ],
      caption:
        "The three faces Priya priced, drawn separately. Her three areas are right — but look at the labels: every one of these faces has an identical twin on the opposite side of the prism, and her sum never counted the twins. The correct surface area is ?.",
    },
  },
  {
    n: 9, type: "short",
    question: "A chocolate bar comes in a triangular-prism package. The triangular end has sides 6 cm, 8 cm, 10 cm, with the 6 cm and 8 cm sides meeting at a right angle. The package is 12 cm long. Find the surface area of the package.",
    answer: "336 cm2", accept: ["336 cm²"],
    hints: [
      "Split it: triangle ends first, then the three long rectangles.",
      "Ends: 2 x (1/2 x 6 x 8) = 48. Lateral: (6 + 8 + 10) x 12 = 288.",
      "SA = 48 + 288 = ___ cm2.",
    ],
    wrongFeedback:
      "The triangle ends are right triangles: 2 x (1/2 x 6 x 8) = 48. The sides give (6 + 8 + 10) x 12 = 288. SA = 336 cm2. The 10 cm side is the hypotenuse - it belongs in a side rectangle, not in the triangle's area.",
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "rightTriangle", sideLabels: ["10 cm", "6 cm", "8 cm"], label: "triangular end — there are 2" },
        { preset: "rectangle", w: 12, h: 6, sideLabels: ["12 cm", "6 cm", "12 cm", "6 cm"], label: "rectangle on the 6 cm edge" },
        { preset: "rectangle", w: 12, h: 8, sideLabels: ["12 cm", "8 cm", "12 cm", "8 cm"], label: "rectangle on the 8 cm edge" },
        { preset: "rectangle", w: 12, h: 10, sideLabels: ["12 cm", "10 cm", "12 cm", "10 cm"], label: "rectangle on the 10 cm edge" },
      ],
      caption:
        "The package unfolded into its separate faces: two right-triangle ends — legs 6 cm and 8 cm meeting at the right angle, hypotenuse 10 cm — and three rectangles, each 12 cm long, the package's length, and as wide as one triangle edge (6, 8, 10).",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A right prism has a square base with edge 7 cm and a height of 12 cm. Find its surface area.",
    answer: "434 cm2", accept: ["434 cm²"],
    hints: [
      "A square base changes two things: the two bases are squares, and all four lateral faces are identical. List the faces.",
      "Bases: 2 x 49 = 98. Lateral: 4 x (7 x 12) = 4 x 84 = 336.",
      "SA = 98 + 336 = ___ cm2.",
    ],
    wrongFeedback:
      "Split the prism into pairs: two square bases 2 x 49 = 98 cm2, and four side faces 4 x (7 x 12) = 336 cm2. SA = 98 + 336 = 434 cm2.",
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "square", sideLabels: ["7 cm", "7 cm", "7 cm", "7 cm"], areaLabel: "?", label: "a square base — there are 2" },
        { preset: "rectangle", w: 12, h: 7, sideLabels: ["12 cm", "7 cm", "12 cm", "7 cm"], areaLabel: "?", label: "a side face — there are 4" },
      ],
      caption:
        "The square prism's census, drawn separately: two square bases and four identical side faces, each 7 cm wide and 12 cm tall. Find both ? areas, then add two bases and four sides.",
    },
  },
];
