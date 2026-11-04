// Lesson C10U02 L1 - transcribed from curriculum/content/C10U02-surface-area-volume.md
import type { PracticeItem } from "../u04";

export const C10U02L1_GOAL =
  "I can find the surface area of any right prism by unfolding it into a net: two congruent bases plus one rectangle for each side face - and I only count the faces the problem actually has (an open top has no lid).";

export const C10U02L1_VOCAB = [
  { term: "Surface area", def: "the total area of all the faces of a 3-D object, in SQUARE units (cm2, m2, ft2). It answers \"how much material covers it?\"" },
  { term: "Right prism", def: "a solid with two congruent, parallel polygon bases and rectangle side faces standing straight up from the base edges. (A cardboard box is a right prism whose base is a rectangle.)" },
  { term: "Net", def: "the flat pattern you get by unfolding a solid. Every face of the solid appears exactly once in the net." },
  { term: "Lateral faces", def: "the rectangle side faces of a prism - everything except the two bases." },
];

export const C10U02L1_TEACHING = {
  workedExample:
    "Sketch and label first (always). A rectangular prism measures 8 cm by 5 cm by 3 cm. Find its surface area. Step 1: List the face pairs from the net. Front/back: 8 x 5 = 40 cm2 each. Top/bottom: 8 x 3 = 24 cm2 each. Ends: 5 x 3 = 15 cm2 each. Step 2: Add one of each, then double: 40 + 24 + 15 = 79 cm2. Step 3: SA = 2 x 79 = 158 cm2. Sanity check: six faces, the biggest is 40 - a total between 100 and 200 is reasonable. Formula form: SA = 2(lw + lh + wh) for length l, width w, height h.",
  selfExplanation: {
    prompt: "Why is the \"add then double\" move legal here?",
    choices: [
      "Every face is a rectangle, so doubling works for any solid",
      "The faces come in congruent pairs - front/back, top/bottom, left/right - so one of each pair is enough, doubled",
    ],
    answer: "The faces come in congruent pairs - front/back, top/bottom, left/right - so one of each pair is enough, doubled",
  },
  paired: "Prism 7 cm by 2 cm by 4 cm -> 2(14 + 28 + 8) = 2 x 50 = 100 cm2",
  faded:
    "\"Prism 9 cm by 6 cm by 2 cm: SA = 2(54 + 18 + 12) = 2 x 84 = ___ cm2\" -> 168 cm2",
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
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Priya's problem: \"Find the surface area of a rectangular prism 5 cm by 4 cm by 6 cm.\" Priya writes: SA = 5 x 4 + 5 x 6 + 4 x 6 = 20 + 30 + 24 = 74 cm2. Find Priya's mistake and write the correct surface area.",
    answer: "148 cm2 - Priya counted each face size only once; the faces come in congruent pairs, so each of 20, 30, 24 must be doubled: SA = 2(20 + 30 + 24) = 2 x 74 = 148 cm2", accept: ["Priya counted each face size only once. The faces come in congruent pairs, so each of 20, 30, 24 must be doubled. Correct: SA = 2(20 + 30 + 24) = 2 x 74 = 148 cm2.", "148 cm²"],
    hints: [
      "Put your hand on the front face of a box. Is there another face exactly like it? How many faces total did Priya pay for?",
      "She bought 3 faces; a closed prism has 6. Each of her three areas appears twice.",
      "Correct: SA = 2 x (20 + 30 + 24) = 2 x 74 = ___ cm2.",
    ],
    wrongFeedback:
      "A closed prism's faces come in congruent pairs. You priced 3 faces; the solid has 6. Double the sum of one-of-each - or list all six faces and add them.",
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
  },
];
