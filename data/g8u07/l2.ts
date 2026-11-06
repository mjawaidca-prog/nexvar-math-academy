// Lesson G8U07 L2 - transcribed from curriculum/content/G8U07-similarity.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G8U07L2_GOAL =
  "I can turn a length scale factor into an area scale factor by squaring, and go back with a square root.";

export const G8U07L2_VOCAB = [
  { term: "Linear scale factor", def: "the Lesson L1 scale factor k: it multiplies LENGTHS." },
  { term: "Area scale factor", def: "the multiplier for AREAS of similar figures: it equals k^2, the square of the linear scale factor." },
  { term: "Corresponding areas", def: "the areas of two similar figures matched to each other, just as corresponding lengths are matched." },
];

export const G8U07L2_TEACHING = {
  workedExample:
    "A square has side 3 cm, so its area is 9 cm2. It is enlarged with linear scale factor k = 2. Step 1 (lengths): new side = 3 x 2 = 6 cm. Step 2 (areas, directly): new area = 6 x 6 = 36 cm2. Step 3 (the pattern): 36 / 9 = 4, and 4 = 2^2. The area multiplier is the SQUARE of the length multiplier - because area is built from two lengths, and each one took the factor k. Say it plainly: lengths scale by k; areas scale by k^2. Doubling a figure's lengths quadruples the material needed to cover it.",
  selfExplanation: {
    prompt: "The area multiplier is k^2, not 2k, because...",
    choices: [
      "Area is length x length, and both lengths are multiplied by k, giving k x k = k^2",
      "The scale factor is applied twice because there are two sides to multiply together, so you double it: 2k",
    ],
    answer: "Area is length x length, and both lengths are multiplied by k, giving k x k = k^2",
  },
  paired: "With k = 3, an original area of 5 cm2 becomes what? -> Area scale factor 3^2 = 9; 5 x 9 = 45 cm2.",
  faded:
    "\"A reduction has k = 1/2. Area scale factor = (1/2)^2 = ______. An original area of 48 cm2 becomes 48 x ______ = ______ cm2.\" -> 1/4; 1/4; 12 cm2",
  visuals: {
    workedExample: {
      kind: "polygons",
      sharedScale: true,
      shapes: [
        { preset: "square", w: 3, h: 3, sideLabels: ["3 cm", null, null, null], areaLabel: "9 cm²", label: "original" },
        { preset: "square", w: 6, h: 6, sideLabels: ["6 cm", null, null, null], areaLabel: "36 cm²", label: "enlarged, k = 2" },
      ],
      caption: "Lengths took k = 2 — but covering takes k²: the area multiplied by 4, not by 2. Area is built from two lengths, and each one took the factor.",
    } satisfies VisualSpec,
  },
};

