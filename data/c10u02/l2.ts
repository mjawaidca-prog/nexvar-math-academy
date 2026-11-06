// Lesson C10U02 L2 - transcribed from curriculum/content/C10U02-surface-area-volume.md
import type { PracticeItem } from "../u04";
import type { C10U02LessonData } from "./index";

export const C10U02L2_GOAL =
  "I can find the surface area of a right pyramid: area of the base plus one triangle for each base edge, using the SLANT height for the triangles - and I can find the slant height by Pythagoras when only the vertical height is given.";

export const C10U02L2_VOCAB = [
  { term: "Right pyramid", def: "a solid with one polygon base; its apex sits directly above the base's centre, and its lateral faces are congruent-or-paired triangles." },
  { term: "Apex", def: "the top point of the pyramid, where all the triangular faces meet." },
  { term: "Slant height", def: "the distance from the apex down the middle of a triangular face to the midpoint of a base edge. It is the height OF THE TRIANGLE, and it is what surface area uses." },
  { term: "Vertical height", def: "the straight-down distance from the apex to the centre of the base, INSIDE the pyramid. Volume uses it (Lesson L6); surface area does not." },
];

export const C10U02L2_TEACHING: C10U02LessonData["teaching"] = {
  workedExample:
    "A right square pyramid has base edge 6 cm and slant height 5 cm. Find its surface area. Step 1: Base: 6 x 6 = 36 cm2. Step 2: One triangular face: 1/2 x base edge x slant height = 1/2 x 6 x 5 = 15 cm2. Step 3: Four faces: 4 x 15 = 60 cm2. Step 4: SA = 36 + 60 = 96 cm2. The slant height 5 is the height of each triangular face - measured ON the face, from apex to the midpoint of a base edge.",
  selfExplanation: {
    prompt:
      "A student computes the triangular faces of the pyramid above using the VERTICAL height (4 cm) instead of the slant height (5 cm). His triangles come out...",
    choices: [
      "Larger - the vertical height reaches the apex too, so it should be the same or bigger",
      "Smaller - the vertical height is the SHORT leg of the inside right triangle; the slant height is its hypotenuse",
      "Because the vertical height is longer than the slant height",
    ],
    answer: "Smaller - the vertical height is the SHORT leg of the inside right triangle; the slant height is its hypotenuse",
  },
  paired: "Square pyramid, base edge 8 cm, slant height 7 cm -> base 64 + 4 x (1/2 x 8 x 7) = 64 + 112 = 176 cm2",
  faded:
    "\"Base edge 10 cm, slant height 9 cm: SA = 100 + 4 x (1/2 x 10 x ___) = 100 + 180 = ___ cm2\" -> 9; 280 cm2",
  visuals: {
    workedExample: {
      kind: "polygons",
      shapes: [
        { preset: "square", sideLabels: ["6 cm", "6 cm", "6 cm", "6 cm"], areaLabel: "36 cm²", label: "the base" },
        { preset: "isoscelesTriangle", sideLabels: [null, "6 cm", null], dashedHeight: { label: "5 cm" }, areaLabel: "15 cm²", label: "one lateral face — there are 4" },
      ],
      caption:
        "The pyramid's census, drawn as separate faces: the square base (36 cm²) and one lateral triangle. The dashed line on the triangle is the slant height, 5 cm — the height measured ON the face — so each triangle is ½ × 6 × 5 = 15 cm². SA = 36 + 4 × 15 = 96 cm².",
    },
    paired: {
      kind: "polygons",
      shapes: [
        { preset: "square", sideLabels: ["8 cm", "8 cm", "8 cm", "8 cm"], areaLabel: "64 cm²", label: "the base" },
        { preset: "isoscelesTriangle", sideLabels: [null, "8 cm", null], dashedHeight: { label: "7 cm" }, areaLabel: "28 cm²", label: "one lateral face — there are 4" },
      ],
      caption:
        "Base: 8 × 8 = 64 cm². One lateral face: ½ × 8 × 7 = 28 cm², with the slant height (7 cm) dashed on the face. Four faces make 112, so SA = 64 + 112 = 176 cm².",
    },
  },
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
    wrongFeedback:
      "Base plus four triangles: base 100, faces 4 x (1/2 x 10 x 6) = 120, SA = 220 m2. Forgetting the 1/2 in each triangle doubles the faces to 240 and inflates the total to 340.",
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "square", sideLabels: ["10 m", "10 m", "10 m", "10 m"], areaLabel: "?", label: "the base" },
        { preset: "isoscelesTriangle", sideLabels: [null, "10 m", null], dashedHeight: { label: "6 m" }, areaLabel: "?", label: "one lateral face — there are 4" },
      ],
      caption:
        "The census, drawn separately: one square base and four identical lateral triangles. The dashed line is the slant height, 6 m — each triangle's own height. Find both ? areas, then add the base to four triangles.",
    },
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
    wrongFeedback:
      "Base 16; each face 1/2 x 4 x 7 = 14, four faces 56; SA = 72 cm2. Counting only one or two faces, or dropping the base, leaves the pyramid partly covered.",
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "square", sideLabels: ["4 cm", "4 cm", "4 cm", "4 cm"], areaLabel: "?", label: "the base" },
        { preset: "isoscelesTriangle", sideLabels: [null, "4 cm", null], dashedHeight: { label: "7 cm" }, areaLabel: "?", label: "one lateral face — there are 4" },
      ],
      caption:
        "Base plus four triangles, drawn separately. Each triangle is ½ × 4 × the slant height 7, dashed on its face. Find the two ? areas and complete the census.",
    },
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
    wrongFeedback:
      "Slant height is measured ON a triangular face, apex to the midpoint of a base edge. The vertical height runs inside the solid and never touches a face - that inside/outside distinction is the whole item.",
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
    wrongFeedback:
      "Roof only - the square base is NOT shingled, so do not add 144. Four faces only: 4 x (1/2 x 12 x 10) = 240 ft2.",
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "isoscelesTriangle", sideLabels: [null, "12 ft", null], dashedHeight: { label: "10 ft" }, areaLabel: "?", label: "one roof face — there are 4" },
      ],
      caption:
        "Shingles cover triangles only — the square base is the building's ceiling, so it is not drawn. One roof face: base 12 ft, slant height 10 ft dashed on the face, area ?. The roof is four copies of it.",
    },
  },
  {
    n: 5, type: "short",
    question: "A right pyramid has a rectangular base 18 cm by 10 cm. The triangular faces on the 18 cm edges have slant height 13 cm; the faces on the 10 cm edges have slant height 15 cm. Find the total surface area.",
    answer: "564 cm2", accept: ["564 cm²"],
    hints: [
      "Three parts: the base, one pair of triangles, the other pair. The pairs have DIFFERENT slant heights.",
      "Base: 180. Pair 1: 2 x (1/2 x 18 x 13) = 234. Pair 2: 2 x (1/2 x 10 x 15) = 150.",
      "SA = 180 + 234 + 150 = ___ cm2.",
    ],
    wrongFeedback:
      "Keep the two slant heights with their own pairs: base 180, pair on the 18 cm edges 2 x (1/2 x 18 x 13) = 234, pair on the 10 cm edges 2 x (1/2 x 10 x 15) = 150. SA = 564 cm2. Swapping the slants between pairs breaks the pyramid's single vertical height.",
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 18, h: 10, sideLabels: ["18 cm", "10 cm", "18 cm", "10 cm"], areaLabel: "?", label: "the base" },
        { preset: "isoscelesTriangle", sideLabels: [null, "18 cm", null], dashedHeight: { label: "13 cm" }, areaLabel: "?", label: "face on an 18 cm edge — there are 2" },
        { preset: "isoscelesTriangle", sideLabels: [null, "10 cm", null], dashedHeight: { label: "15 cm" }, areaLabel: "?", label: "face on a 10 cm edge — there are 2" },
      ],
      caption:
        "A rectangular base grows TWO different pairs of triangles: the pair on the 18 cm edges uses slant height 13 cm, the pair on the 10 cm edges uses slant height 15 cm — the dashed line on each face. One slant height for all four faces is the trap.",
    },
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
    wrongFeedback:
      "Base 25 plus four faces at 1/2 x 5 x 8 = 20 each gives 105 cm2. 185 cm2 forgot the 1/2 in the triangles (25 + 4 x 40); 65 cm2 counted only two faces.",
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "square", sideLabels: ["5 cm", "5 cm", "5 cm", "5 cm"], areaLabel: "?", label: "the base" },
        { preset: "isoscelesTriangle", sideLabels: [null, "5 cm", null], dashedHeight: { label: "8 cm" }, areaLabel: "?", label: "one lateral face — there are 4" },
      ],
      caption:
        "One square plus four triangles, drawn separately. The triangle's height is the slant height, 8 cm, dashed on the face. Find each ? area, add the census, then read the total off the choices.",
    },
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
    wrongFeedback:
      "Two heights, two jobs: the base uses the triangle's height 5.2 - 1/2 x 6 x 5.2 = 15.6; the faces use slant 7 - 3 x (1/2 x 6 x 7) = 63. SA = 78.6 cm2. Swapping 5.2 and 7 mixes the base's height with the faces' height.",
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "equilateralTriangle", sideLabels: ["6 cm", "6 cm", "6 cm"], dashedHeight: { label: "5.2 cm" }, areaLabel: "?", label: "the triangular base" },
        { preset: "isoscelesTriangle", sideLabels: [null, "6 cm", null], dashedHeight: { label: "7 cm" }, areaLabel: "?", label: "one lateral face — there are 3" },
      ],
      caption:
        "Two different triangles, drawn separately: the equilateral base (side 6 cm, its own height 5.2 cm dashed) and one lateral face (base 6 cm, slant height 7 cm dashed) — and there are THREE lateral faces, matching the base's three edges. Do not mix the two dashed heights: 5.2 belongs to the base, 7 to the sides.",
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Marco's problem: \"A right square pyramid has base edge 9 cm, vertical height 6 cm, and slant height 7.5 cm. Find its surface area.\" Marco writes: faces = 4 x (1/2 x 9 x 6) = 108, SA = 81 + 108 = 189 cm2. Find Marco's mistake and write the correct surface area.",
    answer: "216 cm2 - Marco used the vertical height 6 for the triangular faces; the triangles are measured with the SLANT height 7.5: faces = 4 x (1/2 x 9 x 7.5) = 135, SA = 81 + 135 = 216 cm2", accept: ["Marco used the vertical height 6 for the triangular faces. The triangles are measured with the SLANT height 7.5: faces = 4 x (1/2 x 9 x 7.5) = 135, SA = 81 + 135 = 216 cm2."],
    hints: [
      "Two heights are named in the problem. Which one did Marco use, and where does that length physically run - on the face, or inside the solid?",
      "The triangle's height must lie ON the triangle. The vertical height 6 runs inside the pyramid. Redo the faces with 7.5.",
      "Correct: faces = 4 x (1/2 x 9 x 7.5) = 4 x 33.75 = 135; SA = 81 + 135 = ___ cm2.",
    ],
    wrongFeedback:
      "The vertical height never touches the triangular faces - it runs inside the solid, apex to base centre. The faces are measured with the SLANT height, the length drawn on the face itself.",
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "square", sideLabels: ["9 cm", "9 cm", "9 cm", "9 cm"], areaLabel: "81 cm²", label: "the base" },
        { preset: "isoscelesTriangle", sideLabels: [null, "9 cm", null], dashedHeight: { label: "7.5 cm" }, label: "one lateral face — there are 4" },
      ],
      caption:
        "One lateral face, with the height that lives ON it dashed and labelled: the slant height, 7.5 cm. Marco's sum used the pyramid's vertical height, 6 cm — a segment inside the pyramid that is not the height of any face, so it is not drawn here. Rebuild his sum with the dashed height.",
    },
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
    wrongFeedback:
      "Base 400 plus four faces at 1/2 x 20 x 13 = 130 each: SA = 400 + 520 = 920 cm2. Dropping the 1/2 doubles the lateral part to 1040 and gives 1440.",
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "square", sideLabels: ["20 cm", "20 cm", "20 cm", "20 cm"], areaLabel: "?", label: "the base" },
        { preset: "isoscelesTriangle", sideLabels: [null, "20 cm", null], dashedHeight: { label: "13 cm" }, areaLabel: "?", label: "one lateral face — there are 4" },
      ],
      caption:
        "One square plus four triangles, drawn separately. The triangle's height is the slant height, 13 cm, dashed on the face. Find both ? areas and add the census.",
    },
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
    wrongFeedback:
      "The slant height is not given, so build it: half the base edge is 6, the vertical height is 8, so slant = √(36 + 64) = 10 m. Faces: 4 x (1/2 x 12 x 10) = 240; base 144; SA = 384 m2.",
    visual: {
      kind: "triangle",
      legs: [6, 8],
      rightAngleAt: 0,
      sideLabels: ["6 m", "?", "8 m"],
      vertexLabels: ["A", "B", "C"],
      caption:
        "The inside right triangle that builds the missing slant height: one leg is HALF the base edge (6 m, half of 12), the other is the vertical height (8 m), and the hypotenuse — labelled ? — IS the slant height, because it lies along the triangular face. Find it with Pythagoras, then price the pyramid: square base plus four triangles.",
    },
  },
];
