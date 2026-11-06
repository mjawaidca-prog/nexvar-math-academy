// Lesson G8U07 L4 - transcribed from curriculum/content/G8U07-similarity.md
import type { PracticeItem } from "../u04";

export const G8U07L4_GOAL =
  "I can choose the right similarity tool for a problem: scale factor, k^2 for areas, dilations, or map scales.";

export const G8U07L4_VOCAB = [
  { term: "Scale drawing", def: "a drawing made with a scale factor: maps, blueprints, models and plans. Every length on it is the real length times the same k." },
  { term: "Scale", def: "the scale factor written for a drawing, often as a ratio (1 : 30) or a correspondence (1 cm : 5 km, where units do the converting)." },
];

export const G8U07L4_TEACHING = {
  workedExample:
    "A floor plan is drawn with k = 1/40 (plan / real). A room is 6 cm long on the plan and its floor area on the plan is 15 cm2. Question 1 (a length): real length = 6 / (1/40) = 6 x 40 = 240 cm = 2.4 m. Question 2 (an area): the area factor is (1/40)^2 = 1/1600, so the real floor area is 15 x 1600 = 24,000 cm2 = 2.4 m2. Say it plainly: the SAME k serves both questions, but lengths travel by k and areas by k^2 - naming which kind of quantity you hold is the first move of every problem in this unit.",
  selfExplanation: {
    prompt: "The area question needed 1600 where the length question needed 40 because...",
    choices: [
      "Area is built from two lengths, so the factor is applied twice: 40^2 = 1600",
      "The real floor is measured in metres, and converting cm2 to m2 is what makes the number bigger",
    ],
    answer: "Area is built from two lengths, so the factor is applied twice: 40^2 = 1600",
  },
  paired: "With k = 2 (image / original), an original length of 9 cm and an original area of 20 cm2 become what? -> Length 18 cm; area 20 x 2^2 = 80 cm2.",
  faded:
    "\"k = 0.5. A length of 30 cm becomes ______ cm. An area of 30 cm2 becomes ______ cm2.\" -> 15 cm; 30 x 0.25 = 7.5 cm2",
};

