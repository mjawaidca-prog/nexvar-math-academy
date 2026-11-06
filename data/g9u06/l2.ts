// Lesson G9U06 L2 - transcribed from curriculum/content/G9U06-composite-solids.md
import type { PracticeItem } from "../u04";
import type { G9U06LessonData } from "./index";

export const G9U06L2_GOAL =
  "I can find the volume of a composite solid by splitting it into prisms, pyramids and cylinders, then ADDING the parts' volumes - or SUBTRACTING a part that was cut away. Unlike surface area, volume never needs a 'join correction': the parts fill space exactly once each. (Formulas provided: rectangular prism V = l x w x h; triangular prism V = (area of triangular base) x length; cylinder V = pi x r^2 x h, with pi = 3.14; pyramid V = (1/3) x (area of base) x height.)";

export const G9U06L2_VOCAB = [
  { term: "Volume", def: "the amount of space a solid fills, in CUBIC units (cm3, m3)." },
  { term: "Decompose", def: "to split a complicated solid into simpler solids whose measures you can compute, then combine the results." },
  { term: "Height of a pyramid", def: "the PERPENDICULAR distance from the pyramid's base to its apex (top point). It is not the slant height from L1; volume uses this one." },
];

export const G9U06L2_TEACHING: G9U06LessonData["teaching"] = {
  workedExample:
    "The step block from L1: bottom prism 10 cm x 6 cm x 4 cm, top prism 4 cm x 6 cm x 3 cm. Find its volume. Step 1: Volume counts filled space. The two prisms fill DIFFERENT space - where they touch, they share a boundary, not a region. Nothing is double-counted. Step 2: V(bottom) = 10 x 6 x 4 = 240 cm3. V(top) = 4 x 6 x 3 = 72 cm3. Step 3: V = 240 + 72 = 312 cm3. Say it plainly: in L1 the join patch had to be REMOVED TWICE from surface area, because it was surface that stopped existing. For volume, the patch is just the border between two filled regions - you add the parts and you are done.",
  selfExplanation: {
    prompt: "For which measure do you subtract twice the join: surface area, volume, or both?",
    choices: [
      "Both - the join always costs double",
      "Surface area only",
      "Volume only - surface area counts the join once",
    ],
    answer: "Surface area only",
  },
  paired: "Two stacked boxes with the same footprint: lower 8 x 5 x 2, upper 8 x 5 x 3. -> V = 80 + 120 = 200 cm3 (check: one 8 x 5 x 5 prism = 200)",
  faded:
    "\"A channel is cut through a block 10 cm x 8 cm x 6 cm. The removed piece is 4 cm x 8 cm x 3 cm. V(block) = 480; V(removed) = ___; V(remaining) = 480 - ___ = ___ cm3\" -> 96; 96; 384 cm3",
};

