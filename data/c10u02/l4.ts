// Lesson C10U02 L4 - transcribed from curriculum/content/C10U02-surface-area-volume.md
import type { PracticeItem } from "../u04";

export const C10U02L4_GOAL =
  "I can find the surface area of a right cone: SA = πr² + πrs, where s is the SLANT height - and I can find s by Pythagoras from the radius and the vertical height when it is not given.";

export const C10U02L4_VOCAB = [
  { term: "Right cone", def: "a round solid with a circular base and an apex directly above the centre; its side unrolls into a sector of a circle." },
  { term: "Slant height (s)", def: "the distance from the apex down the curved surface to the edge of the base. It is the radius of the unrolled sector, and it is the height-like length in πrs." },
  { term: "Vertical height (h)", def: "the straight-down distance from apex to base centre, inside the cone. Volume (Lesson L7) uses h; surface area uses s." },
  { term: "Lateral surface area of a cone", def: "the curved part alone: πrs. Think ice-cream cone, party hat, lampshade (open cones have no base circle at all)." },
];

export const C10U02L4_TEACHING = {
  workedExample:
    "A right cone has radius 3 cm and slant height 5 cm. Find its total surface area. Step 1: Base: π x 3² = 9π cm2. Step 2: Curved side: πrs = π x 3 x 5 = 15π cm2. Step 3: SA = 9π + 15π = 24π ≈ 75.40 cm2. Where did the 5 come from? Unroll the cone: the side becomes a sector whose radius is the slant height - the length from the apex down the surface to the rim. That is why s, not h, appears in the formula.",
  selfExplanation: {
    prompt: "Why does the cone's lateral term use the slant height and not the vertical height?",
    choices: [
      "The unrolled side is a sector whose radius is the slant height - the vertical height never touches the curved surface",
      "The slant height is always bigger, and surface area needs the bigger number",
    ],
    answer: "The unrolled side is a sector whose radius is the slant height - the vertical height never touches the curved surface",
  },
  paired: "Cone, r = 6 cm, s = 11 cm -> base 36π + side π x 6 x 11 = 66π; SA = 102π ≈ 320.44 cm2",
  faded:
    "\"Cone, r = 4 cm, s = 6 cm: SA = 16π + π x 4 x ___ = 16π + 24π = ___π ≈ ___ cm2\" -> 6; 40π ≈ 125.66 cm2",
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
  },
  {
    n: 6, type: "mc",
    question: "A right cone has radius 7 cm and slant height 10 cm. Its total surface area is:",
    choices: ["373.85 cm2", "219.91 cm2", "439.82 cm2", "153.94 cm2"], answer: "373.85 cm2",
    hints: [
      "Base plus side, in π form.",
      "Base: 49π ≈ 153.94 - that is option D, the base ALONE. Side: π x 7 x 10 = 70π ≈ 219.91 - option B, the side alone. Option C doubled the side term.",
      "SA = 49π + 70π = 119π ≈ ___ cm2.",
    ],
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
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sofia's problem: \"A right cone has radius 6 cm and vertical height 8 cm. Find its total surface area.\" Sofia writes: SA = π(36) + π(6)(8) = 36π + 48π = 84π ≈ 263.89 cm2. Find Sofia's mistake and write the correct surface area.",
    answer: "301.59 cm2 - Sofia used the vertical height 8 where the formula needs the SLANT height; s = √(36 + 64) = 10, so side = π x 6 x 10 = 60π and SA = 36π + 60π = 96π ≈ 301.59 cm2", accept: ["Sofia used the vertical height 8 where the formula needs the SLANT height. s = √(36 + 64) = 10, so side = π x 6 x 10 = 60π and SA = 36π + 60π = 96π ≈ 301.59 cm2.", "301.59 cm²", "96π", "96pi"],
    hints: [
      "Sofia's arithmetic is correct - so the error is a substitution. Which length did she put in the s slot, and which length belongs there?",
      "She used h = 8. The formula needs s. Build it: s = √(6² + 8²).",
      "Correct: s = 10; side = π x 6 x 10 = 60π; SA = 36π + 60π = 96π ≈ ___ cm2.",
    ],
    wrongFeedback:
      "πrs takes the SLANT height - the length that lies on the curved surface and becomes the sector's radius. The vertical height lives inside the cone; build the slant height from it with Pythagoras first.",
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
  },
];
