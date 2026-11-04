// Lesson G8U09 L3 - transcribed from curriculum/content/G8U09-surface-area.md
import type { PracticeItem } from "../u04";

export const G8U09L3_GOAL =
  "I can unroll a right cylinder into its net - two circles and one rectangle - and find its total surface area: the rectangle's length is the circumference of the base, and I adjust the census for open tops and given diameters.";

export const G8U09L3_VOCAB = [
  { term: "Lateral surface", def: "the curved side surface of a cylinder, not counting the two circular bases. Unrolled flat, it is a rectangle." },
  { term: "Circumference", def: "the distance around a circle: C = 2πr = πd. On the cylinder's net, the circumference becomes the LENGTH of the lateral rectangle - the label must wrap exactly once around." },
  { term: "Net of a cylinder", def: "two circles (the bases) plus one rectangle (the unrolled lateral surface), the rectangle's length equal to the circumference and its width equal to the cylinder's height." },
];

export const G8U09L3_TEACHING = {
  workedExample:
    "A right cylinder has radius 5 cm and height 8 cm. Find its total surface area. Step 1: Census from the net: 2 circular bases + 1 lateral rectangle. Step 2: Bases: each is πr^2 = 3.14 x 25 = 78.5; two of them: 157 cm2. Step 3: The rectangle: its length is the circumference, 2 x 3.14 x 5 = 31.4 cm; its width is the height, 8 cm. Lateral area = 31.4 x 8 = 251.2 cm2. Step 4: SA = 157 + 251.2 = 408.2 cm2. As one line: SA = 2πr^2 + 2πrh.",
  selfExplanation: {
    prompt: "The lateral rectangle's length is the circumference because...",
    choices: [
      "rectangles always have that length",
      "the rectangle was the curved surface wrapped around the circular base - unrolled, it must span exactly one trip around the circle",
    ],
    answer: "the rectangle was the curved surface wrapped around the circular base - unrolled, it must span exactly one trip around the circle",
  },
  paired: "Radius 3 cm, height 10 cm -> bases 2 x (3.14 x 9) = 56.52; lateral 2 x 3.14 x 3 x 10 = 188.4; SA = 244.92 cm2",
  faded:
    "\"Radius 2 cm, height 6 cm: bases 2 x (3.14 x 4) = 25.12; circumference = 12.56; lateral = 12.56 x 6 = ___; SA = ___ cm2\" -> 75.36; 100.48 cm2",
};

