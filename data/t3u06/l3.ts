// Lesson T3U06 L3 - transcribed from curriculum/content/T3U06-similarity.md (Lesson L3)
import type { PracticeItem } from "../u04";
import type { T3U06LessonData } from "./index";

export const T3U06L3_GOAL =
  "I can run the full similarity toolkit on mixed problems - angle sums of convex polygons, regular polygons, enlargements and reductions in both directions, and written justifications - and defend each verdict with both representations.";

export const T3U06L3_VOCAB = [
  { term: "Interior angle", def: "the angle inside a convex polygon at one vertex; for n sides the interior angles always sum to (n - 2) x 180°." },
  { term: "Regular polygon", def: "a convex polygon with all sides equal and all angles equal; any two regular polygons with the same number of sides are similar." },
  { term: "Reduction", def: "a similar copy with scale factor less than 1 (the copy is smaller); enlargements have scale factor greater than 1." },
  { term: "Justification", def: "a verdict plus the evidence: the matching angle list and the agreeing (or disagreeing) ratios, stated in words." },
];

export const T3U06L3_TEACHING: T3U06LessonData["teaching"] = {
  workedExample:
    "Find the interior angle of a regular hexagon, then decide: is a regular hexagon with side 3 cm similar to one with side 7 cm? Step 1 (sum): (6 - 2) x 180° = 720° for any convex hexagon. Step 2 (regular -> equal shares): 720 / 6 = 120° per angle. Step 3 (verdict): both hexagons have all angles 120° (ANGLE list matches), and their sides give one ratio, 3/7 (RATIO table trivially agrees - every side of one is 3, every side of the other is 7). Similar - this is why ALL regular polygons with the same side-count are similar, whatever their size.",
  selfExplanation: {
    prompt: "Any two regular octagons are similar because...",
    choices: [
      "They have the same area ratio as their side ratio",
      "Their angles are all equal (135°) and their sides are automatically in one ratio",
      "Because all octagons have the same side length",
    ],
    answer: "Their angles are all equal (135°) and their sides are automatically in one ratio",
  },
  paired: "Interior angle of a regular pentagon? -> 108° ((5 - 2) x 180 = 540; 540 / 5)",
  faded:
    "\"A regular quadrilateral (a square) has angle sum ___ and each angle ___.\" -> 360°; 90°",
  visuals: {
    workedExample: {
      kind: "polygons", sharedScale: true,
      shapes: [
        { preset: "regularHexagon", w: 3, sideLabels: ["3 cm", "3 cm", "3 cm", "3 cm", "3 cm", "3 cm"], angleLabels: ["120°", "120°", "120°", "120°", "120°", "120°"], label: "Hexagon 1" },
        { preset: "regularHexagon", w: 7, sideLabels: ["7 cm", "7 cm", "7 cm", "7 cm", "7 cm", "7 cm"], angleLabels: ["120°", "120°", "120°", "120°", "120°", "120°"], label: "Hexagon 2" },
      ],
      caption:
        "Two regular hexagons drawn at their true relative sizes, one with every side 3 centimetres and the other with every side 7 centimetres. The worked example first finds that each interior angle of a regular hexagon is 120 degrees, and every angle of both hexagons is labelled 120 degrees — the angle lists match, and the sides give one single ratio, 3 over 7.",
    },
    paired: {
      kind: "polygons",
      shapes: [
        { preset: "regularPentagon", angleLabels: ["108°", "108°", "108°", "108°", "108°"], label: "a regular pentagon" },
      ],
      caption:
        "A regular pentagon with each of its five interior angles labelled 108 degrees. The angle sum of a pentagon is 540 degrees, and 'regular' means that sum is shared equally among the five angles: 540 divided by 5 is 108 degrees each.",
    },
  },
};

