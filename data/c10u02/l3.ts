// Lesson C10U02 L3 - transcribed from curriculum/content/C10U02-surface-area-volume.md
import type { PracticeItem } from "../u04";
import type { C10U02LessonData } from "./index";

export const C10U02L3_GOAL =
  "I can find the surface area of a right cylinder from its net - two circles plus one rectangle whose length is the circumference - SA = 2πr² + 2πrh, and I can adjust the formula for an open cylinder (one end, or no ends).";

export const C10U02L3_VOCAB = [
  { term: "Right cylinder", def: "a prism-family solid with two congruent circular bases and a curved side that unrolls into a rectangle." },
  { term: "Lateral surface area", def: "the area of the curved side alone: 2πrh. Think label, wrapper, or paint on the side." },
  { term: "Net of a cylinder", def: "two circles and one rectangle. The rectangle's length is exactly the circumference of the circles (2πr); its width is the cylinder's height." },
  { term: "Open cylinder", def: "a cylinder missing one end (an open-top tank) or both ends (a pipe, a tube). The formula changes: count only the ends that exist." },
];

export const C10U02L3_TEACHING: C10U02LessonData["teaching"] = {
  workedExample:
    "A closed right cylinder has radius 3 cm and height 8 cm. Find its surface area. Step 1: Sketch the net: two circles, one rectangle. Step 2: Ends: 2 x π x 3² = 2 x 9π = 18π cm2. Step 3: Side: the rectangle's length is the circumference, 2π x 3 = 6π; area = 6π x 8 = 48π cm2. (Formula form: 2πrh = 2π x 3 x 8 = 48π.) Step 4: SA = 18π + 48π = 66π ≈ 207.35 cm2. Estimate check: roughly a 6 by 8 by ... the ends are small (about 28 each), the side is about 151 - 207 is in range.",
  selfExplanation: {
    prompt: "In the formula term 2πrh, where does the 2πr come from?",
    choices: [
      "It is the circumference of the base circle - the length of the unrolled rectangle",
      "It is a doubling factor because a cylinder has two ends",
      "Because πr is the circumference when the radius is doubled first",
    ],
    answer: "It is the circumference of the base circle - the length of the unrolled rectangle",
  },
  paired: "Closed cylinder, r = 4 cm, h = 6 cm -> ends 2 x 16π = 32π; side 2π x 4 x 6 = 48π; SA = 80π ≈ 251.33 cm2",
  faded:
    "\"Closed cylinder, r = 2 cm, h = 10 cm: SA = 2π(4) + 2π(2)(10) = 8π + ___π = ___π ≈ ___ cm2\" -> 40π; 48π ≈ 150.80 cm2",
  visuals: {
    workedExample: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 19, h: 8, sideLabels: ["6π cm (about 18.85 cm)", "8 cm", "6π cm (about 18.85 cm)", "8 cm"], label: "the unrolled lateral surface" },
      ],
      caption:
        "The cylinder unrolled: the lateral surface is this rectangle. Its length, 6π cm (about 18.85 cm), is exactly one trip around the base — the circumference, 2π × 3 — and its width is the height, 8 cm. Add the two circular bases (9π cm² each): SA = 18π + 48π = 66π ≈ 207.35 cm². The bases themselves are circles — this slot draws the rectangle; the caption carries the circles.",
    },
    paired: {
      kind: "circle",
      radius: { label: "r = 4 cm" },
      caption:
        "One circular base of the paired cylinder, radius 4 cm. The full census is TWO circles exactly like this one (16π cm² each), plus the unrolled lateral rectangle (length = the circumference, height 6 cm): SA = 32π + 48π = 80π ≈ 251.33 cm².",
    },
  },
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
    wrongFeedback:
      "Both terms must appear: ends 2π(25) = 50π and side 2π(5)(10) = 100π, SA = 150π ≈ 471.24 cm2. 50π alone is just the ends; 100π alone is just the side.",
    visual: {
      kind: "circle",
      radius: { label: "r = 5 cm" },
      caption:
        "One circular base of the cylinder, radius 5 cm. The full census is TWO circles exactly like this one, plus the unrolled lateral rectangle (length = the circumference, width 10 cm). Price every piece.",
    },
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
    wrongFeedback:
      "Halve first: diameter 14 means r = 7, not 14. Ends 2π(49) = 98π, side 2π(7)(4) = 56π, SA = 154π ≈ 483.81 cm2. Substituting 14 for r roughly quadruples the ends.",
    visual: {
      kind: "circle",
      diameter: { label: "d = 14 cm" },
      caption:
        "One base, drawn with its diameter labelled: d = 14 cm. Every cylinder formula wants the radius, so halve first — then the census is two of these circles plus the lateral rectangle, height 4 cm.",
    },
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
    wrongFeedback:
      "The rectangle wraps once AROUND the can, so its long side is the circumference 2πr. The cylinder's height is the rectangle's other (short) side - swapping them confuses the wrap with the stack.",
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
    wrongFeedback:
      "A label is lateral area ONLY: 2π(4)(11) = 88π ≈ 276.46 cm2. Adding the two ends (32π) answers a closed-can question this label never asked.",
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 25, h: 11, sideLabels: ["?", "11 cm", "?", "11 cm"], label: "the label, unrolled" },
      ],
      caption:
        "The label IS the lateral surface, unrolled: a rectangle whose width is the can's height, 11 cm, and whose length — the ? — is one full trip around the circular base of radius 4 cm. No circles belong in this census.",
    },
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
    wrongFeedback:
      "Open top = ONE circle, not two and not zero: bottom 4π + side 2π(2)(3) = 12π gives 16π ≈ 50.27 m2. A second circle would add a lid the tank does not have.",
    visual: {
      kind: "circle",
      radius: { label: "r = 2 m" },
      caption:
        "The one and only base of this open-top tank: radius 2 m. 'Open-top' removes the second circle from the census — what remains is this base plus the lateral rectangle, height 3 m.",
    },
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
    wrongFeedback:
      "Ends and side tie here: 2π(36) = 72π and 2π(6)(6) = 72π, so SA = 144π ≈ 452.39 cm2. 226.19 cm2 is one term only - half the closed cylinder.",
    visual: {
      kind: "circle",
      radius: { label: "r = 6 cm" },
      caption:
        "One circular base of the cylinder, radius 6 cm — and the radius is SQUARED in πr², so each circle is a big piece of the census. There are two of them, plus the lateral rectangle of height 6 cm. Compute, then read the total off the choices.",
    },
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
    wrongFeedback:
      "A pipe has NO ends at all: only 2π(3)(24) = 144π ≈ 452.39 in2. Adding two circles (18π) caps a pipe that is open at both ends.",
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 19, h: 24, sideLabels: ["?", "24 in", "?", "24 in"], label: "the pipe's curved surface, unrolled" },
      ],
      caption:
        "The pipe is open at both ends, so its whole census is this one rectangle, unrolled: width 24 in (the pipe's length), length — the ? — one full trip around the base circle of radius 3 in. No circles belong in this census.",
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Jae's problem: \"Find the surface area of a closed right cylinder with radius 4 cm and height 9 cm.\" Jae writes: side = π x 4 x 9 = 36π; ends = 2π x 16 = 32π; SA = 68π ≈ 213.63 cm2. Find Jae's mistake and write the correct surface area.",
    answer: "326.73 cm2 - Jae used πr for the side's length instead of the circumference 2πr: side = 2π x 4 x 9 = 72π; SA = 72π + 32π = 104π ≈ 326.73 cm2", accept: ["Jae used πr for the side's length instead of the circumference 2πr. Side = 2π x 4 x 9 = 72π; SA = 72π + 32π = 104π ≈ 326.73 cm2."],
    hints: [
      "Check Jae's side computation against the net: how long is the unrolled rectangle, really?",
      "The rectangle must wrap the WHOLE circle: length = circumference = 2πr, not πr. Jae's side is exactly half of what it should be. Redo the side.",
      "Correct: side = 2π x 4 x 9 = 72π; SA = 72π + 32π = 104π ≈ ___ cm2.",
    ],
    wrongFeedback:
      "Compare your side length with the circle it wraps: it must go all the way around. πr is half the trip - the full circumference is 2πr. Double the lateral term whenever you see this.",
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 25, h: 9, sideLabels: ["?", "9 cm", "?", "9 cm"], label: "the lateral surface, unrolled" },
      ],
      caption:
        "The lateral rectangle Jae needed. Its width is the height, 9 cm. Its length — the ? — must be one FULL trip around the base circle of radius 4 cm. Jae's length, π × 4, is only half that trip — his rectangle would wrap the can halfway. Rebuild the side, then add both circular bases.",
    },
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
    wrongFeedback:
      "Keep the decimal radius squared carefully: ends 2π(3.5 squared) = 24.5π, side 2π(3.5)(12) = 84π, SA = 108.5π ≈ 340.86 cm2. Using 3.5 without squaring it shrinks the ends badly.",
    visual: {
      kind: "circle",
      radius: { label: "r = 3.5 cm" },
      caption:
        "One circular base of the soup can, radius 3.5 cm. The census is two of these circles plus the lateral rectangle, height 12 cm. Price every piece.",
    },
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
    wrongFeedback:
      "Diameter 10 means radius 5 - halve before you substitute. SA = 2π(25) + 2π(5)(15) = 50π + 150π = 200π ≈ 628.32 cm2.",
    visual: {
      kind: "circle",
      diameter: { label: "d = 10 cm" },
      caption:
        "One base, with the diameter labelled: d = 10 cm. Halve it before any formula — then the census is two of these circles plus the lateral rectangle, height 15 cm. Dropping one base is the classic miss.",
    },
  },
];
