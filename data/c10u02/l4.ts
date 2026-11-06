// Lesson C10U02 L4 - transcribed from curriculum/content/C10U02-surface-area-volume.md
import type { PracticeItem } from "../u04";
import type { C10U02LessonData } from "./index";

export const C10U02L4_GOAL =
  "I can find the surface area of a right cone: SA = πr² + πrs, where s is the SLANT height - and I can find s by Pythagoras from the radius and the vertical height when it is not given.";

export const C10U02L4_VOCAB = [
  { term: "Right cone", def: "a round solid with a circular base and an apex directly above the centre; its side unrolls into a sector of a circle." },
  { term: "Slant height (s)", def: "the distance from the apex down the curved surface to the edge of the base. It is the radius of the unrolled sector, and it is the height-like length in πrs." },
  { term: "Vertical height (h)", def: "the straight-down distance from apex to base centre, inside the cone. Volume (Lesson L7) uses h; surface area uses s." },
  { term: "Lateral surface area of a cone", def: "the curved part alone: πrs. Think ice-cream cone, party hat, lampshade (open cones have no base circle at all)." },
];

export const C10U02L4_TEACHING: C10U02LessonData["teaching"] = {
  workedExample:
    "A right cone has radius 3 cm and slant height 5 cm. Find its total surface area. Step 1: Base: π x 3² = 9π cm2. Step 2: Curved side: πrs = π x 3 x 5 = 15π cm2. Step 3: SA = 9π + 15π = 24π ≈ 75.40 cm2. Where did the 5 come from? Unroll the cone: the side becomes a sector whose radius is the slant height - the length from the apex down the surface to the rim. That is why s, not h, appears in the formula.",
  selfExplanation: {
    prompt: "Why does the cone's lateral term use the slant height and not the vertical height?",
    choices: [
      "The unrolled side is a sector whose radius is the slant height - the vertical height never touches the curved surface",
      "The slant height is always bigger, and surface area needs the bigger number",
      "Because the vertical height lies on the cone's surface",
    ],
    answer: "The unrolled side is a sector whose radius is the slant height - the vertical height never touches the curved surface",
  },
  paired: "Cone, r = 6 cm, s = 11 cm -> base 36π + side π x 6 x 11 = 66π; SA = 102π ≈ 320.44 cm2",
  faded:
    "\"Cone, r = 4 cm, s = 6 cm: SA = 16π + π x 4 x ___ = 16π + 24π = ___π ≈ ___ cm2\" -> 6; 40π ≈ 125.66 cm2",
  visuals: {
    workedExample: {
      kind: "circle",
      radius: { label: "r = 3 cm" },
      caption:
        "One circular base of the cone, radius 3 cm: its area is π × 3² = 9π cm². The curved side is not drawn — unrolled it is a sector whose radius is the slant height, 5 cm — and its area is πrs = π × 3 × 5 = 15π cm². SA = 9π + 15π = 24π ≈ 75.40 cm².",
    },
    paired: {
      kind: "circle",
      radius: { label: "r = 6 cm" },
      caption:
        "The paired cone's base, radius 6 cm: 36π cm². The curved side (not drawn) has slant height 11 cm, so its area is π × 6 × 11 = 66π. SA = 102π ≈ 320.44 cm².",
    },
  },
};