export const G8U07L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "The linear scale factor between two similar figures is 5. What is the area scale factor?",
    answer: "25", accept: ["5^2 = 25"],
    hints: [
      "What operation turns a linear factor into an area factor?",
      "Compute 5 x 5.",
      "Area scale factor 25.",
    ],
    wrongFeedback:
      "Areas never take the linear factor directly. Square it - the area multiplier counts the factor once for each dimension.",
  },
  {
    n: 2, type: "short",
    question: "An original figure has area 14 cm2. It is enlarged with linear scale factor 3. Find the image area.",
    answer: "126 cm2", accept: ["126 cm²", "14 x 3^2 = 14 x 9 = 126 cm2"],
    hints: [
      "What is the area scale factor for k = 3?",
      "9. Now scale the area: 14 x 9.",
      "126 cm2.",
    ],
    wrongFeedback:
      "14 x 3 = 42 is the classic error - it treats area like a length. Square the 3 first, then multiply.",
  },
  {
    n: 3, type: "mc",
    question: "Two similar figures have areas 8 cm2 and 72 cm2. The linear scale factor (larger / smaller) is:",
    choices: ["9", "3", "64", "8"], answer: "3",
    hints: [
      "First divide the areas: 72 / 8 = ?",
      "That 9 is the AREA factor. Undo the square: sqrt(9) = ?",
      "Linear scale factor 3.",
    ],
    wrongFeedback:
      "9 is the area scale factor (72 / 8) reported too early - the question asks for the LINEAR factor, one square root later. 64 and 8 come from subtracting or copying numbers.",
  },
  {
    n: 4, type: "short",
    question: "A photograph is reduced with linear scale factor 1/3. Its original area is 90 cm2. Find the area of the reduced photo.",
    answer: "10 cm2", accept: ["10 cm²", "Area scale factor (1/3)^2 = 1/9; 90 x 1/9 = 10 cm2"],
    hints: [
      "Square the linear factor: (1/3) x (1/3) = ?",
      "1/9. Multiply the area by it.",
      "90 x 1/9 = 10 cm2.",
    ],
    wrongFeedback:
      "Fractions square like anything else: (1/3)^2 = 1/9, not 1/3 and not 2/3. A reduction shrinks area much faster than it shrinks lengths.",
  },
  {
    n: 5, type: "short",
    question: "Two similar rectangles have areas 20 cm2 and 180 cm2. Find the area scale factor and the linear scale factor (larger / smaller).",
    answer: "Area scale factor 9; linear scale factor 3", accept: ["Area scale factor = 180 / 20 = 9; linear scale factor = sqrt(9) = 3"],
    hints: [
      "Areas first: 180 / 20 = ?",
      "That is the area factor. What undoes a square?",
      "Area factor 9; linear factor 3.",
    ],
    wrongFeedback:
      "Stopping at 9 answers only half the question. \"Linear\" is the signal to take the square root before reporting.",
  },
  {
    n: 6, type: "mc",
    question: "With linear scale factor 4, a length of 2.5 cm and an area of 6 cm2 become:",
    choices: ["10 cm and 24 cm2", "10 cm and 96 cm2", "6.5 cm and 24 cm2", "40 cm and 96 cm2"], answer: "10 cm and 96 cm2",
    hints: [
      "Treat the length first: 2.5 x 4 = ?",
      "Now the area - by what multiplier?",
      "Length 10 cm; area 6 x 16 = 96 cm2.",
    ],
    wrongFeedback:
      "One option multiplies the area by 4 (the length treatment), and another adds. Lengths take k once (2.5 x 4 = 10); areas take k^2 = 16 (6 x 16 = 96).",
  },
  {
    n: 7, type: "short",
    question: "A tile pattern is enlarged with linear scale factor 2.5. The original pattern covers 8 cm2. What area does the enlargement cover?",
    answer: "50 cm2", accept: ["50 cm²", "2.5^2 = 6.25; 8 x 6.25 = 50 cm2"],
    hints: [
      "Square the linear factor: 2.5 x 2.5 = ?",
      "6.25 is the area multiplier.",
      "8 x 6.25 = 50 cm2.",
    ],
    wrongFeedback:
      "2.5^2 is 6.25, not 5 (that is 2 x 2.5) and not 12.5. Square first, then multiply the area.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sana enlarges a drawing with linear scale factor 3 and announces: \"The area grows from 10 cm2 to 30 cm2, because the area scales by the scale factor too.\" Find Sana's mistake and give the correct image area.",
    answer: "90 cm2 - Sana scaled the area by k instead of k^2", accept: ["Sana scaled the area by k instead of k^2. Areas scale by 3^2 = 9, so the correct image area is 10 x 9 = 90 cm2. (Her 30 cm2 is what a LENGTH of 10 cm would become - she gave the area the length treatment.)", "90 cm2"],
    hints: [
      "Which multiplier does the curriculum assign to areas: k or k^2?",
      "For k = 3, that multiplier is 9. Apply it to 10 cm2.",
      "Mistake: used k. Correct area: 90 cm2.",
    ],
    wrongFeedback:
      "Before judging, compute both candidates: 10 x 3 and 10 x 3^2. The definition - area factor = square of the linear factor - decides between them.",
  },
  {
    n: 9, type: "short",
    question: "A model village square has area 45 cm2 on a model built with linear scale factor 1/50 (model / real). Find the area of the real village square, in cm2 and then in m2. (1 m2 = 10,000 cm2)",
    answer: "112,500 cm2 = 11.25 m2", accept: ["112500 cm2 = 11.25 m2", "Area scale factor (model / real) = (1/50)^2 = 1/2500, so the real area is 45 x 2500 = 112,500 cm2 = 11.25 m2"],
    hints: [
      "Square the length factor: (1/50)^2 = 1/2500 - the model's area is 1/2500 of the real one.",
      "Real area = 45 x 2500 = ?",
      "112,500 cm2; / 10,000 -> 11.25 m2.",
    ],
    wrongFeedback:
      "Two traps live here: scaling the area by 50 (linear thinking), and forgetting the trip is inverted - the real square is BIGGER, so real = model x 2500, not / 2500. Convert at the end: 1 m2 = 10,000 cm2.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Two similar triangles have areas 15 cm2 (small) and 60 cm2 (large). A side of the small triangle is 7 cm. Find the corresponding side of the large triangle.",
    answer: "14 cm", accept: ["Area scale factor = 60 / 15 = 4; linear scale factor = sqrt(4) = 2; corresponding side = 7 x 2 = 14 cm"],
    visual: {
      kind: "triangle",
      angles: [50, 60, 70],
      sideLabels: ["7 cm", null, null],
      areaLabel: "15 cm²",
      label: "small triangle",
      second: {
        angles: [50, 60, 70],
        sideLabels: ["?", null, null],
        areaLabel: "60 cm²",
        label: "large triangle",
      },
      caption: "Areas 15 → 60 is a factor of 4 — that is k². Lengths took only k, so the 7 cm side's partner is waiting to be found.",
    },
    hints: [
      "What do the areas give you directly? 60 / 15 = ?",
      "Undo the square to get the linear factor: sqrt(4) = 2.",
      "7 x 2 = 14 cm.",
    ],
    wrongFeedback:
      "The 7 cm cannot be scaled until the LINEAR factor exists - and the areas only hand you its square. Divide areas, take the square root, then multiply the side.",
  },
];
