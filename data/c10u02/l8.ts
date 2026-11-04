// Lesson C10U02 L8 - transcribed from curriculum/content/C10U02-surface-area-volume.md
import type { PracticeItem } from "../u04";

export const C10U02L8_GOAL =
  "I can look at any problem in this unit and choose correctly: surface area or volume, which solid, which height (slant or vertical), which faces exist - then execute, and run any of the formulas backwards to find an unknown dimension.";

export const C10U02L8_VOCAB = [
  { term: "Decision first", def: "before calculating, state: covers or fills? (units2 or units3), which solid(s), which height, open or closed. Four answers, THEN arithmetic." },
  { term: "Working backwards", def: "when the surface area or volume is given, substitute the known values and divide out the known factors to free the unknown dimension (indicator 3.4); always verify by substituting back." },
];

export const C10U02L8_TEACHING = {
  workedExample:
    "\"A conical tent (with a floor) has radius 4 m and slant height 7 m. How much canvas is in the tent?\" Decision: canvas COVERS -> surface area. Solid: cone, CLOSED (floor). Height: slant (given). Execute: SA = π x 16 + π x 4 x 7 = 16π + 28π = 44π ≈ 138.23 m2. Second example, same numbers, different question: \"How much air does the tent hold, if its vertical height is 5 m?\" Decision: holds -> volume; cone; VERTICAL height. Execute: V = 1/3 x π x 16 x 5 = (80/3)π ≈ 83.78 m3. Same tent, two different questions, two different heights - the decision routine is what keeps them apart.",
  selfExplanation: {
    prompt:
      "A problem gives a pyramid's base edge, vertical height, and slant height, and asks for the volume. The slant height is...",
    choices: [
      "Needed, for the base area",
      "A distractor - volume takes the vertical height; the slant height was included to test the sort",
    ],
    answer: "A distractor - volume takes the vertical height; the slant height was included to test the sort",
  },
  paired: "A closed cylinder, r = 6 cm, h = 6 cm: decide, then find the SA -> SA; both terms: 2π x 36 + 2π x 6 x 6 = 72π + 72π = 144π ≈ 452.39 cm2",
  faded:
    "\"Sphere, r = 2 cm - find the VOLUME: V = (4/3)π x ___ = ___π ≈ ___ cm3\" -> 8; (32/3)π ≈ 33.51 cm3",
};

