// Lesson G8U07 L1 - transcribed from curriculum/content/G8U07-similarity.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G8U07L1_GOAL =
  "I can find the scale factor between two similar figures and use it to find missing lengths.";

export const G8U07L1_VOCAB = [
  { term: "Similar", def: "same shape, possibly different size. Every corresponding length is multiplied by the same number, and every corresponding angle is equal." },
  { term: "Scale factor (k)", def: "the multiplier from original to image: k = image length / corresponding original length, in the same units." },
  { term: "Corresponding lengths", def: "lengths in the same relative position on the two figures: the width of the original matches the width of the image, and so on." },
  { term: "Enlargement / reduction", def: "an enlargement has k > 1; a reduction has 0 < k < 1; k = 1 keeps the size (the figures are congruent)." },
];

export const G8U07L1_TEACHING = {
  workedExample:
    "A photo 10 cm wide x 15 cm tall is enlarged to 14 cm wide x 21 cm tall. Find the scale factor and confirm the figures are similar. Step 1 (one pair): k = image / original = 14 / 10 = 1.4. Step 2 (check the other pair): 21 / 15 = 1.4. Same multiplier - the enlargement is honest. Step 3 (name it): k = 1.4 > 1, so this is an enlargement, and the two photos are similar. Step 4 (apply it): a detail 5 cm long in the original is 5 x 1.4 = 7 cm in the enlargement. Say it plainly: the scale factor is ONE number that must work for EVERY corresponding length. If two pairs give two different ratios, the figures are not similar - full stop.",
  selfExplanation: {
    prompt: "Both side pairs had to be checked because...",
    choices: [
      "Similarity means one multiplier for the whole figure, so a single pair could hide a stretch",
      "One matching pair is enough to prove two figures are similar",
    ],
    answer: "Similarity means one multiplier for the whole figure, so a single pair could hide a stretch",
  },
  paired: "An original segment is 8 cm; its image is 12 cm. Find k and name the change. -> k = 12 / 8 = 1.5 - an enlargement.",
  faded:
    "\"With k = 0.75, an original length of 20 cm becomes 20 x 0.75 = ______ cm.\" -> 15 cm (and k < 1, so it is a reduction).",
  visuals: {
    workedExample: {
      kind: "polygons",
      sharedScale: true,
      shapes: [
        { preset: "rectangle", w: 10, h: 15, sideLabels: ["10 cm", "15 cm", null, null], label: "original photo" },
        { preset: "rectangle", w: 14, h: 21, sideLabels: ["14 cm", "21 cm", null, null], label: "enlargement" },
      ],
      caption: "Check BOTH pairs: 14 ÷ 10 = 1.4 and 21 ÷ 15 = 1.4. One multiplier for every corresponding length — that is what makes the figures similar.",
    } satisfies VisualSpec,
  },
};

