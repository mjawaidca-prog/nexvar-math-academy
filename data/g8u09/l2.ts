// Lesson G8U09 L2 - transcribed from curriculum/content/G8U09-surface-area.md
import type { PracticeItem } from "../u04";
import type { G8U09LessonData } from "./index";

export const G8U09L2_GOAL =
  "I can find the surface area of a right pyramid by adding its base to its triangular lateral faces - using the SLANT HEIGHT as the height of each triangular face, and adjusting the census when a real problem covers only some of the faces.";

export const G8U09L2_VOCAB = [
  { term: "Pyramid", def: "a polyhedron with one polygonal base and triangular lateral faces that meet at a single point. (A cylinder is not a pyramid and not a polyhedron; a pyramid is.)" },
  { term: "Apex", def: "the single point at the top of a pyramid where all the triangular faces meet." },
  { term: "Lateral face", def: "one of the triangular side faces of a pyramid, running from a base edge up to the apex." },
  { term: "Slant height", def: "the height of a triangular lateral face: the distance from the midpoint of a base edge straight up the face to the apex. It is NOT the pyramid's vertical height (the perpendicular distance from the apex to the base) - the slant height is the one that lives ON the face, so it is the one the area formula needs." },
];

export const G8U09L2_TEACHING: G8U09LessonData["teaching"] = {
  workedExample:
    "A right square pyramid has base side 6 cm and slant height 5 cm. Find its surface area. Step 1: Census from the net: 1 square base + 4 identical triangular lateral faces. Step 2: Base: 6 x 6 = 36 cm2. Each triangle: 1/2 x 6 x 5 = 15 cm2 - the triangle's base is the base edge (6) and its height is the SLANT height (5), because the slant height is measured on the face itself. Step 3: SA = 36 + 4 x 15 = 36 + 60 = 96 cm2.",
  selfExplanation: {
    prompt: "The lateral faces are computed with the slant height rather than the vertical height because...",
    choices: [
      "the slant height is always the bigger number",
      "Each lateral face is a triangle, whose height is measured perpendicular to its base on the face: the slant height",
      "Because the slant height is the longest side of each triangular face",
    ],
    answer: "Each lateral face is a triangle, whose height is measured perpendicular to its base on the face: the slant height",
  },
  paired: "Square pyramid, base side 4 cm, slant height 3 cm -> base 16; triangles 4 x (1/2 x 4 x 3) = 24; SA = 40 cm2",
  faded:
    "\"Square pyramid, base side 10 cm, slant height 6 cm: base = 100; each triangle = 1/2 x 10 x 6 = 30; SA = 100 + 4 x ___ = ___ cm2\" -> 30; 220 cm2",
  visuals: {
    workedExample: {
      kind: "polygons",
      shapes: [
        { preset: "square", sideLabels: ["6 cm", "6 cm", "6 cm", "6 cm"], areaLabel: "36 cm²", label: "the base" },
        {
          preset: "isoscelesTriangle",
          sideLabels: [null, "6 cm", null],
          dashedHeight: { label: "5 cm" },
          areaLabel: "15 cm²",
          label: "one lateral face — there are 4",
        },
      ],
      caption: "The pyramid's census, drawn as separate faces: the square base (36 cm²) and one lateral triangle. The dashed line on the triangle is the slant height, 5 cm — the height measured ON the face — so each triangle is ½ × 6 × 5 = 15 cm². SA = 36 + 4 × 15 = 96 cm².",
    },
    paired: {
      kind: "polygons",
      shapes: [
        { preset: "square", sideLabels: ["4 cm", "4 cm", "4 cm", "4 cm"], areaLabel: "16 cm²", label: "the base" },
        {
          preset: "isoscelesTriangle",
          sideLabels: [null, "4 cm", null],
          dashedHeight: { label: "3 cm" },
          areaLabel: "6 cm²",
          label: "one lateral face — there are 4",
        },
      ],
      caption: "Base: 4 × 4 = 16 cm². One lateral face: ½ × 4 × 3 = 6 cm², with the slant height (3 cm) dashed on the face. Four faces make 24, so SA = 16 + 24 = 40 cm².",
    },
  },
};