export const C10U02L8_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find the surface area of a rectangular prism measuring 7 cm by 3 cm by 5 cm.",
    answer: "142 cm2", accept: ["142 cm²"],
    hints: [
      "Covers or fills? Then face pairs.",
      "Pairs: 7 x 3 = 21, 7 x 5 = 35, 3 x 5 = 15.",
      "SA = 2(21 + 35 + 15) = 2 x 71 = ___ cm2.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Find the volume of a right cylinder with radius 4 cm and height 6 cm.",
    answer: "301.59 cm3", accept: ["301.59 cm³", "96π", "96pi"],
    hints: [
      "Fills - round prism: B x h.",
      "B = π x 16 = 16π.",
      "V = 16π x 6 = 96π ≈ ___ cm3.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "A sphere has volume 288π cm3. Its radius is:",
    choices: ["4 cm", "6 cm", "8 cm", "12 cm"], answer: "6 cm",
    hints: [
      "Set up (4/3)πr³ = 288π and isolate r³ before reaching for a root.",
      "r³ = 288 x 3/4 = 216. Test the options by cubing: 4³ = 64, 6³ = 216, 8³ = 512.",
      "r = cube root of 216 = ___ cm.",
    ],
  },
  {
    n: 4, type: "short",
    question: "A closed cylindrical tank (both ends) with radius 1.5 m and height 4 m is to be painted on the outside. What area is painted?",
    answer: "51.84 m2", accept: ["51.84 m²", "16.5π", "16.5pi"],
    hints: [
      "Paint covers -> SA, closed -> both terms. Decide first, then compute.",
      "Ends: 2π x 2.25 = 4.5π. Side: 2π x 1.5 x 4 = 12π.",
      "SA = 4.5π + 12π = 16.5π ≈ ___ m2.",
    ],
  },
  {
    n: 5, type: "short",
    question: "Find the total surface area of a right cone with radius 9 cm and slant height 12 cm.",
    answer: "593.76 cm2", accept: ["593.76 cm²", "189π", "189pi"],
    hints: [
      "Total = base + curved. Slant is given - no inside triangle needed.",
      "Base: 81π. Side: π x 9 x 12 = 108π.",
      "SA = 81π + 108π = 189π ≈ ___ cm2.",
    ],
  },
  {
    n: 6, type: "mc",
    question: "A right square pyramid has base edge 8 cm and vertical height 3 cm. Its volume is:",
    choices: ["64 cm3", "192 cm3", "128 cm3", "96 cm3"], answer: "64 cm3",
    hints: [
      "Volume of a pyramid: B, vertical height, and the factor the prism doesn't have.",
      "B = 64. Option B (192) is the matching prism - the 1/3 is missing.",
      "V = 1/3 x 64 x 3 = ___ cm3.",
    ],
  },
  {
    n: 7, type: "short",
    question: "A spherical water-tank has radius 10 ft. Find its volume.",
    answer: "4188.79 ft3", accept: ["4188.79 ft³", "(4000/3)π", "(4000/3)pi"],
    hints: [
      "Sphere volume: (4/3)πr³ - cube first.",
      "r³ = 1000; (4/3) x 1000 = 4000/3.",
      "V = (4000/3)π ≈ ___ ft3.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ben's problem: \"Find the volume of a right cone with radius 3 cm and vertical height 4 cm.\" Ben writes: V = 1/3 x π x 3 x 4 = 4π ≈ 12.57 cm3. Find Ben's mistake and write the correct volume.",
    answer: "37.70 cm3 - Ben used the radius UNSQUARED; he substituted r where the formula needs r² (his middle step multiplies π by 3 instead of by 3² = 9). Correct: V = 1/3 x π x 9 x 4 = 1/3 x 36π = 12π ≈ 37.70 cm3", accept: ["Ben used the radius UNSQUARED - he substituted r where the formula needs r² (his middle step multiplies π by 3 instead of by 3² = 9). Correct: V = 1/3 x π x 9 x 4 = 1/3 x 36π = 12π ≈ 37.70 cm3.", "37.70 cm³", "12π", "12pi"],
    hints: [
      "Read Ben's substitution against the formula (1/3)πr²h, symbol by symbol. One symbol was dropped.",
      "πr²h needs π x 9 x 4 before the 1/3 - Ben's line has π x 3 x 4. His answer is exactly one third of the correct one... because he lost a factor of 3 = the radius itself.",
      "Correct: V = 1/3 x π x 9 x 4 = 12π ≈ ___ cm3.",
    ],
    wrongFeedback:
      "Read your substitution against the formula symbol by symbol: 1/3 · π · r² · h. Ben's line has r where r² belongs - find the missing square before you compute anything.",
  },
  {
    n: 9, type: "short",
    question: "A small barn is a rectangular prism 8 m long, 6 m wide, and 3 m tall, topped by a right pyramid roof whose base is the 8 m by 6 m top of the prism and whose vertical height is 2 m. Find the total volume of the barn (walls plus roof space).",
    answer: "176 m3", accept: ["176 m³"],
    hints: [
      "Two volumes, added. The join does NOT hide volume - volumes of parts always add in full.",
      "Prism: 8 x 6 x 3 = 144. Roof: 1/3 x (8 x 6) x 2 = 1/3 x 96 = 32.",
      "V = 144 + 32 = ___ m3.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A closed right cylinder has surface area 188.50 cm2 (that is, 60π cm2) and radius 3 cm. Find its height.",
    answer: "7 cm",
    hints: [
      "Substitute into the SA formula with h unknown. Which term is a pure number (in π form), and which term carries the h?",
      "60π = 18π + 6πh. Clear the added term first: 42π = 6πh.",
      "h = 42π / 6π = ___ cm. (Verify: 2π x 9 + 2π x 3 x 7 = 18π + 42π = 60π.)",
    ],
  },
];