export const G8U07L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "An original segment is 6 cm long; its image is 15 cm long. Find the scale factor and state whether it is an enlargement or a reduction.",
    answer: "k = 2.5 - an enlargement", accept: ["2.5, enlargement", "k = 15 / 6 = 2.5 - an enlargement"],
    hints: [
      "Which length is the image, and what division does the definition demand?",
      "k = 15 / 6.",
      "k = 2.5 > 1 - enlargement.",
    ],
    wrongFeedback:
      "k is defined as image length / original length: 15 / 6 = 2.5. An answer of 0.4 has divided the other way - 6 / 15 answers the reverse question (original / image), not this one.",
  },
  {
    n: 2, type: "mc",
    question: "A scale factor of 0.4 produces:",
    choices: ["An enlargement", "A reduction", "The same size", "A shape with different proportions"], answer: "A reduction",
    hints: [
      "What does multiplying a length by 0.4 do to it?",
      "0 < 0.4 < 1 fits which named case?",
      "0.4 is between 0 and 1 - a reduction.",
    ],
    wrongFeedback:
      "k multiplies every length by 0.4 - lengths shrink, so it is a reduction. A shape with different proportions is impossible for a true scale factor: one multiplier preserves proportions.",
  },
  {
    n: 3, type: "short",
    question: "A rectangle 4 cm by 9 cm is scaled by k = 3. Give the image dimensions.",
    answer: "12 cm by 27 cm",
    hints: [
      "How many lengths does a rectangle hand you here, and what happens to each?",
      "4 x 3 and 9 x 3.",
      "12 cm by 27 cm.",
    ],
    wrongFeedback:
      "EVERY length takes the multiplier - both the 4 and the 9. Scaling only the long side is a stretch, not a similarity scaling.",
  },
  {
    n: 4, type: "short",
    question: "Rectangles measure 6 cm x 10 cm and 9 cm x 15 cm. Decide whether they are similar, and give the scale factor (second / first).",
    answer: "Similar - k = 1.5", accept: ["Similar - longer:shorter is 10/6 = 5/3 and 15/9 = 5/3; k = 9 / 6 = 1.5 (check: 15 / 10 = 1.5)", "Similar, k = 1.5"],
    visual: {
      kind: "polygons",
      sharedScale: true,
      shapes: [
        { preset: "rectangle", w: 6, h: 10, sideLabels: ["6 cm", "10 cm", null, null] },
        { preset: "rectangle", w: 9, h: 15, sideLabels: ["9 cm", "15 cm", null, null] },
      ],
      caption: "Two pairs to test: 9 ÷ 6 and 15 ÷ 10. Similar only if both give the same k.",
    },
    hints: [
      "For rectangles, which single ratio decides similarity?",
      "Compute 10 / 6 and 15 / 9 as fractions.",
      "Both are 5/3 - similar, with k = 1.5.",
    ],
    wrongFeedback:
      "\"Both grew\" is not the test. Similarity is decided by equal ratios - run the ratio test before concluding.",
  },
  {
    n: 5, type: "mc",
    question: "Which pair of figures is similar?",
    choices: ["Squares of side 5 cm and 7 cm", "Rectangles 2 x 3 and 4 x 5", "Rectangles 3 x 6 and 2 x 5", "Rectangles 5 x 5 and 5 x 8"], answer: "Squares of side 5 cm and 7 cm",
    hints: [
      "Is there a pair whose similarity is guaranteed by shape alone?",
      "Test the rectangle pairs with longer:shorter ratios: 3/2 vs 5/4, then 6/3 vs 5/2.",
      "All squares are similar - and so are all circles, for the same reason: the shape is fixed, only the size can change. The squares pair wins.",
    ],
    wrongFeedback:
      "Rectangles 2 x 3 and 4 x 5 fail the ratio test (3/2 = 1.5 but 5/4 = 1.25); 3 x 6 and 2 x 5 fail (6/3 = 2 but 5/2 = 2.5); 5 x 5 and 5 x 8 pair a square (ratio 1) with a non-square (ratio 1.6). All squares are similar. The same shape-alone guarantee holds for circles: any two circles are similar, because a circle's shape does not depend on its radius.",
  },
  {
    n: 6, type: "short",
    question: "A real car is 4.5 m long. A scale model of it is 15 cm long. Find the scale factor (model / real) as a fraction, converting units first.",
    answer: "k = 1/30", accept: ["1/30", "k = 15 / 450 = 1/30 (the model is a 1 : 30 reduction)"],
    hints: [
      "The two lengths are in different units. Convert the real length to cm.",
      "k = 15 / 450; simplify.",
      "k = 1/30.",
    ],
    wrongFeedback:
      "Dividing 15 by 4.5 mixes centimetres with metres. Scale factor is a pure ratio - same units top and bottom, or the number is meaningless.",
  },
  {
    n: 7, type: "short",
    question: "Triangle P has sides 5 cm, 12 cm, 13 cm. Triangle Q has sides 10 cm, 24 cm, 26 cm. Find the scale factor from P to Q, and verify it against all three sides.",
    answer: "k = 2", accept: ["k = 2 - 10 / 5 = 2, 24 / 12 = 2, 26 / 13 = 2; all three pairs agree, so the triangles are similar with k = 2"],
    visual: {
      kind: "triangle",
      sides: [12, 13, 5],
      rightAngleAt: 0,
      sideLabels: ["12 cm", "13 cm", "5 cm"],
      label: "Triangle P",
      second: {
        sides: [24, 26, 10],
        sideLabels: ["24 cm", "26 cm", "10 cm"],
        label: "Triangle Q",
      },
      caption: "Side by side at true scale: Q is P stretched by the same factor on every side. Find it, then verify it three times.",
    },
    hints: [
      "Divide each Q side by the corresponding P side.",
      "Do the three quotients match?",
      "2, 2, 2 - k = 2, verified on every side.",
    ],
    wrongFeedback:
      "One pair agreeing is a promise, not a proof - the same multiplier must survive all three divisions.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "For an original of 12 cm and an image of 9 cm, Ravi computes k = 12 / 9 = 4/3 and calls the change an enlargement. Find Ravi's mistake, give the correct scale factor, and name the change correctly.",
    answer: "k = 3/4 - a reduction", accept: ["Ravi divided in the wrong order. The definition is k = image / original = 9 / 12 = 3/4 = 0.75, and since 0.75 < 1 the change is a REDUCTION. (4/3 is the scale factor of the reverse trip, from the 9 cm figure back to the 12 cm one.)", "k = 0.75, a reduction"],
    hints: [
      "Which figure is bigger - and can an enlargement have k < 1?",
      "Write the definition with these numbers: k = 9 / 12.",
      "k = 3/4 - a reduction; Ravi inverted the division.",
    ],
    wrongFeedback:
      "The image here is SMALLER than the original, so any answer naming an enlargement contradicts the picture before the arithmetic even starts. Direction first, then divide.",
  },
  {
    n: 9, type: "short",
    question: "A photograph 8 cm wide is enlarged so that its width becomes 20 cm. The original height is 11 cm. Find the scale factor and the new height.",
    answer: "k = 2.5; new height 27.5 cm", accept: ["27.5 cm", "k = 20 / 8 = 2.5; new height = 11 x 2.5 = 27.5 cm"],
    hints: [
      "Which pair of lengths is fully known? Use it for k.",
      "k = 2.5. Apply it to the height, multiplicatively.",
      "11 x 2.5 = 27.5 cm.",
    ],
    wrongFeedback:
      "Two steps: the width pair fixes k; then k - not the width increase of 12 - multiplies the height. Adding 12 to the height is the additive trap.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Rectangle A measures 7 cm by 4 cm. Rectangle B measures 21 cm by 12 cm. (a) Show that A and B are similar and give the scale factor (B / A). (b) A length of 5.5 cm is marked on rectangle A. What length does it correspond to on rectangle B?",
    answer: "(a) Similar, k = 3 (b) 16.5 cm", accept: ["(a) 21 / 7 = 3 and 12 / 4 = 3 - one multiplier, so the rectangles are similar with k = 3. (b) 5.5 x 3 = 16.5 cm."],
    visual: {
      kind: "polygons",
      sharedScale: true,
      shapes: [
        { preset: "rectangle", w: 7, h: 4, sideLabels: ["7 cm", "4 cm", null, null], label: "Rectangle A" },
        { preset: "rectangle", w: 21, h: 12, sideLabels: ["21 cm", "12 cm", null, null], label: "Rectangle B" },
      ],
      caption: "21 ÷ 7 = 3 and 12 ÷ 4 = 3 — similar, with k = 3. A 5.5 cm length on A lands three times as long on B.",
    },
    hints: [
      "Run both divisions for (a): 21 / 7 and 12 / 4.",
      "They agree on 3 - that is the licence to scale anything else.",
      "(a) similar, k = 3; (b) 5.5 x 3 = 16.5 cm.",
    ],
    wrongFeedback:
      "Part (b) has no work to do until part (a) hands it a verified k. If the two divisions in (a) disagreed, the honest answer to (b) would be \"no such length - not similar.\"",
  },
];