export const G8U09L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A closed right cylinder has radius 2 cm and height 5 cm. Find its total surface area. (Use π = 3.14.)",
    answer: "87.92 cm2", accept: ["87.92 cm²", "87.92"],
    hints: [
      "Write the cylinder census: how many circles, how many rectangles?",
      "Bases: 3.14 x 2^2 each. Rectangle: length = circumference 2 x 3.14 x 2, width = 5.",
      "Add: 25.12 + 62.8.",
    ],
    wrongFeedback:
      "Census: 2 bases at 3.14 x 4 = 12.56 each (25.12) + lateral 2 x 3.14 x 2 x 5 = 62.8. If you got 75.36, one base is missing; if 62.8, both are.",
  },
  {
    n: 2, type: "short",
    question: "A closed right cylinder has radius 10 cm and height 3 cm. Find its total surface area. (Use π = 3.14.)",
    answer: "816.4 cm2", accept: ["816.4 cm²", "816.4", "816.40 cm2"],
    hints: [
      "Which part of this cylinder is biggest - the bases or the side? Let that guide your care.",
      "Bases: 3.14 x 10^2 = 314 each. Lateral: 2 x 3.14 x 10 x 3.",
      "628 + 188.4 - add them.",
    ],
    wrongFeedback:
      "Bases: 2 x 3.14 x 100 = 628 - the radius is SQUARED, so a radius of 10 makes each base 314, not 31.4. Lateral: 2 x 3.14 x 10 x 3 = 188.4. 628 + 188.4.",
  },
  {
    n: 3, type: "mc",
    question: "When a cylinder's lateral surface is unrolled into a rectangle, the rectangle's length equals:",
    choices: [
      "the height of the cylinder",
      "the diameter of the base",
      "the circumference of the base",
      "the radius of the base",
    ], answer: "the circumference of the base",
    hints: [
      "Picture the label peeling off and flattening. Which edge of the rectangle was glued around the can?",
      "That edge made exactly one full trip around the circular base - name that distance.",
      "The name is the circumference - select it.",
    ],
    wrongFeedback:
      "The rectangle wrapped once around the circular base, so its length is one full trip around the circle: the circumference, 2πr. The height becomes the rectangle's WIDTH (option A names the wrong side of the rectangle).",
  },
  {
    n: 4, type: "short",
    question: "A closed right cylinder has diameter 14 cm and height 6 cm. Find its total surface area. (Use π = 3.14.)",
    answer: "571.48 cm2", accept: ["571.48 cm²", "571.48"],
    hints: [
      "The formulas need r. What is it here?",
      "r = 7: bases 2 x 3.14 x 49; lateral 2 x 3.14 x 7 x 6.",
      "307.72 + 263.76 - add them.",
    ],
    wrongFeedback:
      "Halve first: r = 7. Bases: 2 x 3.14 x 49 = 307.72. Lateral: 2 x 3.14 x 7 x 6 = 263.76. Sum: 571.48. Using 14 as the radius inflates the bases fourfold.",
  },
  {
    n: 5, type: "short",
    question: "A food can has radius 4 cm and height 12 cm. Its paper label wraps the lateral surface only (not the top or bottom). What is the area of the label? (Use π = 3.14.)",
    answer: "301.44 cm2", accept: ["301.44 cm²", "301.44"],
    hints: [
      "Which faces does a wrap-around label include - and which does it exclude?",
      "Lateral only: rectangle with length = circumference (2 x 3.14 x 4) and width 12.",
      "25.12 x 12 - multiply.",
    ],
    wrongFeedback:
      "Label = lateral surface only: circumference 2 x 3.14 x 4 = 25.12, times height 12. No circles belong in this census.",
  },
  {
    n: 6, type: "mc",
    question: "A cylinder is NOT a polyhedron because:",
    choices: [
      "it has no surface area",
      "its bases are circles rather than polygons, and part of its surface is curved",
      "it is not a 3-D shape",
      "it has too many faces",
    ], answer: "its bases are circles rather than polygons, and part of its surface is curved",
    hints: [
      "Recall the definition of a polyhedron from Lesson L1: what must ALL of its faces be?",
      "Check the cylinder against it: are circles polygons? Is a curved surface a polygon?",
      "Choose the option that names both failures.",
    ],
    wrongFeedback:
      "Polyhedrons are built from polygons only. The cylinder's bases are circles and its lateral surface is curved, so it fails the definition - while still having a perfectly good surface area (option A is false).",
  },
  {
    n: 7, type: "short",
    question: "An open-top right cylinder (one circular base, no lid) has radius 6 cm and height 4 cm. Find its surface area. (Use π = 3.14.)",
    answer: "263.76 cm2", accept: ["263.76 cm²", "263.76"],
    hints: [
      "\"Open-top\" changes the census how?",
      "One base: 3.14 x 36. Lateral: circumference 2 x 3.14 x 6, times height 4.",
      "113.04 + 150.72 - add them.",
    ],
    wrongFeedback:
      "One base only: 3.14 x 36 = 113.04. Lateral: 2 x 3.14 x 6 x 4 = 150.72. Total 263.76. Adding a second base (376.8 in total) covers a lid this can does not have.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Jonah's problem: \"Find the total surface area of a closed cylinder with radius 5 cm and height 8 cm.\" Jonah writes: SA = 2 x 3.14 x 5 x 8 = 251.2 cm2 - done. Find Jonah's mistake and write the correct total surface area.",
    answer: "408.2 cm2", accept: ["408.2 cm²", "Jonah computed only the LATERAL surface (the rectangle). A closed cylinder also has two circular bases: add 2 x (3.14 x 25) = 157. Correct total: 251.2 + 157 = 408.2 cm2."],
    hints: [
      "Jonah's number is the area of ONE part of the net. Sketch the full net in words: what is missing from his sum?",
      "A closed cylinder: 2 circles + 1 rectangle. He has the rectangle. The circles: 2 x 3.14 x 5^2.",
      "Add the missing 157 to his 251.2.",
    ],
    wrongFeedback:
      "Jonah's 251.2 is a correct area - of one part. \"Closed\" and \"total\" in the problem promise two circles as well. Read the census off the net: 2 circles + 1 rectangle, every time, unless the problem removes a piece.",
  },
  {
    n: 9, type: "short",
    question: "A closed cylindrical water tank has radius 3 m and height 5 m. The whole outside surface is painted. What area is painted? (Use π = 3.14.)",
    answer: "150.72 m2", accept: ["150.72 m²", "150.72"],
    hints: [
      "\"Whole outside surface\" of a CLOSED tank - what is the census?",
      "Bases: 2 x 3.14 x 9. Lateral: 2 x 3.14 x 3 x 5.",
      "56.52 + 94.2 - add them.",
    ],
    wrongFeedback:
      "Closed means both bases count: 2 x (3.14 x 9) = 56.52, plus lateral 2 x 3.14 x 3 x 5 = 94.2. 56.52 + 94.2.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A closed right cylinder has diameter 12 cm and height 10 cm. Find its total surface area. (Use π = 3.14.)",
    answer: "602.88 cm2", accept: ["602.88 cm²", "602.88"],
    hints: [
      "First move with a diameter: what is r?",
      "r = 6: bases 2 x (3.14 x 36); lateral 2 x 3.14 x 6 x 10.",
      "226.08 + 376.8 - add them.",
    ],
    wrongFeedback:
      "Halve first: r = 6. Bases: 2 x (3.14 x 36) = 226.08. Lateral: 2 x 3.14 x 6 x 10 = 376.8. Sum: 602.88. Two common misses: using r = 12, and dropping one base.",
  },
];