export const C10U02L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find the total surface area of a right cone with radius 4 cm and slant height 9 cm.",
    answer: "163.36 cm2", accept: ["163.36 cm²", "52π", "52pi"],
    hints: [
      "Two parts: base circle and curved side. Which formula term is which?",
      "Base: π x 16 = 16π. Side: π x 4 x 9 = 36π.",
      "SA = 16π + 36π = 52π ≈ ___ cm2.",
    ],
    wrongFeedback:
      "Base π(16) = 16π plus side π(4)(9) = 36π gives 52π ≈ 163.36 cm2. Dropping either term leaves the cone half-counted.",
    visual: {
      kind: "circle",
      radius: { label: "r = 4 cm" },
      caption:
        "One circular base of the cone, radius 4 cm. The total is this circle PLUS the curved side, whose slant height is 9 cm: πr² + πrs. The curved side itself is not drawn.",
    },
  },
  {
    n: 2, type: "short",
    question: "Find the total surface area of a right cone with radius 5 cm and slant height 12 cm.",
    answer: "267.04 cm2", accept: ["267.04 cm²", "85π", "85pi"],
    hints: [
      "Base + side, in π form.",
      "Base: 25π. Side: π x 5 x 12 = 60π.",
      "SA = 25π + 60π = 85π ≈ ___ cm2.",
    ],
    wrongFeedback:
      "Base 25π plus side π(5)(12) = 60π gives 85π ≈ 267.04 cm2. The side uses the slant 12 given - no Pythagoras is needed when s is handed to you.",
    visual: {
      kind: "circle",
      radius: { label: "r = 5 cm" },
      caption:
        "One circular base of the cone, radius 5 cm. Add the curved side with slant height 12 cm: π × 25 + π × 5 × 12. The curved side itself is not drawn.",
    },
  },
  {
    n: 3, type: "mc",
    question: "In the formula SA = πr² + πrs, the term πrs gives the:",
    choices: [
      "area of the base",
      "lateral (curved) surface area",
      "volume of the cone",
      "circumference of the base",
    ],
    wrongFeedback:
      "The base term is the flat circle; what remains, the πrs term, must be the curved lateral area. Volume would be in cubic units and circumference in plain units - neither is an area term in this formula.",
    answer: "lateral (curved) surface area",
    hints: [
      "The formula has two terms. πr² is the flat circle - what is left for πrs to be?",
      "s is measured along the curved surface, so πrs lives on the curve. Option C would be measured in cm3, and option D in cm - neither is an area at all.",
      "πrs is the ___ surface area.",
    ],
  },
  {
    n: 4, type: "short",
    question: "A waffle cone (open - no base circle is part of the cone's material beyond the rim) has radius 3 cm and slant height 10 cm. Find the surface area of the cone's material (curved surface only).",
    answer: "94.25 cm2", accept: ["94.25 cm²", "30π", "30pi"],
    hints: [
      "Which term(s) describe the waffle cone's material? Is there a base circle of material?",
      "Curved only: πrs = π x 3 x 10.",
      "SA = 30π ≈ ___ cm2.",
    ],
    wrongFeedback:
      "Waffle cone material is curved surface ONLY: π(3)(10) = 30π ≈ 94.25 cm2. Adding the base circle 9π covers a disc the open cone does not contain.",
  },
  {
    n: 5, type: "short",
    question: "A right cone has radius 8 cm and VERTICAL height 6 cm. Find its total surface area. (The slant height is not given.)",
    answer: "452.39 cm2", accept: ["452.39 cm²", "144π", "144pi"],
    hints: [
      "The formula needs s. Draw the inside right triangle: legs are r and h. Find s first.",
      "s = √(64 + 36) = √100 = 10 cm. Base: 64π. Side: π x 8 x 10 = 80π.",
      "SA = 64π + 80π = 144π ≈ ___ cm2.",
    ],
    wrongFeedback:
      "Build s before the formula: s = √(64 + 36) = 10, not the vertical 6. Base 64π + side π(8)(10) = 80π gives 144π ≈ 452.39 cm2. Putting 6 into the side term gives 112π and uses the inside height on the surface.",
    visual: {
      kind: "triangle",
      legs: [8, 6],
      rightAngleAt: 0,
      sideLabels: ["8 cm", "?", "6 cm"],
      vertexLabels: ["A", "B", "C"],
      caption:
        "The inside right triangle that builds the missing slant height: the legs are the radius (8 cm) and the VERTICAL height (6 cm), and the hypotenuse — labelled ? — is the slant height the cone formula needs. Find it with Pythagoras, then price the cone: base circle (radius 8 cm, not drawn here) plus curved side πrs.",
    },
  },
  {
    n: 6, type: "mc",
    question: "A right cone has radius 7 cm and slant height 10 cm. Its total surface area is:",
    choices: ["373.85 cm2", "219.91 cm2", "439.82 cm2", "153.94 cm2"], answer: "373.85 cm2",
    hints: [
      "Base plus side, in π form.",
      "Base: 49π ≈ 153.94 - that is option D, the base ALONE. Side: π x 7 x 10 = 70π ≈ 219.91 - option B, the side alone. Option C (439.82) is the side term alone, doubled - the base never made it in.",
      "SA = 49π + 70π = 119π ≈ ___ cm2.",
    ],
    wrongFeedback:
      "Base 49π ≈ 153.94 (option D alone) and side 70π ≈ 219.91 (option B alone) must be ADDED: 119π ≈ 373.85 cm2. Option C, 439.82, is the side term doubled on its own - the base never made it in.",
    visual: {
      kind: "circle",
      radius: { label: "r = 7 cm" },
      caption:
        "One circular base of the cone, radius 7 cm. The total is this circle plus the curved side with slant height 10 cm — compute both pieces, then read the total off the choices.",
    },
  },
  {
    n: 7, type: "short",
    question: "A party hat is a cone (open at the bottom) with radius 4 in. and slant height 11 in. Find the surface area of the cardboard.",
    answer: "138.23 in2", accept: ["138.23 in²", "44π", "44pi"],
    hints: [
      "Open at the bottom: which parts exist?",
      "Curved only: π x 4 x 11.",
      "SA = 44π ≈ ___ in2.",
    ],
    wrongFeedback:
      "Open at the bottom means curved surface only: π(4)(11) = 44π ≈ 138.23 in2. Adding a base circle 16π gives a hat a floor it does not have.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sofia's problem: \"A right cone has radius 6 cm and vertical height 8 cm. Find its total surface area.\" Sofia writes: SA = π(36) + π(6)(8) = 36π + 48π = 84π ≈ 263.89 cm2. Find Sofia's mistake and write the correct surface area.",
    answer: "301.59 cm2 - Sofia used the vertical height 8 where the formula needs the SLANT height; s = √(36 + 64) = 10, so side = π x 6 x 10 = 60π and SA = 36π + 60π = 96π ≈ 301.59 cm2", accept: ["Sofia used the vertical height 8 where the formula needs the SLANT height. s = √(36 + 64) = 10, so side = π x 6 x 10 = 60π and SA = 36π + 60π = 96π ≈ 301.59 cm2."],
    hints: [
      "Sofia's arithmetic is correct - so the error is a substitution. Which length did she put in the s slot, and which length belongs there?",
      "She used h = 8. The formula needs s. Build it: s = √(6² + 8²).",
      "Correct: s = 10; side = π x 6 x 10 = 60π; SA = 36π + 60π = 96π ≈ ___ cm2.",
    ],
    wrongFeedback:
      "πrs takes the SLANT height - the length that lies on the curved surface and becomes the sector's radius. The vertical height lives inside the cone; build the slant height from it with Pythagoras first.",
    visual: {
      kind: "triangle",
      legs: [6, 8],
      rightAngleAt: 0,
      sideLabels: ["6 cm", "?", "8 cm"],
      vertexLabels: ["A", "B", "C"],
      caption:
        "The inside right triangle Sofia skipped: legs are the radius (6 cm) and the vertical height (8 cm) — the 8 she put into the formula. The formula needs the hypotenuse of this triangle, the slant height, labelled ?. Find it first, then rebuild her sum: base π × 36 plus side π × 6 × ?.",
    },
  },
  {
    n: 9, type: "short",
    question: "A conical roof has radius 5 m and slant height 9 m. The roof is the curved surface only (no base). Find the area to be shingled.",
    answer: "141.37 m2", accept: ["141.37 m²", "45π", "45pi"],
    hints: [
      "Roof = curved surface only. Which term?",
      "Lateral area = π x 5 x 9.",
      "Shingles = 45π ≈ ___ m2.",
    ],
    wrongFeedback:
      "Roof = curved surface only: π(5)(9) = 45π ≈ 141.37 m2. Do not add the base 25π - there is no ceiling disc in the shingling.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A right cone has diameter 16 cm and vertical height 15 cm. Find its total surface area.",
    answer: "628.32 cm2", accept: ["628.32 cm²", "200π", "200pi"],
    hints: [
      "Chain of three: halve the diameter, build s by Pythagoras, then SA.",
      "r = 8. s = √(64 + 225) = √289 = 17 cm. Base: 64π. Side: π x 8 x 17 = 136π.",
      "SA = 64π + 136π = 200π ≈ ___ cm2.",
    ],
    wrongFeedback:
      "Radius is 8 (half of 16). Slant first: √(8² + 15²) = 17. SA = π(64) + π(8)(17) = 64π + 136π = 200π ≈ 628.32 cm2. The vertical height never goes into πrs directly.",
    visual: {
      kind: "triangle",
      legs: [8, 15],
      rightAngleAt: 0,
      sideLabels: ["8 cm", "?", "15 cm"],
      vertexLabels: ["A", "B", "C"],
      caption:
        "Two givens must be unpacked before the formula: the diameter 16 cm halves to a radius of 8 cm — one leg of this inside triangle — and the hypotenuse, labelled ?, is the slant height built from the radius and the vertical height 15 cm. Find it with Pythagoras, then price the cone: base circle plus curved side.",
    },
  },
];
