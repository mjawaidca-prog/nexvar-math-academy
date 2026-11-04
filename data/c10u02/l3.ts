// Lesson C10U02 L3 - transcribed from curriculum/content/C10U02-surface-area-volume.md
import type { PracticeItem } from "../u04";

export const C10U02L3_GOAL =
  "I can find the surface area of a right cylinder from its net - two circles plus one rectangle whose length is the circumference - SA = 2πr² + 2πrh, and I can adjust the formula for an open cylinder (one end, or no ends).";

export const C10U02L3_VOCAB = [
  { term: "Right cylinder", def: "a prism-family solid with two congruent circular bases and a curved side that unrolls into a rectangle." },
  { term: "Lateral surface area", def: "the area of the curved side alone: 2πrh. Think label, wrapper, or paint on the side." },
  { term: "Net of a cylinder", def: "two circles and one rectangle. The rectangle's length is exactly the circumference of the circles (2πr); its width is the cylinder's height." },
  { term: "Open cylinder", def: "a cylinder missing one end (an open-top tank) or both ends (a pipe, a tube). The formula changes: count only the ends that exist." },
];

export const C10U02L3_TEACHING = {
  workedExample:
    "A closed right cylinder has radius 3 cm and height 8 cm. Find its surface area. Step 1: Sketch the net: two circles, one rectangle. Step 2: Ends: 2 x π x 3² = 2 x 9π = 18π cm2. Step 3: Side: the rectangle's length is the circumference, 2π x 3 = 6π; area = 6π x 8 = 48π cm2. (Formula form: 2πrh = 2π x 3 x 8 = 48π.) Step 4: SA = 18π + 48π = 66π ≈ 207.35 cm2. Estimate check: roughly a 6 by 8 by ... the ends are small (about 28 each), the side is about 151 - 207 is in range.",
  selfExplanation: {
    prompt: "In the formula term 2πrh, where does the 2πr come from?",
    choices: [
      "It is the circumference of the base circle - the length of the unrolled rectangle",
      "It is a doubling factor because a cylinder has two ends",
    ],
    answer: "It is the circumference of the base circle - the length of the unrolled rectangle",
  },
  paired: "Closed cylinder, r = 4 cm, h = 6 cm -> ends 2 x 16π = 32π; side 2π x 4 x 6 = 48π; SA = 80π ≈ 251.33 cm2",
  faded:
    "\"Closed cylinder, r = 2 cm, h = 10 cm: SA = 2π(4) + 2π(2)(10) = 8π + ___π = ___π ≈ ___ cm2\" -> 40π; 48π ≈ 150.80 cm2",
};