export const T3U06L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find the measure of one interior angle of a regular nonagon (9 sides).",
    answer: "140°", accept: ["140 degrees", "140"],
    hints: [
      "Angle sum first: (n - 2) x 180° for n = 9.",
      "\"Regular\" means the sum is shared equally.",
      "1260 / 9 = 140°.",
    ],
    wrongFeedback:
      "Sum first: (9 - 2) x 180° = 1260° for any nonagon. 'Regular' shares that sum equally among the 9 angles: 1260 / 9 = 140°.",
    visual: {
      kind: "polygons",
      shapes: [
        // points override the preset geometry (§3.5 escape hatch): a regular
        // nonagon — no nonagon preset exists — vertices computed exactly.
        { preset: "regularOctagon", points: [[5, 0], [8.21, 1.17], [9.92, 4.13], [9.33, 7.5], [6.71, 9.7], [3.29, 9.7], [0.67, 7.5], [0.08, 4.13], [1.79, 1.17]], angleLabels: ["?", null, null, null, null, null, null, null, null], label: "a regular nonagon" },
      ],
      caption:
        "A regular nonagon. One interior angle is marked with a question mark — but 'regular' means all nine interior angles are equal, so that one mark stands for every corner. Find the angle sum for a nonagon first, then share it equally.",
    },
  },
  {
    n: 2, type: "short",
    question: "Triangle T1 has angles 55°, 65°, 60°. Triangle T2 has angles 55°, 60°, 65°. Are they similar?",
    answer: "Yes", accept: ["Yes - the angle SETS are identical {55, 60, 65}; order around the triangle doesn't matter, so all corresponding angles can be matched", "Yes, the angle sets match"],
    hints: [
      "Compare the angle lists as sets, not in written order.",
      "Both sum to 180 and contain the same three values.",
      "Sets match -> angles match -> similar (side ratios then automatically agree).",
    ],
    wrongFeedback:
      "Compare the angle lists as SETS: both are {55°, 60°, 65°} - the written order does not matter. All corresponding angles can be matched, so the triangles are similar.",
    visual: {
      kind: "triangle", angles: [55, 65, 60], sideLabels: [null, null, null],
      angleLabels: ["55°", "65°", "60°"], label: "Triangle T1",
      second: {
        angles: [55, 60, 65], sideLabels: [null, null, null],
        angleLabels: ["55°", "60°", "65°"], label: "Triangle T2",
      },
      caption:
        "The two triangles with every angle labelled. Triangle T1 has angles 55 degrees, 65 degrees and 60 degrees; triangle T2 has angles 55 degrees, 60 degrees and 65 degrees. No sides are given. Compare the two lists as sets of three values, not in the order they happen to be written.",
    },
  },
  {
    n: 3, type: "mc",
    question: "Which statement correctly explains why two given polygons are NOT similar?",
    choices: ["Their corresponding angles are equal and their corresponding sides are proportional", "One pair of corresponding sides has ratio 1/2, but another pair has ratio 1/3", "Both polygons are convex", "Both polygons have five sides"], answer: "One pair of corresponding sides has ratio 1/2, but another pair has ratio 1/3",
    hints: [
      "Similarity breaks when ONE ratio disagrees with the others.",
      "The first option describes similar polygons; convexity and side-count are irrelevant features.",
      "The failing ratio table is the explanation.",
    ],
    wrongFeedback:
      "Similarity fails the moment ONE ratio disagrees with another: 1/2 against 1/3 means no single scale factor exists. (The first option describes similar polygons; convexity and side-count are not conditions.)",
  },
  {
    n: 4, type: "short",
    question: "A triangular road sign has base 40 cm and height 30 cm. A larger version of the same sign (similar) has base 100 cm. What is its height?",
    answer: "75 cm",
    hints: [
      "Bases correspond to bases - the scale factor comes from them.",
      "Every length takes that factor, including the height.",
      "SF = 100/40 = 2.5; 30 x 2.5 = 75 cm.",
    ],
    wrongFeedback:
      "Bases correspond to bases: SF = 100/40 = 2.5. The height takes the same factor: 30 x 2.5 = 75 cm.",
    visual: {
      kind: "polygons", sharedScale: true,
      shapes: [
        { preset: "isoscelesTriangle", w: 40, h: 30, sideLabels: [null, "40 cm", null], dashedHeight: { label: "30 cm" }, label: "the small sign" },
        { preset: "isoscelesTriangle", w: 100, h: 75, sideLabels: [null, "100 cm", null], dashedHeight: { label: "?" }, label: "the large sign" },
      ],
      caption:
        "The two road signs, drawn at their true relative sizes. The small sign has a base of 40 centimetres and a height of 30 centimetres, shown by the dashed line. The larger sign is similar, with a base of 100 centimetres; its height, the dashed line on the second sign, is marked with a question mark.",
    },
  },
  {
    n: 5, type: "short",
    question: "The scale factor from a large polygon to its smaller similar copy is 1/4. A side of the large polygon is 36 cm. How long is the corresponding side of the small copy?",
    answer: "9 cm",
    hints: [
      "Direction check: large -> small with factor 1/4 means multiply by 1/4.",
      "36 x 1/4.",
      "9 cm.",
    ],
    wrongFeedback:
      "Large to small with factor 1/4 means MULTIPLY by 1/4: 36 x 1/4 = 9 cm. Dividing by 1/4 would enlarge the side - the direction check catches that.",
  },
  {
    n: 6, type: "mc",
    question: "All regular hexagons are:",
    choices: ["Never similar to each other", "Always similar to each other", "Similar only when the same size", "Congruent to each other"], answer: "Always similar to each other",
    hints: [
      "What does \"regular\" guarantee about angles and about sides?",
      "Angles all 120° in every regular hexagon; sides give a single ratio.",
      "Both conditions automatic. (Same size / congruent is a stronger claim.)",
    ],
    wrongFeedback:
      "'Regular' guarantees both conditions in every hexagon: all angles are 120°, and the sides form a single ratio whatever the size. Congruent (same size) is stronger than similar - it is not required.",
  },
  {
    n: 7, type: "short",
    question: "A drawing 12 cm by 9 cm is enlarged on a photocopier set to 150%. What are the dimensions of the copy?",
    answer: "18 cm by 13.5 cm", accept: ["18 cm x 13.5 cm"],
    hints: [
      "150% as a scale factor is what decimal?",
      "Apply it to BOTH dimensions.",
      "12 x 1.5 = 18; 9 x 1.5 = 13.5.",
    ],
    wrongFeedback:
      "150% is scale factor 1.5, applied to BOTH dimensions: 12 x 1.5 = 18 cm and 9 x 1.5 = 13.5 cm. Enlarging only one side would distort the shape - no longer similar.",
    visual: {
      kind: "polygons", sharedScale: true,
      shapes: [
        { preset: "rectangle", w: 12, h: 9, sideLabels: ["12 cm", "9 cm", "12 cm", "9 cm"], label: "the drawing" },
        { preset: "rectangle", w: 18, h: 13.5, sideLabels: ["?", "?", "?", "?"], label: "the copy" },
      ],
      caption:
        "The drawing, 12 centimetres by 9 centimetres, and its photocopy enlargement, drawn at their true relative sizes. Every side of the copy is marked with a question mark: the copier's 150 percent setting applies one scale factor to both dimensions of the original, and both new dimensions are yours to find.",
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Carla checks two rectangles, 6 cm x 4 cm and 9 cm x 7 cm. She writes: \"Similar - each side of the second is 3 cm longer than the first.\" Find Carla's error and give the correct verdict with ratios.",
    answer: "Not similar - ratios disagree (6/9 = 2/3 but 4/7 ≈ 0.571); similarity is multiplicative, not additive", accept: ["Similarity is MULTIPLICATIVE - the ratios must agree; adding the same amount to both sides is not a scale factor. Ratios: 6/9 = 2/3 (about 0.667) but 4/7 (about 0.571). They disagree, so the rectangles are NOT similar.", "Carla added instead of scaling; ratios 2/3 vs 4/7 disagree - not similar"],
    hints: [
      "What operation does a scale factor perform - add or multiply?",
      "Build the ratio table from corresponding sides.",
      "2/3 is not 4/7 -> not similar; \"+3\" is the error.",
    ],
    wrongFeedback:
      "Shapes don't stay similar by adding the same amount to every side - a 6 x 4 and a 9 x 7 have different proportions. Similarity lives in the RATIOS: one multiplier, applied to every side.",
    visual: {
      kind: "polygons", sharedScale: true,
      shapes: [
        { preset: "rectangle", w: 6, h: 4, sideLabels: ["6 cm", "4 cm", "6 cm", "4 cm"], angleLabels: ["90°", "90°", "90°", "90°"], label: "Rectangle 1" },
        { preset: "rectangle", w: 9, h: 7, sideLabels: ["9 cm", "7 cm", "9 cm", "7 cm"], angleLabels: ["90°", "90°", "90°", "90°"], label: "Rectangle 2" },
      ],
      caption:
        "Carla's two rectangles drawn at their true relative sizes: the first is 6 centimetres by 4 centimetres and the second is 9 centimetres by 7 centimetres, and every angle is 90 degrees. Carla's own claim is not drawn. Build the ratio table from these side labels — short side with short side, long side with long side — and let the ratios give the verdict.",
    },
  },
  {
    n: 9, type: "short",
    question: "Explain, in two or three sentences, why two right triangles that share an acute angle are always similar.",
    answer: "Both triangles contain a 90° angle and the shared acute angle, so two pairs of corresponding angles are equal. The third angles must also be equal (the angles of a triangle sum to 180°), so all corresponding angles match - and triangles with all angles matching have proportional corresponding sides, i.e., they are similar.", accept: ["They share a 90° angle and the acute angle, so the third angles are equal too (angle sum 180°) - all angles match, so the triangles are similar"],
    hints: [
      "Name the two angles you know match in both triangles.",
      "What forces the third pair to match?",
      "Equal angles -> proportional sides -> similar.",
    ],
    wrongFeedback:
      "Both triangles contain the 90° angle and the shared acute angle, so two pairs of angles match; the third pair must match too because each triangle's angles sum to 180°. All angles matching forces proportional sides - that is similarity.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Two rectangular windows are similar. The smaller is 0.9 m by 1.2 m. The larger window's short side is 1.35 m. (a) Find the larger window's long side. (b) A third window measures 1.8 m by 2.4 m. Is it similar to the smaller window? Show both ratios.",
    answer: "(a) 1.8 m (b) Yes - ratios agree (0.9/1.8 = 1.2/2.4 = 0.5)", accept: ["(a) 1.8 m (SF = 1.35/0.9 = 1.5; 1.2 x 1.5) (b) Yes - 0.9/1.8 = 0.5 and 1.2/2.4 = 0.5; the ratios agree (scale factor 2 from small to third)"],
    hints: [
      "Part (a): which sides correspond - short with short. Get the factor there.",
      "Part (b) needs the full table: both ratios or no verdict.",
      "(a) SF 1.5 -> 1.8 m. (b) 0.5 and 0.5 - similar.",
    ],
    wrongFeedback:
      "(a) Short sides correspond: SF = 1.35/0.9 = 1.5, so the long side is 1.2 x 1.5 = 1.8 m. (b) Show both ratios: 0.9/1.8 = 0.5 and 1.2/2.4 = 0.5 - they agree, so yes, similar.",
    visual: {
      kind: "polygons", sharedScale: true,
      shapes: [
        { preset: "rectangle", w: 1.2, h: 0.9, sideLabels: ["1.2 m", "0.9 m", "1.2 m", "0.9 m"], label: "the smaller window" },
        { preset: "rectangle", w: 1.8, h: 1.35, sideLabels: ["?", "1.35 m", "?", "1.35 m"], label: "the larger window" },
        { preset: "rectangle", w: 2.4, h: 1.8, sideLabels: ["2.4 m", "1.8 m", "2.4 m", "1.8 m"], label: "the third window" },
      ],
      caption:
        "Three rectangular windows drawn at their true relative sizes. The smaller window is 1.2 metres by 0.9 metres. The larger window's short side is 1.35 metres and its long side is marked with a question mark. The third window, 2.4 metres by 1.8 metres, is the one part (b) asks you to test against the smaller window, showing both ratios.",
    },
  },
];
