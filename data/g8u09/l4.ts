// Lesson G8U09 L4 - transcribed from curriculum/content/G8U09-surface-area.md
import type { PracticeItem } from "../u04";
import type { G8U09LessonData } from "./index";

export const G8U09L4_GOAL =
  "I can choose and use the right 2-D model - net, orthographic drawing, or isometric drawing - to identify a right 3-D shape and compute its surface area, adjusting the face census to what a real problem actually covers.";

export const G8U09L4_VOCAB = [
  { term: "Orthographic drawing", def: "a set of separate flat views of a 3-D shape: front view, top view, and right-side view, each a 2-D shape with the dimensions it sees. The three views together determine the shape's length, width, and height." },
  { term: "Isometric drawing", def: "a single 2-D picture of a 3-D shape drawn on a dot grid so that the front, top, and one side are visible at once, as if looking at a corner. Good for recognizing a shape; awkward for measuring every face." },
];

export const G8U09L4_TEACHING: G8U09LessonData["teaching"] = {
  workedExample:
    "An orthographic drawing of a right rectangular prism shows: front view a rectangle 6 cm wide by 4 cm high; top view a rectangle 6 cm wide by 3 cm deep; right-side view a rectangle 3 cm wide by 4 cm high. Step 1: Read the dimensions off the views: length 6, depth 3, height 4 (each dimension appears in two views - that is how the views confirm each other). Step 2: Choose the working model: to compute surface area, unfold mentally into a net - three face pairs. Step 3: SA = 2 x (6 x 3) + 2 x (6 x 4) + 2 x (3 x 4) = 36 + 48 + 24 = 108 cm2.",
  selfExplanation: {
    prompt: "For finding surface area, the NET is the best of the three models because...",
    choices: [
      "it is the prettiest drawing",
      "it shows every face at full size, exactly once, in one flat arrangement - the census is built in",
      "Because a net shows the solid's volume as well as its faces",
    ],
    answer: "it shows every face at full size, exactly once, in one flat arrangement - the census is built in",
  },
  paired: "An isometric drawing shows a cube whose edge, measured against the dot grid, is 3 cm. -> SA = 6 x 9 = 54 cm2",
  faded:
    "\"Orthographic views of a prism: front 5 cm by 3 cm, top 5 cm by 2 cm, side 2 cm by 3 cm - so the prism is 5 by 2 by 3. SA = 2 x (5 x 2) + 2 x (5 x 3) + 2 x (2 x 3) = 20 + 30 + ___ = ___ cm2\" -> 12; 62 cm2",
  visuals: {
    workedExample: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 6, h: 4, sideLabels: ["6 cm", "4 cm", "6 cm", "4 cm"], label: "front view" },
        { preset: "rectangle", w: 6, h: 3, sideLabels: ["6 cm", "3 cm", "6 cm", "3 cm"], label: "top view" },
        { preset: "rectangle", w: 3, h: 4, sideLabels: ["3 cm", "4 cm", "3 cm", "4 cm"], label: "right-side view" },
      ],
      caption: "The three orthographic views, drawn separately. Read the dimensions off them: the 6 appears in the front and the top, the 3 in the top and the side, the 4 in the front and the side — the prism is 6 by 3 by 4. Unfold it into three face pairs: SA = 2 × (6 × 3) + 2 × (6 × 4) + 2 × (3 × 4) = 108 cm².",
    },
    paired: {
      kind: "polygons",
      shapes: [{ preset: "square", sideLabels: ["3 cm", "3 cm", "3 cm", "3 cm"], areaLabel: "9 cm²", label: "one face of the cube" }],
      caption: "The isometric drawing's dot grid measures the cube's edge as 3 cm, so every face is this square: 9 cm². Six faces: SA = 6 × 9 = 54 cm². (The face is drawn flat here; the isometric picture itself is a gap — §(c) F-G1.)",
    },
  },
};

