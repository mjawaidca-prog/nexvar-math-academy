// Lesson C10U02 L8 - transcribed from curriculum/content/C10U02-surface-area-volume.md
import type { PracticeItem } from "../u04";
import type { C10U02LessonData } from "./index";

export const C10U02L8_GOAL =
  "I can look at any problem in this unit and choose correctly: surface area or volume, which solid, which height (slant or vertical), which faces exist - then execute, and run any of the formulas backwards to find an unknown dimension.";

export const C10U02L8_VOCAB = [
  { term: "Decision first", def: "before calculating, state: covers or fills? (units2 or units3), which solid(s), which height, open or closed. Four answers, THEN arithmetic." },
  { term: "Working backwards", def: "when the surface area or volume is given, substitute the known values and divide out the known factors to free the unknown dimension; always verify by substituting back." },
];

export const C10U02L8_TEACHING: C10U02LessonData["teaching"] = {
  workedExample:
    "\"A conical tent (with a floor) has radius 4 m and slant height 7 m. How much canvas is in the tent?\" Decision: canvas COVERS -> surface area. Solid: cone, CLOSED (floor). Height: slant (given). Execute: SA = π x 16 + π x 4 x 7 = 16π + 28π = 44π ≈ 138.23 m2. Second example, same numbers, different question: \"How much air does the tent hold, if its vertical height is 5.7 m?\" Decision: holds -> volume; cone; VERTICAL height. Execute: V = 1/3 x π x 16 x 5.7 = 30.4π ≈ 95.50 m3. Same tent, two different questions, two different heights (√(7² − 4²) = √33 ≈ 5.7 — the two heights are locked together by Pythagoras) - the decision routine is what keeps them apart.",
  selfExplanation: {
    prompt:
      "A problem gives a pyramid's base edge, vertical height, and slant height, and asks for the volume. The slant height is...",
    choices: [
      "Needed, for the base area",
      "A distractor - volume takes the vertical height; the slant height was included to test the sort",
      "Because the slant height is needed to find the pyramid's base area",
    ],
    answer: "A distractor - volume takes the vertical height; the slant height was included to test the sort",
  },
  paired: "A closed cylinder, r = 5 cm, h = 7 cm: decide, then find the SA -> SA; both terms: 2π x 25 + 2π x 5 x 7 = 50π + 70π = 120π ≈ 376.99 cm2",
  faded:
    "\"Sphere, r = 2 cm - find the VOLUME: V = (4/3)π x ___ = ___π ≈ ___ cm3\" -> 8; (32/3)π ≈ 33.51 cm3",
  visuals: {
    workedExample: {
      kind: "circle",
      radius: { label: "r = 4 m" },
      caption:
        "The tent's base circle, radius 4 m. Question one asks for CANVAS — a cover, so surface area, with the slant height 7 m: SA = π × 16 + π × 4 × 7 = 44π ≈ 138.23 m². Question two asks for AIR — a fill, so volume, with the VERTICAL height 5.7 m: V = ⅓ × π × 16 × 5.7 = 30.4π ≈ 95.50 m³. Same tent, same circle — the question's verb chooses the formula, and each formula takes its own height.",
    },
    paired: {
      kind: "circle",
      radius: { label: "r = 5 cm" },
      caption:
        "The closed cylinder's base, radius 5 cm. 'Closed' prices both ends plus the side: SA = 2π × 25 + 2π × 5 × 7 = 120π ≈ 376.99 cm².",
    },
  },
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
    wrongFeedback:
      "Pairs 21, 35 and 15: SA = 2(21 + 35 + 15) = 142 cm2. 71 cm2 is one of each face undoubled; 105 is the volume 7 x 3 x 5 - covering and filling are different jobs.",
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 7, h: 3, sideLabels: ["7 cm", "3 cm", "7 cm", "3 cm"], label: "a 7 × 3 face — appears twice" },
        { preset: "rectangle", w: 7, h: 5, sideLabels: ["7 cm", "5 cm", "7 cm", "5 cm"], label: "a 7 × 5 face — appears twice" },
        { preset: "rectangle", w: 3, h: 5, sideLabels: ["3 cm", "5 cm", "3 cm", "5 cm"], label: "a 3 × 5 face — appears twice" },
      ],
      caption:
        "The 7 by 3 by 5 prism's three face pairs, drawn separately. This item asks for SURFACE AREA — a cover: area each pair, double it, and add.",
    },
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
    wrongFeedback:
      "This FILLS, so volume: B = π(16) = 16π, V = 16π x 6 = 96π ≈ 301.59 cm3. A surface-area total would answer a covering question that was not asked.",
    visual: {
      kind: "circle",
      radius: { label: "r = 4 cm" },
      caption:
        "The cylinder's base, radius 4 cm. This item asks for VOLUME — a fill: stack the base through the height, 6 cm. V = π × 16 × 6 = ?.",
    },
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
    wrongFeedback:
      "Isolate the cube: r cubed = 288 x 3/4 = 216, and 6 cubed = 216, so r = 6 cm. Taking a square root, or testing 8 (512), skips the cube structure of the sphere formula.",
    visual: {
      kind: "circle",
      radius: { label: "r = ?" },
      caption:
        "The sphere's great circle — with its radius as the ?. The volume is given: 288π cm³. Run V = (4/3)πr³ backwards: divide out (4/3)π, then cube-root what remains. Read the radius off the choices.",
    },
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
    wrongFeedback:
      "Paint = closed surface area: ends 2π(2.25) = 4.5π plus side 2π(1.5)(4) = 12π gives 16.5π ≈ 51.84 m2. Omitting an end, or using the diameter 3 as r, drops or inflates a term.",
    visual: {
      kind: "circle",
      radius: { label: "r = 1.5 m" },
      caption:
        "One end of the closed tank, radius 1.5 m. Paint covers the OUTSIDE of a CLOSED tank: two of these circles plus the lateral rectangle, height 4 m. Painting is a cover — surface area, not volume.",
    },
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
    wrongFeedback:
      "Base 81π plus side π(9)(12) = 108π gives 189π ≈ 593.76 cm2. Slant 12 is given, so no Pythagoras - substituting a vertical height answers a different cone.",
    visual: {
      kind: "circle",
      radius: { label: "r = 9 cm" },
      caption:
        "The cone's base, radius 9 cm. The total is this circle plus the curved side with slant height 12 cm: π × 81 + π × 9 × 12. The curved side itself is not drawn.",
    },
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
    wrongFeedback:
      "B = 64, V = 1/3 x 64 x 3 = 64 cm3. 192 cm3 is the matching prism - the pyramid's 1/3 is the graded step, and the vertical height 3 is the right height for volume here.",
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "square", sideLabels: ["8 cm", "8 cm", "8 cm", "8 cm"], areaLabel: "?", label: "the pyramid's base" },
      ],
      caption:
        "The pyramid's base: an 8 cm square, area ?. This item asks for VOLUME: a pyramid holds one third of its prism, with the VERTICAL height, 3 cm: V = ⅓ × ? × 3. Compute, then read it off the choices.",
    },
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
    wrongFeedback:
      "Cube first: r cubed = 1000, V = (4/3)π(1000) = (4000/3)π ≈ 4188.79 ft3. Using r squared (100) gives a surface-scale answer - volume needs the radius three times.",
    visual: {
      kind: "circle",
      radius: { label: "r = 10 ft" },
      caption:
        "The spherical tank's great circle, radius 10 ft. Volume fills: V = (4/3)π × 10³ — cube the radius first: 10³ = 1000.",
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ben's problem: \"Find the volume of a right cone with radius 3 cm and vertical height 4 cm.\" Ben writes: V = 1/3 x π x 3 x 4 = 4π ≈ 12.57 cm3. Find Ben's mistake and write the correct volume.",
    answer: "37.70 cm3 - Ben used the radius UNSQUARED; he substituted r where the formula needs r² (his middle step multiplies π by 3 instead of by 3² = 9). Correct: V = 1/3 x π x 9 x 4 = 1/3 x 36π = 12π ≈ 37.70 cm3", accept: ["Ben used the radius UNSQUARED - he substituted r where the formula needs r² (his middle step multiplies π by 3 instead of by 3² = 9). Correct: V = 1/3 x π x 9 x 4 = 1/3 x 36π = 12π ≈ 37.70 cm3."],
    hints: [
      "Read Ben's substitution against the formula (1/3)πr²h, symbol by symbol. One symbol was dropped.",
      "πr²h needs π x 9 x 4 before the 1/3 - Ben's line has π x 3 x 4. His answer is exactly one third of the correct one... because he lost a factor of 3 = the radius itself.",
      "Correct: V = 1/3 x π x 9 x 4 = 12π ≈ ___ cm3.",
    ],
    wrongFeedback:
      "Read your substitution against the formula symbol by symbol: 1/3 · π · r² · h. Ben's line has r where r² belongs - find the missing square before you compute anything.",
    visual: {
      kind: "circle",
      radius: { label: "r = 3 cm" },
      caption:
        "The cone's base, radius 3 cm. Ben substituted the radius where the formula needs r² — his middle step multiplies π by 3 instead of by 9. Rebuild it: V = ⅓ × π × 3² × 4 = ?. A cone problem, a cylinder's one-third, and a squared radius — all three decisions in one item.",
    },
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
    wrongFeedback:
      "Volumes ADD in full across a join - nothing is hidden inside a volume sum: prism 144 + roof 1/3 x 48 x 2 = 32 gives 176 m3. Dropping the roof's 1/3 (giving 240) fills the prism above the roof as well.",
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 8, h: 6, sideLabels: ["8 m", "6 m", "8 m", "6 m"], areaLabel: "?", label: "the barn's footprint (shared base)" },
      ],
      caption:
        "The footprint both parts of the barn share: 8 m by 6 m, area ?. The walls are a prism stacked 3 m tall on this footprint; the roof is a pyramid on the SAME footprint with vertical height 2 m, holding one third of its prism. Total volume = the stack plus the third.",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A closed right cylinder has surface area 188.50 cm2 (that is, 60π cm2) and radius 3 cm. Find its height.",
    answer: "7 cm", accept: ["7"],
    hints: [
      "Substitute into the SA formula with h unknown. Which term is a pure number (in π form), and which term carries the h?",
      "60π = 18π + 6πh. Clear the added term first: 42π = 6πh.",
      "h = 42π / 6π = ___ cm. (Verify: 2π x 9 + 2π x 3 x 7 = 18π + 42π = 60π.)",
    ],
    wrongFeedback:
      "Undo the surface area piece by piece: the two ends give 2π(3²) = 18π of the 60π, leaving 42π for the side 2π(3)h = 6πh. So h = 42π / 6π = 7 cm.",
    visual: {
      kind: "circle",
      radius: { label: "r = 3 cm" },
      caption:
        "The cylinder's base, radius 3 cm — and the surface area is given: 60π cm². Run the census backwards: the two ends take 2 × 9π = 18π of it, the side takes what is left, and the side is 2π × 3 × h. The height is ?.",
    },
  },
];