export const G8U07L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "An original length is 9 cm; its image is 6 cm. Find the scale factor and state whether the change is an enlargement or a reduction.",
    answer: "k = 2/3 - a reduction", accept: ["2/3, reduction", "k = 6 / 9 = 2/3 - a reduction"],
    hints: [
      "Which length is the image? Divide in the direction image / original.",
      "6 / 9 simplifies to 2/3.",
      "k = 2/3 < 1 - reduction.",
    ],
    wrongFeedback:
      "Image / original, then read the size of the answer: a factor under 1 cannot be an enlargement, whatever the figures look like.",
  },
  {
    n: 2, type: "mc",
    question: "Rectangles 8 x 14 and 12 x 21 are:",
    choices: ["Similar, with scale factor 1.5 (second / first)", "Similar, with scale factor 2/3", "Not similar", "Similar only if one is rotated"], answer: "Similar, with scale factor 1.5 (second / first)",
    visual: {
      kind: "polygons",
      sharedScale: true,
      shapes: [
        { preset: "rectangle", w: 8, h: 14, sideLabels: ["8 cm", "14 cm", null, null] },
        { preset: "rectangle", w: 12, h: 21, sideLabels: ["12 cm", "21 cm", null, null] },
      ],
      caption: "Test both pairs before you decide: 12 ÷ 8 and 21 ÷ 14.",
    },
    hints: [
      "Longer:shorter for each rectangle.",
      "1.75 and 1.75 - equal, so similar. Find k from a matching pair.",
      "k = 1.5 - similar, with scale factor 1.5.",
    ],
    wrongFeedback:
      "Run the ratio test: 14 / 8 = 1.75 and 21 / 12 = 1.75 - the ratios agree, so they are similar; then k (second / first) = 12 / 8 = 1.5, not its reciprocal. Rotation is irrelevant to the test.",
  },
  {
    n: 3, type: "short",
    question: "A figure with area 4.5 cm2 is enlarged with linear scale factor 6. Find the image area.",
    answer: "162 cm2", accept: ["162 cm²", "4.5 x 6^2 = 4.5 x 36 = 162 cm2"],
    hints: [
      "What multiplier do areas take when k = 6?",
      "36. Multiply 4.5 by it.",
      "162 cm2.",
    ],
    wrongFeedback:
      "Square first: 6^2 = 36. Then 4.5 x 36 - not 4.5 x 6 (that gives the length treatment, 27).",
  },
  {
    n: 4, type: "short",
    question: "Dilate the point (7, -3) about the origin with k = 2. Write the image.",
    answer: "(14, -6)",
    hints: [
      "Rule for k = 2: (x, y) -> (2x, 2y).",
      "7 x 2 = 14; -3 x 2 = -6.",
      "(14, -6).",
    ],
    wrongFeedback:
      "Multiply BOTH coordinates by 2 - the negative y keeps its sign: -3 x 2 = -6. Dilations never flip signs.",
  },
  {
    n: 5, type: "mc",
    question: "Two similar figures have areas 25 cm2 and 100 cm2. The linear scale factor (small -> large) is:",
    choices: ["4", "2", "1/4", "75"], answer: "2",
    hints: [
      "Divide the areas: 100 / 25 = ?",
      "That 4 is the area factor. Undo the square.",
      "sqrt(4) = 2.",
    ],
    wrongFeedback:
      "4 is the AREA factor (100 / 25) with the journey unfinished; 1/4 reverses the direction; 75 subtracts. Lengths need the square root of the area factor.",
  },
  {
    n: 6, type: "short",
    question: "On a blueprint with scale factor 1/40 (blueprint / real), a room measures 5 cm long. Find the real length of the room, in cm and in m.",
    answer: "200 cm = 2 m", accept: ["Real length = 5 x 40 = 200 cm = 2 m"],
    hints: [
      "Which is larger, the blueprint length or the real length?",
      "Undo k = 1/40 by multiplying by 40.",
      "200 cm = 2 m.",
    ],
    wrongFeedback:
      "The blueprint is the IMAGE and it is smaller: real = blueprint / (1/40) = blueprint x 40. Dividing 5 by 40 shrinks the room twice.",
  },
  {
    n: 7, type: "short",
    question: "Triangle A(1, 1), B(4, 1), C(1, 3) is dilated about the origin with k = 3. List the three image vertices in the same order.",
    answer: "A'(3, 3), B'(12, 3), C'(3, 9)",
    visual: {
      kind: "graph",
      xRange: [0, 13],
      yRange: [0, 10],
      polygons: [
        { points: [[1, 1], [4, 1], [1, 3]], tone: "a" },
        { points: [[3, 3], [12, 3], [3, 9]], tone: "b" },
      ],
      rays: [{ to: [3, 3] }, { to: [12, 3] }, { to: [3, 9] }],
      caption: "Multiply, don't add: (4, 1) → (12, 3), never (7, 4).",
    },
    hints: [
      "Rule: (x, y) -> (3x, 3y).",
      "A: (3, 3). B: (12, 3). C: (3, 9).",
      "A'(3, 3), B'(12, 3), C'(3, 9).",
    ],
    wrongFeedback:
      "One rule for every vertex - multiply both coordinates by 3. Check C: (1, 3) -> (3, 9), not (3, 3).",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A student declares rectangles 6 cm x 4 cm and 9 cm x 5 cm similar, arguing: \"9 / 6 = 1.5 and 5 / 4 = 1.25. Both ratios are more than 1, so both sides grew - the rectangles are similar.\" Find the mistake and give the correct conclusion.",
    answer: "Not similar - the ratios 1.5 and 1.25 are not equal", accept: ["Similarity requires the SAME ratio for every corresponding pair, not merely ratios above 1. Here 1.5 is not equal to 1.25, so the rectangles are NOT similar - one direction was stretched more than the other, changing the shape."],
    hints: [
      "What must be true of the two ratios for similarity?",
      "Set 1.5 beside 1.25: equal or not?",
      "Not equal - not similar; the student's \"both > 1\" test is invalid.",
    ],
    wrongFeedback:
      "Compare the two ratios with each other, not each with 1. \"Both grew\" describes many non-similar pairs; equal multipliers is the only test.",
  },
  {
    n: 9, type: "short",
    question: "A map has scale 1 cm : 2 km. (a) Two towns are 7.5 cm apart on the map. How far apart are they in reality? (b) A lake covers 2 cm2 on the map. What is its real area, in km2?",
    answer: "(a) 15 km (b) 8 km2", accept: ["(a) 7.5 x 2 = 15 km. (b) Areas scale by 2^2 = 4 km2 per cm2, so 2 x 4 = 8 km2."],
    hints: [
      "For (a), multiply the map distance by 2 km per cm.",
      "For (b), what is the area factor per cm2? Square the 2.",
      "(a) 15 km; (b) 8 km2.",
    ],
    wrongFeedback:
      "Part (b) is the trap: the answer is not 2 x 2 = 4 km2. The per-centimetre factor squares for areas, units and all.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Two similar posters: the small poster has area 200 cm2 and width 10 cm. The large poster's width is 15 cm. Find the area of the large poster.",
    answer: "450 cm2", accept: ["450 cm²", "Linear scale factor = 15 / 10 = 1.5; area scale factor = 1.5^2 = 2.25; large area = 200 x 2.25 = 450 cm2"],
    hints: [
      "The widths give k: 15 / 10 = ?",
      "Square it for the area multiplier: 1.5^2 = 2.25.",
      "200 x 2.25 = 450 cm2.",
    ],
    wrongFeedback:
      "The widths - lengths, not areas - set the journey: divide them for k, square for the area factor, then scale the small area. Skipping the square gives 300 cm2, the classic half-finished answer.",
  },
];
