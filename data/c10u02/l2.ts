// Lesson C10U02 L2 - transcribed from curriculum/content/C10U02-surface-area-volume.md
import type { PracticeItem } from "../u04";

export const C10U02L2_GOAL =
  "I can find the surface area of a right pyramid: area of the base plus one triangle for each base edge, using the SLANT height for the triangles - and I can find the slant height by Pythagoras when only the vertical height is given.";

export const C10U02L2_VOCAB = [
  { term: "Right pyramid", def: "a solid with one polygon base; its apex sits directly above the base's centre, and its lateral faces are congruent-or-paired triangles." },
  { term: "Apex", def: "the top point of the pyramid, where all the triangular faces meet." },
  { term: "Slant height", def: "the distance from the apex down the middle of a triangular face to the midpoint of a base edge. It is the height OF THE TRIANGLE, and it is what surface area uses." },
  { term: "Vertical height", def: "the straight-down distance from the apex to the centre of the base, INSIDE the pyramid. Volume uses it (Lesson L6); surface area does not." },
];

export const C10U02L2_TEACHING = {
  workedExample:
    "A right square pyramid has base edge 6 cm and slant height 5 cm. Find its surface area. Step 1: Base: 6 x 6 = 36 cm2. Step 2: One triangular face: 1/2 x base edge x slant height = 1/2 x 6 x 5 = 15 cm2. Step 3: Four faces: 4 x 15 = 60 cm2. Step 4: SA = 36 + 60 = 96 cm2. The slant height 5 is the height of each triangular face - measured ON the face, from apex to the midpoint of a base edge.",
  selfExplanation: {
    prompt:
      "A student computes the triangular faces of the pyramid above using the VERTICAL height (4 cm) instead of the slant height (5 cm). His triangles come out...",
    choices: [
      "Larger - the vertical height reaches the apex too, so it should be the same or bigger",
      "Smaller - the vertical height is the SHORT leg of the inside right triangle; the slant height is its hypotenuse",
    ],
    answer: "Smaller - the vertical height is the SHORT leg of the inside right triangle; the slant height is its hypotenuse",
  },
  paired: "Square pyramid, base edge 8 cm, slant height 7 cm -> base 64 + 4 x (1/2 x 8 x 7) = 64 + 112 = 176 cm2",
  faded:
    "\"Base edge 10 cm, slant height 9 cm: SA = 100 + 4 x (1/2 x 10 x ___) = 100 + 180 = ___ cm2\" -> 9; 280 cm2",
};