export const G8U09L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A right rectangular prism measures 9 cm by 4 cm by 2 cm. Find its surface area.",
    answer: "124 cm2", accept: ["124 cm²", "124"],
    hints: [
      "Three face pairs - name the three products before doubling.",
      "9 x 4, 9 x 2, 4 x 2, each appearing twice.",
      "72 + 36 + 16 - add them.",
    ],
    wrongFeedback:
      "2 x (9 x 4) + 2 x (9 x 2) + 2 x (4 x 2) = 72 + 36 + 16. Three pairs, each doubled.",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "rectangle",
          w: 9,
          h: 4,
          sideLabels: ["9 cm", "4 cm", "9 cm", "4 cm"],
          label: "the 9 × 4 face — appears twice",
        },
        {
          preset: "rectangle",
          w: 9,
          h: 2,
          sideLabels: ["9 cm", "2 cm", "9 cm", "2 cm"],
          label: "the 9 × 2 face — appears twice",
        },
        {
          preset: "rectangle",
          w: 4,
          h: 2,
          sideLabels: ["4 cm", "2 cm", "4 cm", "2 cm"],
          label: "the 4 × 2 face — appears twice",
        },
      ],
      caption: "The 9 by 4 by 2 prism's three face pairs, drawn separately. Name the three products first, double each, and add: three pairs, no face left behind.",
    },
  },
  {
    n: 2, type: "short",
    question: "A closed right cylinder has radius 5 cm and height 2 cm. Find its total surface area. (Use π = 3.14.)",
    answer: "219.8 cm2", accept: ["219.8 cm²", "219.8", "219.80 cm2"],
    hints: [
      "Census: 2 circles + 1 rectangle. Which is bigger here - check before computing.",
      "Bases: 2 x 3.14 x 25. Lateral: 2 x 3.14 x 5 x 2.",
      "157 + 62.8 - add them.",
    ],
    wrongFeedback:
      "Bases: 2 x (3.14 x 25) = 157. Lateral: 2 x 3.14 x 5 x 2 = 62.8 - note the height is only 2, so the side is small even though the bases are big.",
    visual: {
      kind: "circle",
      radius: { label: "r = 5 cm" },
      caption: "One base of the cylinder, radius 5 cm. The census is two of these circles plus the lateral rectangle — and here the height is only 2 cm, so check which piece is bigger before you compute.",
    },
  },
  {
    n: 3, type: "mc",
    question: "You must calculate the surface area of a solid. Which 2-D model is the best choice, and why?",
    choices: [
      "Isometric drawing - it looks most like the real object",
      "Net - it shows every face at full size, exactly once",
      "A photograph - it is the most accurate",
      "The orthographic front view only - one view is enough",
    ], answer: "Net - it shows every face at full size, exactly once",
    hints: [
      "Ask of each model: does it show EVERY face, at full size, with none hidden?",
      "Isometric hides back/bottom faces; one orthographic view shows one face; a photograph distorts size.",
      "The model that lays all faces flat at once is the net - select it.",
    ],
    wrongFeedback:
      "Surface area is a census of faces. Only the net lays every face out flat at full size with no face hidden behind another - the isometric view hides the back and bottom, and one orthographic view shows a single face.",
  },
  {
    n: 4, type: "short",
    question: "A right square pyramid has base side 3 cm and slant height 2 cm. Find its surface area.",
    answer: "21 cm2", accept: ["21 cm²", "21"],
    hints: [
      "Census: base + how many triangles?",
      "Base 3 x 3; each triangle 1/2 x 3 x 2.",
      "9 + 4 x 3 - multiply, then add.",
    ],
    wrongFeedback:
      "Base 9; each triangle 1/2 x 3 x 2 = 3; four make 12. 9 + 12. Small numbers, same census.",
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "square", sideLabels: ["3 cm", "3 cm", "3 cm", "3 cm"], areaLabel: "?", label: "the base" },
        {
          preset: "isoscelesTriangle",
          sideLabels: [null, "3 cm", null],
          dashedHeight: { label: "2 cm" },
          areaLabel: "?",
          label: "one lateral face — there are 4",
        },
      ],
      caption: "Small numbers, same census: the 3 cm square base plus four triangles, each with slant height 2 cm dashed on the face. Find both ? areas and add.",
    },
  },
  {
    n: 5, type: "mc",
    question: "Six squares are arranged in each option. Which arrangement is NOT a net of a cube?",
    choices: [
      "A row of 4 squares, with 1 square attached above the second square and 1 square attached below the third square",
      "A straight row of all 6 squares",
      "A row of 4 squares, with 1 square attached above and 1 attached below the SAME (second) square",
      "A row of 3 squares, with a row of 2 squares attached below the first two, and 1 square attached below the last of those",
    ], answer: "A straight row of all 6 squares",
    hints: [
      "Fold each arrangement mentally: does any square land on an already-covered face?",
      "The cross-family arrangements (A, C, D) fold cleanly. One option wraps a band of squares around and then keeps going in the same line.",
      "A straight band of 6 must overlap - that is the non-net.",
    ],
    wrongFeedback:
      "A straight row of 6 wraps four squares around the cube and the last two overlap faces already covered - one face is doubled and one is missing. A, C and D are \"1-4-1\" and \"2-3-1\" style arrangements that fold exactly onto the six faces.",
  },
  {
    n: 6, type: "short",
    question: "A gift tube is an open-ended cylinder: radius 3 cm, height 20 cm, with no caps. Wrapping paper covers the curved surface only. What area of paper is used? (Use π = 3.14.)",
    answer: "376.8 cm2", accept: ["376.8 cm²", "376.8"],
    hints: [
      "\"Curved surface only, no caps\" - which single piece of the cylinder's net is that?",
      "The lateral rectangle: length = circumference 2 x 3.14 x 3, width 20.",
      "18.84 x 20 - multiply.",
    ],
    wrongFeedback:
      "No caps, curved surface only - the lateral rectangle: 2 x 3.14 x 3 x 20 = 376.8. Adding bases would cover ends this tube does not have.",
    visual: {
      kind: "polygons",
      shapes: [{ preset: "rectangle", w: 19, h: 20, sideLabels: ["?", "20 cm", "?", "20 cm"], label: "the wrapping paper, unrolled" }],
      caption: "No caps, curved surface only: the paper is this one rectangle. Its width is the tube's height, 20 cm; its length — the ? — is one full trip around the base circle of radius 3 cm.",
    },
  },
  {
    n: 7, type: "short",
    question: "A right triangular prism: the triangular bases have base 10 cm, height 12 cm, and side lengths 13 cm, 13 cm, 10 cm. The prism's length is 4 cm. Find the total surface area.",
    answer: "264 cm2", accept: ["264 cm²", "264"],
    hints: [
      "Census: 2 triangles + 3 rectangles - write all five pieces before computing.",
      "Triangles: 1/2 x 10 x 12, twice. Rectangles: each base-edge (10, 13, 13) times the length 4.",
      "120 + 40 + 52 + 52 - add in pairs.",
    ],
    wrongFeedback:
      "Triangles: 2 x (1/2 x 10 x 12) = 120. Rectangles: 10 x 4 = 40 and 13 x 4 = 52 twice (104). 120 + 40 + 52 + 52.",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "isoscelesTriangle",
          sideLabels: ["13 cm", "10 cm", "13 cm"],
          dashedHeight: { label: "12 cm" },
          label: "triangular base — there are 2",
        },
        {
          preset: "rectangle",
          w: 10,
          h: 4,
          sideLabels: ["4 cm", "10 cm", "4 cm", "10 cm"],
          label: "rectangle on the 10 cm edge",
        },
        {
          preset: "rectangle",
          w: 13,
          h: 4,
          sideLabels: ["4 cm", "13 cm", "4 cm", "13 cm"],
          label: "rectangle on a 13 cm edge — there are 2",
        },
      ],
      caption: "The census as separate faces: two triangles (base 10 cm, dashed height 12 cm) and three rectangles, each 4 cm long — the prism's length — and as wide as one triangle edge (10, 13, 13). Write all five pieces before computing.",
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sana's problem: \"Find the total surface area of a closed cylinder with radius 3 cm and height 7 cm.\" Sana writes: lateral area = 3.14 x 3 x 7 = 65.94 cm2, and continues from there. Find Sana's mistake and write the correct total surface area.",
    answer: "188.4 cm2", accept: ["188.4 cm²", "Sana used πr as the rectangle's length; the unrolled lateral surface has length equal to the CIRCUMFERENCE, 2πr. Correct lateral: 2 x 3.14 x 3 x 7 = 131.88 cm2. Correct total: 131.88 + 2 x (3.14 x 9) = 131.88 + 56.52 = 188.4 cm2."],
    hints: [
      "Sana's rectangle length was 3.14 x 3. What distance around the base SHOULD the length be?",
      "The full circumference is 2 x 3.14 x 3 = 18.84; her 9.42 is half of it. Rebuild the lateral area, then add both bases (3.14 x 9 each).",
      "Lateral 131.88 + bases 56.52 - add them for the total.",
    ],
    wrongFeedback:
      "π x 3 = 9.42 is only HALF the trip around the base circle - Sana's rectangle would wrap the can only halfway. The label must go all the way around: length 2πr = 18.84, and 18.84 x 7 = 131.88. Her error then flowed into the total.",
    visual: {
      kind: "polygons",
      shapes: [{ preset: "rectangle", w: 19, h: 7, sideLabels: ["?", "7 cm", "?", "7 cm"], label: "the lateral surface, unrolled" }],
      caption: "The lateral rectangle Sana needed. Its width is the height, 7 cm. Its length — the ? — must be one FULL trip around the base circle of radius 3 cm. Sana's length, 3.14 × 3 = 9.42 cm, is only half that trip — her rectangle would wrap the can halfway. Rebuild the lateral area, then add both bases.",
    },
  },
  {
    n: 9, type: "short",
    question: "A net of a cube is made of 6 squares, each with side length 2.5 cm. Find the cube's surface area.",
    answer: "37.5 cm2", accept: ["37.5 cm²", "37.5"],
    hints: [
      "One face first: what is the area of one 2.5 cm square?",
      "The net has six identical faces.",
      "6 x 6.25 - multiply.",
    ],
    wrongFeedback:
      "Each face: 2.5 x 2.5 = 6.25 cm2. Six faces: 6 x 6.25. Decimal faces are fine - multiply carefully.",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "square",
          sideLabels: ["2.5 cm", "2.5 cm", "2.5 cm", "2.5 cm"],
          areaLabel: "?",
          label: "one square of the net",
        },
      ],
      caption: "One face from the net: a 2.5 cm square, area ?. The net holds six identical faces — decimal faces are fine; multiply carefully.",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A lidless storage box measures 5 cm by 4 cm at the base and is 3 cm tall. Cardboard is needed for the base and the four walls only (there is no lid). How much cardboard is needed?",
    answer: "74 cm2", accept: ["74 cm²", "74"],
    hints: [
      "Count the cardboard pieces the problem actually wants: is the top face in or out?",
      "Base 5 x 4; walls: the 5-cm walls are 5 x 3 (a pair), the 4-cm walls are 4 x 3 (a pair). No lid.",
      "20 + 30 + 24 - add them.",
    ],
    wrongFeedback:
      "Census with the lid removed: base 5 x 4 = 20; two walls 5 x 3 = 15 each (30); two walls 4 x 3 = 12 each (24). 20 + 30 + 24 = 74. A full closed-box answer (94) buys a lid the box does not have.",
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 5, h: 4, sideLabels: ["5 cm", "4 cm", "5 cm", "4 cm"], label: "the base" },
        { preset: "rectangle", w: 5, h: 3, sideLabels: ["5 cm", "3 cm", "5 cm", "3 cm"], label: "a long wall — there are 2" },
        { preset: "rectangle", w: 4, h: 3, sideLabels: ["4 cm", "3 cm", "4 cm", "3 cm"], label: "a short wall — there are 2" },
      ],
      caption: "The cardboard census, drawn as separate pieces: the base and the four walls — two long (5 × 3) and two short (4 × 3). Notice what is NOT drawn: the lid. A closed-box figure would buy cardboard this box does not have.",
    },
  },
];