export const G8U09L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A right square pyramid has base side 5 cm and slant height 4 cm. Find its surface area.",
    answer: "65 cm2", accept: ["65 cm²", "65"],
    hints: [
      "Write the census: what faces does a square pyramid have?",
      "Base: 5 x 5. Lateral faces: four triangles, each 1/2 x 5 x 4.",
      "Add: 25 + 4 x 10 - compute the bracket first.",
    ],
    wrongFeedback:
      "Census: base 5 x 5 = 25, plus 4 triangles at 1/2 x 5 x 4 = 10 each (40). If you got 55, one triangle is missing; if 105, you forgot the 1/2 in the triangle areas.",
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "square", sideLabels: ["5 cm", "5 cm", "5 cm", "5 cm"], areaLabel: "?", label: "the base" },
        {
          preset: "isoscelesTriangle",
          sideLabels: [null, "5 cm", null],
          dashedHeight: { label: "4 cm" },
          areaLabel: "?",
          label: "one lateral face — there are 4",
        },
      ],
      caption: "The census, drawn separately: one square base and four identical lateral triangles. The dashed line is the slant height, 4 cm — each triangle's own height. Find both ? areas, then add the base to four triangles.",
    },
  },
  {
    n: 2, type: "short",
    question: "A right square pyramid has base side 9 cm and slant height 5 cm. Find its surface area.",
    answer: "171 cm2", accept: ["171 cm²", "171"],
    hints: [
      "Census first, then numbers: base plus how many triangles?",
      "Each triangle is 1/2 x 9 x 5 = 22.5 - a decimal is allowed.",
      "81 + 4 x 22.5: multiply the four triangles out, then add.",
    ],
    wrongFeedback:
      "Base 81; each triangle 1/2 x 9 x 5 = 22.5; four of them make 90. 81 + 90. (A decimal face area is fine - it is the SUM that matters.)",
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "square", sideLabels: ["9 cm", "9 cm", "9 cm", "9 cm"], areaLabel: "?", label: "the base" },
        {
          preset: "isoscelesTriangle",
          sideLabels: [null, "9 cm", null],
          dashedHeight: { label: "5 cm" },
          areaLabel: "?",
          label: "one lateral face — there are 4",
        },
      ],
      caption: "Base plus four triangles, drawn separately. Each triangle is ½ × 9 × the slant height 5 — a decimal area is allowed. Find the two ? areas and complete the census.",
    },
  },
  {
    n: 3, type: "mc",
    question: "The slant height of a pyramid is the number you use to compute:",
    choices: [
      "the area of the base",
      "the area of each triangular lateral face",
      "the surface area in one step, with no addition",
      "the length of the base edges",
    ], answer: "the area of each triangular lateral face",
    hints: [
      "Picture the slant height drawn on the pyramid. Which surface does it lie on?",
      "It runs from a base edge's midpoint up a triangular face to the apex - it is that face's height.",
      "Choose the option that names the triangular lateral faces.",
    ],
    wrongFeedback:
      "The slant height is the height OF a lateral face, measured on that face. The base uses its own side lengths, and the surface area is always a sum of faces - there is no one-step version.",
  },
  {
    n: 4, type: "short",
    question: "A right pyramid has a rectangular base 10 cm by 4 cm. The triangular faces on the 10 cm edges have slant height 6 cm; the faces on the 4 cm edges have slant height 7 cm. Find the total surface area.",
    answer: "128 cm2", accept: ["128 cm²", "128"],
    hints: [
      "On a rectangular base, are all four triangles the same? What two slant heights are given?",
      "Census: base 10 x 4; a PAIR of triangles with base 10 and slant 6; a PAIR with base 4 and slant 7.",
      "Add: 40 + 2 x 30 + 2 x 14.",
    ],
    wrongFeedback:
      "Census: base 40; two triangles at 1/2 x 10 x 6 = 30 (60); two triangles at 1/2 x 4 x 7 = 14 (28). 40 + 60 + 28. The two pairs have DIFFERENT slant heights on a rectangular base - using one slant height for all four faces is the trap.",
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 10, h: 4, sideLabels: ["10 cm", "4 cm", "10 cm", "4 cm"], areaLabel: "?", label: "the base" },
        {
          preset: "isoscelesTriangle",
          sideLabels: [null, "10 cm", null],
          dashedHeight: { label: "6 cm" },
          areaLabel: "?",
          label: "face on a 10 cm edge — there are 2",
        },
        {
          preset: "isoscelesTriangle",
          sideLabels: [null, "4 cm", null],
          dashedHeight: { label: "7 cm" },
          areaLabel: "?",
          label: "face on a 4 cm edge — there are 2",
        },
      ],
      caption: "A rectangular base grows TWO different pairs of triangles: the pair on the 10 cm edges uses slant height 6 cm, the pair on the 4 cm edges uses slant height 7 cm — the dashed line on each face. One slant height for all four faces is the trap.",
    },
  },
  {
    n: 5, type: "short",
    question: "A pyramid-shaped tent has a square base edge of 4 m and slant height 3.5 m. Its canvas covers only the four triangular walls - there is no floor. How much canvas is in the walls?",
    answer: "28 m2", accept: ["28 m²", "28"],
    hints: [
      "Read the census the problem asks for: walls only. What is excluded?",
      "Four identical triangles, each 1/2 x 4 x 3.5.",
      "One wall is 7 m2; multiply by the number of walls.",
    ],
    wrongFeedback:
      "No floor means no base in the census: 4 x (1/2 x 4 x 3.5) = 4 x 7 = 28. Adding the 16 m2 base would answer a question nobody asked.",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "isoscelesTriangle",
          sideLabels: [null, "4 m", null],
          dashedHeight: { label: "3.5 m" },
          areaLabel: "?",
          label: "one canvas wall — there are 4",
        },
      ],
      caption: "The tent's census is walls only — no floor, so no base is drawn. One wall is this triangle: base 4 m, slant height 3.5 m dashed on the face, area ?. The canvas is four copies of it.",
    },
  },
  {
    n: 6, type: "mc",
    question: "The net of a square pyramid consists of:",
    choices: [
      "1 square and 4 triangles",
      "2 squares and 4 triangles",
      "4 triangles only",
      "1 square and 3 triangles",
    ], answer: "1 square and 4 triangles",
    hints: [
      "Break the name down: the base shape gives one face; each base edge grows one triangle.",
      "A square has 4 edges.",
      "1 square + 4 triangles - select it.",
    ],
    wrongFeedback:
      "One base (the square) and one lateral face per base edge - a square has 4 edges, so 4 triangles. Option C is the net of a triangular pyramid (tetrahedron-style), whose base is itself a triangle.",
  },
  {
    n: 7, type: "short",
    question: "A right square pyramid has base side 7 cm and slant height 6 cm. Find its surface area.",
    answer: "133 cm2", accept: ["133 cm²", "133"],
    hints: [
      "Census: 1 square + 4 triangles.",
      "Base 7 x 7 = 49; each triangle 1/2 x 7 x 6 = 21.",
      "49 + 4 x 21 - multiply, then add.",
    ],
    wrongFeedback:
      "Base 49; each triangle 1/2 x 7 x 6 = 21; four make 84. 49 + 84.",
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "square", sideLabels: ["7 cm", "7 cm", "7 cm", "7 cm"], areaLabel: "?", label: "the base" },
        {
          preset: "isoscelesTriangle",
          sideLabels: [null, "7 cm", null],
          dashedHeight: { label: "6 cm" },
          areaLabel: "?",
          label: "one lateral face — there are 4",
        },
      ],
      caption: "One square plus four triangles, drawn separately. The triangle's height is the slant height, 6 cm, dashed on the face. Find each ? area, then add the census.",
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Aisha's problem: \"Find the surface area of a square pyramid with base side 10 cm, slant height 13 cm, and vertical height 12 cm.\" Aisha writes: SA = 100 + 4 x (1/2 x 10 x 12) = 100 + 240 = 340 cm2. Find Aisha's mistake and write the correct surface area.",
    answer: "360 cm2", accept: ["360 cm²", "Aisha used the VERTICAL height (12) as the height of the triangular faces. Lateral faces need the SLANT height (13), which is the height measured on the face: SA = 100 + 4 x (1/2 x 10 x 13) = 100 + 260 = 360 cm2."],
    hints: [
      "Aisha was given TWO heights. Which one did she use, and which one lives on the triangular faces?",
      "A triangle's area needs the height measured ON that triangle, perpendicular to its base - that is the slant height, 13.",
      "Recompute her sum with 13 in place of 12: 100 + 4 x 65.",
    ],
    wrongFeedback:
      "Both heights are real numbers about this pyramid - but they measure different segments. The 12 cm drops straight down inside the pyramid; it is not the height of any face. The 13 cm slant height lies ON each triangular face, so it is the one in 1/2 x base x height.",
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "square", sideLabels: ["10 cm", "10 cm", "10 cm", "10 cm"], areaLabel: "100 cm²", label: "the base" },
        {
          preset: "isoscelesTriangle",
          sideLabels: [null, "10 cm", null],
          dashedHeight: { label: "13 cm" },
          label: "one lateral face — there are 4",
        },
      ],
      caption: "One lateral face, with the height that lives ON it dashed and labelled: the slant height, 13 cm. Aisha's sum used the pyramid's vertical height, 12 cm — a segment inside the pyramid that is not the height of any face, so it is not drawn here. Rebuild her sum with the dashed height.",
    },
  },
  {
    n: 9, type: "short",
    question: "A pyramid-shaped roof sits on a square building 12 m by 12 m. The roof's slant height is 8 m. Shingles cover only the four triangular faces. What area must be shingled?",
    answer: "192 m2", accept: ["192 m²", "192"],
    hints: [
      "Which faces get shingles - all of them, or a subset?",
      "Four triangles, each 1/2 x 12 x 8 = 48.",
      "Multiply one face by four.",
    ],
    wrongFeedback:
      "Triangles only: 4 x (1/2 x 12 x 8) = 4 x 48 = 192. The square base is the building's ceiling, not roof surface.",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "isoscelesTriangle",
          sideLabels: [null, "12 m", null],
          dashedHeight: { label: "8 m" },
          areaLabel: "?",
          label: "one roof face — there are 4",
        },
      ],
      caption: "Shingles cover triangles only — the square base is the building's ceiling, so it is not drawn. One roof face: base 12 m, slant height 8 m dashed on the face, area ?. The roof is four copies.",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A right square pyramid has base side 14 cm and slant height 9 cm. Find its total surface area.",
    answer: "448 cm2", accept: ["448 cm²", "448"],
    hints: [
      "Full census, stated before computing: name every face.",
      "Base 14^2 = 196; each triangle 1/2 x 14 x 9 = 63.",
      "196 + 4 x 63 - the four triangles total 252; add.",
    ],
    wrongFeedback:
      "Base 14 x 14 = 196; each triangle 1/2 x 14 x 9 = 63; four make 252. 196 + 252. If you got 259, you added ONE triangle; if 700, the 1/2 went missing from all four.",
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "square", sideLabels: ["14 cm", "14 cm", "14 cm", "14 cm"], areaLabel: "?", label: "the base" },
        {
          preset: "isoscelesTriangle",
          sideLabels: [null, "14 cm", null],
          dashedHeight: { label: "9 cm" },
          areaLabel: "?",
          label: "one lateral face — there are 4",
        },
      ],
      caption: "The full census, drawn separately: the 14 cm square base and four triangles whose height is the slant height, 9 cm, dashed on the face. Find both ? areas — and remember the ½ in every triangle.",
    },
  },
];