export const C10U02L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A right square pyramid has base edge 10 m and slant height 6 m. Find its total surface area.",
    answer: "220 m2", accept: ["220 m²"],
    hints: [
      "Base first, then faces. How many triangular faces are there?",
      "Base: 100. Faces: 4 x (1/2 x 10 x 6) = 4 x 30 = 120.",
      "SA = 100 + 120 = ___ m2.",
    ],
  },
  {
    n: 2, type: "short",
    question: "A right square pyramid has base edge 4 cm and slant height 7 cm. Find its surface area.",
    answer: "72 cm2", accept: ["72 cm²"],
    hints: [
      "Base first - what is 4^2?",
      "Each face: 1/2 x 4 x 7 = 14, and there are 4 faces.",
      "SA = 16 + 4 x 14 = 16 + 56 = ___ cm2.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "The slant height of a right pyramid is:",
    choices: [
      "the vertical height of the pyramid",
      "the distance from the apex to the midpoint of a base edge, measured along the triangular face",
      "the length of a base edge",
      "half the perimeter of the base",
    ],
    answer: "the distance from the apex to the midpoint of a base edge, measured along the triangular face",
    hints: [
      "Picture one triangular face. Which segment is that face's own height?",
      "A face's height must lie IN the face, from its apex to the middle of its base edge. The vertical height (option A) passes through the inside of the solid - it never touches the face.",
      "The segment lying on the face, apex to the midpoint of a base edge, is the ___ height.",
    ],
  },
  {
    n: 4, type: "short",
    question: "A pyramid-shaped roof sits on a square building 12 ft by 12 ft. The roof's slant height is 10 ft. The roof is only the four triangular faces (no base). How many square feet of shingles are needed?",
    answer: "240 ft2", accept: ["240 ft²"],
    hints: [
      "\"Only the four faces\" - which piece of the usual calculation disappears?",
      "Each face: 1/2 x 12 x 10 = 60 ft2, four of them.",
      "Shingles = 4 x 60 = ___ ft2.",
    ],
  },
  {
    n: 5, type: "short",
    question: "A right pyramid has a rectangular base 8 cm by 6 cm. The triangular faces on the 8 cm edges have slant height 5 cm; the faces on the 6 cm edges have slant height 6 cm. Find the total surface area.",
    answer: "124 cm2", accept: ["124 cm²"],
    hints: [
      "Three parts: the base, one pair of triangles, the other pair. The pairs have DIFFERENT slant heights.",
      "Base: 48. Pair 1: 2 x (1/2 x 8 x 5) = 40. Pair 2: 2 x (1/2 x 6 x 6) = 36.",
      "SA = 48 + 40 + 36 = ___ cm2.",
    ],
  },
  {
    n: 6, type: "mc",
    question: "A right square pyramid has base edge 5 cm and slant height 8 cm. Its total surface area is:",
    choices: ["105 cm2", "65 cm2", "25 cm2", "185 cm2"], answer: "105 cm2",
    hints: [
      "Base, then faces - with the 1/2 in each triangle.",
      "Base 25. Each face 1/2 x 5 x 8 = 20. Option D forgot the 1/2 (25 + 4 x 40); option B counted only two faces; option C is the base alone.",
      "SA = 25 + 4 x 20 = 25 + 80 = ___ cm2.",
    ],
  },
  {
    n: 7, type: "short",
    question: "A right pyramid has an equilateral-triangle base with side 6 cm and base height 5.2 cm. All three lateral faces have slant height 7 cm. Find its total surface area.",
    answer: "78.6 cm2", accept: ["78.6 cm²"],
    hints: [
      "The base is a triangle this time - its area uses the base height 5.2. The faces use the slant height 7.",
      "Base: 1/2 x 6 x 5.2 = 15.6. Faces: 3 x (1/2 x 6 x 7) = 3 x 21 = 63.",
      "SA = 15.6 + 63 = ___ cm2.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Marco's problem: \"A right square pyramid has base edge 9 cm, vertical height 6 cm, and slant height 7.5 cm. Find its surface area.\" Marco writes: faces = 4 x (1/2 x 9 x 6) = 108, SA = 81 + 108 = 189 cm2. Find Marco's mistake and write the correct surface area.",
    answer: "216 cm2 - Marco used the vertical height 6 for the triangular faces; the triangles are measured with the SLANT height 7.5: faces = 4 x (1/2 x 9 x 7.5) = 135, SA = 81 + 135 = 216 cm2", accept: ["Marco used the vertical height 6 for the triangular faces. The triangles are measured with the SLANT height 7.5: faces = 4 x (1/2 x 9 x 7.5) = 135, SA = 81 + 135 = 216 cm2.", "216 cm²"],
    hints: [
      "Two heights are named in the problem. Which one did Marco use, and where does that length physically run - on the face, or inside the solid?",
      "The triangle's height must lie ON the triangle. The vertical height 6 runs inside the pyramid. Redo the faces with 7.5.",
      "Correct: faces = 4 x (1/2 x 9 x 7.5) = 4 x 33.75 = 135; SA = 81 + 135 = ___ cm2.",
    ],
    wrongFeedback:
      "The vertical height never touches the triangular faces - it runs inside the solid, apex to base centre. The faces are measured with the SLANT height, the length drawn on the face itself.",
  },
  {
    n: 9, type: "short",
    question: "A large square-pyramid display has base edge 20 cm and slant height 13 cm. Find its total surface area.",
    answer: "920 cm2", accept: ["920 cm²"],
    hints: [
      "Base plus four faces - same routine as the worked example, bigger numbers.",
      "Base: 400. Each face: 1/2 x 20 x 13 = 130.",
      "SA = 400 + 4 x 130 = 400 + 520 = ___ cm2.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A right square pyramid has base edge 12 m and VERTICAL height 8 m. Find its total surface area. (The slant height is not given - you will have to build it.)",
    answer: "384 m2", accept: ["384 m²"],
    hints: [
      "The faces need the slant height. Draw the inside right triangle: its legs are the vertical height and HALF the base edge.",
      "Legs 8 and 6: slant = √(64 + 36) = √100 = 10 m. Now the faces.",
      "SA = 144 + 4 x (1/2 x 12 x 10) = 144 + 240 = ___ m2.",
    ],
  },
];
