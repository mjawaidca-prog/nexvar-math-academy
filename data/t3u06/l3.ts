// Lesson T3U06 L3 - transcribed from curriculum/content/T3U06-similarity.md (Lesson L3)
import type { PracticeItem } from "../u04";

export const T3U06L3_GOAL =
  "I can run the full similarity toolkit on mixed problems - angle sums of convex polygons, regular polygons, enlargements and reductions in both directions, and written justifications - and defend each verdict with both representations.";

export const T3U06L3_VOCAB = [
  { term: "Interior angle", def: "the angle inside a convex polygon at one vertex; for n sides the interior angles always sum to (n - 2) x 180°." },
  { term: "Regular polygon", def: "a convex polygon with all sides equal and all angles equal; any two regular polygons with the same number of sides are similar." },
  { term: "Reduction", def: "a similar copy with scale factor less than 1 (the copy is smaller); enlargements have scale factor greater than 1." },
  { term: "Justification", def: "a verdict plus the evidence: the matching angle list and the agreeing (or disagreeing) ratios, stated in words." },
];

export const T3U06L3_TEACHING = {
  workedExample:
    "Find the interior angle of a regular hexagon, then decide: is a regular hexagon with side 3 cm similar to one with side 7 cm? Step 1 (sum): (6 - 2) x 180° = 720° for any convex hexagon. Step 2 (regular -> equal shares): 720 / 6 = 120° per angle. Step 3 (verdict): both hexagons have all angles 120° (ANGLE list matches), and their sides give one ratio, 3/7 (RATIO table trivially agrees - every side of one is 3, every side of the other is 7). Similar - this is why ALL regular polygons with the same side-count are similar, whatever their size.",
  selfExplanation: {
    prompt: "Any two regular octagons are similar because...",
    choices: [
      "They have the same area ratio as their side ratio",
      "Their angles are all equal (135°) and their sides are automatically in one ratio",
    ],
    answer: "Their angles are all equal (135°) and their sides are automatically in one ratio",
  },
  paired: "Interior angle of a regular pentagon? -> 108° ((5 - 2) x 180 = 540; 540 / 5)",
  faded:
    "\"A regular quadrilateral (a square) has angle sum ___ and each angle ___.\" -> 360°; 90°",
};

export const T3U06L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find the measure of one interior angle of a regular hexagon.",
    answer: "120°", accept: ["120 degrees", "120"],
    hints: [
      "Angle sum first: (n - 2) x 180° for n = 6.",
      "\"Regular\" means the sum is shared equally.",
      "720 / 6 = 120°.",
    ],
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
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Carla checks two rectangles, 6 cm x 4 cm and 9 cm x 7 cm. She writes: \"Similar - each side of the second is 3 cm longer than the first.\" Find Carla's error and give the correct verdict with ratios.",
    answer: "Not similar - similarity is multiplicative, not additive", accept: ["Similarity is MULTIPLICATIVE - the ratios must agree; adding the same amount to both sides is not a scale factor. Ratios: 6/9 = 2/3 (about 0.667) but 4/7 (about 0.571). They disagree, so the rectangles are NOT similar.", "Carla added instead of scaling; ratios 2/3 vs 4/7 disagree - not similar"],
    hints: [
      "What operation does a scale factor perform - add or multiply?",
      "Build the ratio table from corresponding sides.",
      "2/3 is not 4/7 -> not similar; \"+3\" is the error.",
    ],
    wrongFeedback:
      "Shapes don't stay similar by adding the same amount to every side - a 6 x 4 and a 9 x 7 have different proportions. Similarity lives in the RATIOS: one multiplier, applied to every side.",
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
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Two rectangular windows are similar. The smaller is 0.9 m by 1.2 m. The larger window's short side is 1.35 m. (a) Find the larger window's long side. (b) A third window measures 1.8 m by 2.4 m. Is it similar to the smaller window? Show both ratios.",
    answer: "(a) 1.8 m (b) Yes", accept: ["(a) 1.8 m (SF = 1.35/0.9 = 1.5; 1.2 x 1.5) (b) Yes - 0.9/1.8 = 0.5 and 1.2/2.4 = 0.5; the ratios agree (scale factor 2 from small to third)", "(a) 1.8 m (b) Yes, ratios agree"],
    hints: [
      "Part (a): which sides correspond - short with short. Get the factor there.",
      "Part (b) needs the full table: both ratios or no verdict.",
      "(a) SF 1.5 -> 1.8 m. (b) 0.5 and 0.5 - similar.",
    ],
  },
];