export const C10U02L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find the surface area of a closed right cylinder with radius 5 cm and height 10 cm.",
    answer: "471.24 cm2", accept: ["471.24 cm²", "150π", "150pi"],
    hints: [
      "Two parts: the ends and the side. Compute each in π form first.",
      "Ends: 2π x 25 = 50π. Side: 2π x 5 x 10 = 100π.",
      "SA = 50π + 100π = 150π ≈ ___ cm2.",
    ],
  },
  {
    n: 2, type: "short",
    question: "A closed right cylinder has diameter 14 cm and height 4 cm. Find its surface area.",
    answer: "483.81 cm2", accept: ["483.81 cm²", "154π", "154pi"],
    hints: [
      "What is the radius? Halve the diameter before you touch a formula.",
      "r = 7. Ends: 2π x 49 = 98π. Side: 2π x 7 x 4 = 56π.",
      "SA = 98π + 56π = 154π ≈ ___ cm2.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "A cylinder is unrolled into its net. The rectangle's long side has length equal to the:",
    choices: [
      "diameter of the circle",
      "circumference of the circle",
      "height of the cylinder",
      "radius of the circle",
    ],
    answer: "circumference of the circle",
    hints: [
      "The rectangle wraps around the can exactly once. What distance is \"once around\"?",
      "Once around a circle is its circumference, 2πr. The height (option C) is the rectangle's OTHER side.",
      "The long side equals the ___ of the circle.",
    ],
  },
  {
    n: 4, type: "short",
    question: "A label wraps the curved side of a can with radius 4 cm and height 11 cm (the label does not cover the top or bottom). Find the area of the label.",
    answer: "276.46 cm2", accept: ["276.46 cm²", "88π", "88pi"],
    hints: [
      "Which term of the formula is the label - the ends, the side, or both?",
      "Lateral only: 2πrh = 2π x 4 x 11.",
      "Label area = 88π ≈ ___ cm2.",
    ],
  },
  {
    n: 5, type: "short",
    question: "An open-top cylindrical tank (no lid) has radius 2 m and height 3 m. Find the surface area of the material the tank is made from (one circular bottom plus the curved side).",
    answer: "50.27 m2", accept: ["50.27 m²", "16π", "16pi"],
    hints: [
      "Count the ends the tank actually has. How many circles?",
      "Bottom: π x 4 = 4π. Side: 2π x 2 x 3 = 12π. No lid - no second circle.",
      "SA = 4π + 12π = 16π ≈ ___ m2.",
    ],
  },
  {
    n: 6, type: "mc",
    question: "A closed right cylinder has radius 6 cm and height 6 cm. Its surface area is:",
    choices: ["452.39 cm2", "226.19 cm2", "150.80 cm2", "565.49 cm2"], answer: "452.39 cm2",
    hints: [
      "Two terms: ends and side. Compute each in π form first.",
      "Ends: 2π x 36 = 72π ≈ 226.19 - that is option B, only HALF the job. Side: 2π x 6 x 6 = 72π as well.",
      "SA = 72π + 72π = 144π ≈ ___ cm2.",
    ],
  },
  {
    n: 7, type: "short",
    question: "A cylindrical pipe is open at both ends. Its radius is 3 in. and its length is 24 in. Find the surface area of its curved surface (inside surfaces are not counted).",
    answer: "452.39 in2", accept: ["452.39 in²", "144π", "144pi"],
    hints: [
      "A pipe has no ends at all. Which single term survives?",
      "Lateral only, with h = 24: 2π x 3 x 24.",
      "SA = 144π ≈ ___ in2.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Jae's problem: \"Find the surface area of a closed right cylinder with radius 4 cm and height 9 cm.\" Jae writes: side = π x 4 x 9 = 36π; ends = 2π x 16 = 32π; SA = 68π ≈ 213.63 cm2. Find Jae's mistake and write the correct surface area.",
    answer: "326.73 cm2 - Jae used πr for the side's length instead of the circumference 2πr: side = 2π x 4 x 9 = 72π; SA = 72π + 32π = 104π ≈ 326.73 cm2", accept: ["Jae used πr for the side's length instead of the circumference 2πr. Side = 2π x 4 x 9 = 72π; SA = 72π + 32π = 104π ≈ 326.73 cm2.", "326.73 cm²", "104π", "104pi"],
    hints: [
      "Check Jae's side computation against the net: how long is the unrolled rectangle, really?",
      "The rectangle must wrap the WHOLE circle: length = circumference = 2πr, not πr. Jae's side is exactly half of what it should be. Redo the side.",
      "Correct: side = 2π x 4 x 9 = 72π; SA = 72π + 32π = 104π ≈ ___ cm2.",
    ],
    wrongFeedback:
      "Compare your side length with the circle it wraps: it must go all the way around. πr is half the trip - the full circumference is 2πr. Double the lateral term whenever you see this.",
  },
  {
    n: 9, type: "short",
    question: "A soup can has radius 3.5 cm and height 12 cm. Find its total surface area (closed can).",
    answer: "340.86 cm2", accept: ["340.86 cm²", "108.5π", "108.5pi"],
    hints: [
      "Decimal radius - same routine. Ends first.",
      "Ends: 2π x 12.25 = 24.5π. Side: 2π x 3.5 x 12 = 84π.",
      "SA = 24.5π + 84π = 108.5π ≈ ___ cm2.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A closed right cylinder has diameter 10 cm and height 15 cm. Find its surface area.",
    answer: "628.32 cm2", accept: ["628.32 cm²", "200π", "200pi"],
    hints: [
      "Two traps guard this one: the diameter, and keeping both terms. Halve first.",
      "r = 5. Ends: 2π x 25 = 50π. Side: 2π x 5 x 15 = 150π.",
      "SA = 50π + 150π = 200π ≈ ___ cm2.",
    ],
  },
];