export const G9U06L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A solid is two rectangular prisms joined end to end: one measures 6 cm x 4 cm x 5 cm, the other 3 cm x 4 cm x 2 cm. Find the volume.",
    answer: "144 cm3", accept: ["144", "144 cm³"],
    hints: [
      "Two parts, one operation - add or subtract?",
      "V1 = 6 x 4 x 5 = 120; V2 = 3 x 4 x 2 = 24.",
      "120 + 24 = 144 cm3.",
    ],
    wrongFeedback:
      "Add the two prism volumes - volume never takes a join correction; the join is not missing volume. The parts total 144 cm3.",
  },
  {
    visual: {"kind": "circle", "radius": {"label": "r = 5 m"}, "caption": "The water tank's base: a circle of radius 5 m. The tank's volume is this circle's area carried up through its height of 4 m (V = πr²h) — the circle is the cross-section the cylinder formula extrudes. The slab beneath it (12 m × 12 m × 2 m) is a separate rectangular volume; add the two volumes. No join correction exists for volume."},
    n: 2, type: "short",
    question: "A circular water tank with radius 5 m and height 4 m stands on a square concrete slab 12 m x 12 m x 2 m thick. Find the total volume (tank capacity plus slab). (Use pi = 3.14.)",
    answer: "602 m3", accept: ["602", "602 m³"],
    hints: [
      "Which formula belongs to the tank, and which to the slab?",
      "Tank: pi x r^2 x h = 3.14 x 25 x 4 = 314. Slab: l x w x h = 288.",
      "314 + 288 = 602 m3.",
    ],
    wrongFeedback:
      "Volumes add - the tank sits on the slab, nothing is removed: cylinder 3.14 x 25 x 4 = 314 plus the slab's 288 gives 602 m3.",
  },
  {
    n: 3, type: "mc",
    question: "A square pyramid has base 6 cm x 6 cm and height 4 cm. Its volume is:",
    choices: ["144 cm3", "72 cm3", "48 cm3", "24 cm3"], answer: "48 cm3",
    hints: [
      "What fraction of the matching prism does a pyramid fill?",
      "Prism would be 36 x 4 = 144; the pyramid takes one-third of that. Option A forgot the third; option B used one-half.",
      "144 / 3 = 48 cm3.",
    ],
    wrongFeedback:
      "A pyramid is one-third of the matching prism: (1/3) x 36 x 4 = 48 cm3. Forgetting the 1/3 gives 144 - the prism's volume, not the pyramid's.",
  },
  {
    visual: {"kind": "circle", "radius": {"label": "r = 3 m"}, "caption": "The feed bin's base circle, radius 3 m: square the radius FIRST (3² = 9), then π × 9 × the height 5 m is the bin's volume. The pad (8 m × 8 m × 1 m) is added as a plain box volume. Volumes of parts that fill different space are simply added."},
    n: 4, type: "short",
    question: "A cylindrical feed bin with radius 3 m and height 5 m stands on a rectangular pad 8 m x 8 m x 1 m. Find the total volume of the bin plus the pad. (Use pi = 3.14.)",
    answer: "205.3 m3", accept: ["205.3", "205.3 m³"],
    hints: [
      "Name the two parts and their formulas.",
      "Bin: 3.14 x 3^2 x 5 = 3.14 x 45 = 141.3. Pad: 8 x 8 x 1 = 64.",
      "141.3 + 64 = 205.3 m3.",
    ],
    wrongFeedback:
      "Add the parts: pad 8 x 8 x 1 = 64; bin 3.14 x 9 x 5 = 141.3; total 205.3 m3. Volume takes no join correction.",
  },
  {
    n: 5, type: "short",
    question: "A rectangular block 12 cm x 10 cm x 5 cm has a rectangular channel cut straight through it. The removed piece measures 4 cm x 10 cm x 2 cm. Find the volume that remains.",
    answer: "520 cm3", accept: ["520", "520 cm³"],
    hints: [
      "The channel is space that is NO LONGER there - add or subtract?",
      "Whole block: 12 x 10 x 5 = 600. Removed: 4 x 10 x 2 = 80.",
      "600 - 80 = 520 cm3.",
    ],
    wrongFeedback:
      "Subtract the channel: block 12 x 10 x 5 = 600; the remaining solid is 520 cm3, so the channel removed 80. A cut-out part is subtracted once.",
  },
  {
    visual: {"kind": "polygons", "shapes": [{"preset": "rightTriangle", "w": 6, "h": 3, "sideLabels": [null, "6 m", "3 m"], "label": "one triangular end of the ramp"}], "caption": "The ramp's triangular end: base 6 m, height 3 m. A triangular prism's volume is this triangle's AREA carried along the prism's length — here the full 10 m length of the platform it leans on. Find the triangle's area first; that area, times the length, is the ramp. Add the platform's own box volume."},
    n: 6, type: "short",
    question: "A skateboard platform is a rectangular prism 10 m long x 6 m wide x 3 m high. Against one long side sits a ramp shaped as a triangular prism: triangular ends with base 6 m and height 3 m, running the full 10 m length. Find the total volume.",
    answer: "270 m3", accept: ["270", "270 m³"],
    hints: [
      "The ramp's formula starts with the area of which face?",
      "Triangle: (1/2)(6)(3) = 9; times the length 10 gives 90. Platform: 10 x 6 x 3 = 180.",
      "180 + 90 = 270 m3.",
    ],
    wrongFeedback:
      "Platform 10 x 6 x 3 = 180 plus the ramp, a triangular prism - remember its 1/2. The two volumes total 270 m3.",
  },
  {
    n: 7, type: "mc",
    question: "To find the volume of a composite solid, the correct method is to:",
    choices: ["add the surface areas of the parts", "add or subtract the VOLUMES of the parts", "multiply the volumes of the parts", "add the volumes, then subtract twice the join area"], answer: "add or subtract the VOLUMES of the parts",
    hints: [
      "Option D is a real rule - but for which measure?",
      "Twice-the-join belongs to SURFACE AREA. Volume fills space once: parts are simply added (or a cut-away part subtracted).",
      "The method that adds or subtracts the volumes of the parts.",
    ],
    wrongFeedback:
      "Composite volume is built from volumes: add the parts (or subtract a removed part). Surface areas and join patches belong to surface-area problems, not volume.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Jonah's problem: \"Find the volume of a square pyramid with base 9 cm x 9 cm and height 6 cm.\" Jonah writes: V = 9 x 9 x 6 = 486 cm3. Find Jonah's mistake and write the correct volume.",
    answer: "162 cm3 - Jonah used the prism formula", accept: ["Jonah used the PRISM formula. A pyramid fills one-third of the prism with the same base and height: V = (1/3) x 81 x 6 = 162 cm3", "162 cm3"],
    hints: [
      "Jonah's 486 is a perfectly good volume - of which solid?",
      "Of the 9 x 9 x 6 prism. The pyramid with that base and height holds one-third as much: divide by 3.",
      "486 / 3 = 162 cm3.",
    ],
    wrongFeedback:
      "You have found the volume of the box the pyramid sits in. The pyramid itself holds exactly one-third of that: the (1/3) in the formula is not decoration.",
  },
  {
    n: 9, type: "short",
    question: "A planter is built from two open boxes joined end to end and filled level with soil. Box A is 80 cm x 40 cm x 30 cm deep; box B is 50 cm x 40 cm x 30 cm deep. How much soil fills the planter?",
    answer: "156000 cm3", accept: ["156 000 cm3", "156000", "156 000 cm³"],
    hints: [
      "Soil fills volume - two boxes, added. Dimensions are in centimetres, so the answer is in cm3.",
      "A: 80 x 40 x 30 = 96000. B: 50 x 40 x 30 = 60000.",
      "96000 + 60000 = 156000 cm3.",
    ],
    wrongFeedback:
      "Soil fills each open box's interior, so add the two interior volumes: they total 156,000 cm3. Use interior dimensions for a fill volume.",
  },
  {
    visual: {"kind": "circle", "radius": {"label": "r = 2 cm"}, "caption": "The hole's cross-section: a circle of radius 2 cm, drilled straight through the block, so the missing cylinder's height is the block's full 6 cm. The remaining volume is the block's volume MINUS this circle's area carried through 6 cm. A hole is a solid that is not there — subtract its volume, exactly once."},
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A solid block measures 10 cm x 8 cm x 6 cm. A cylindrical hole of radius 2 cm is drilled straight through the block from top to bottom (the hole's height is 6 cm). (Use pi = 3.14.) Find the volume of the block that remains.",
    answer: "404.64 cm3", accept: ["404.64", "404.64 cm³"],
    hints: [
      "The hole is a solid that is NOT there. Which solid, and add or subtract?",
      "Hole = cylinder: pi x r^2 x h = 3.14 x 4 x 6 = 75.36. Block = 480.",
      "480 - 75.36 = 404.64 cm3.",
    ],
    wrongFeedback:
      "The hole is a solid that is NOT there: subtract its volume. Block 10 x 8 x 6 = 480; hole (cylinder) 3.14 x 2^2 x 6 = 75.36; remaining 480 - 75.36 = 404.64 cm3. Volume takes no join correction - but a removed part is subtracted once.",
  },
];
