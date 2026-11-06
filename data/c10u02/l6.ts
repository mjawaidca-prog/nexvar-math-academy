// Lesson C10U02 L6 - transcribed from curriculum/content/C10U02-surface-area-volume.md
import type { PracticeItem } from "../u04";
import type { C10U02LessonData } from "./index";

export const C10U02L6_GOAL =
  "I can find the volume of any right prism as V = (area of base) x (length), and the volume of a right pyramid with the same base and height as exactly one third of it - V = 1/3 x (area of base) x (vertical height) - and work backwards from a volume to a missing dimension.";

export const C10U02L6_VOCAB = [
  { term: "Volume", def: "the space a solid occupies (or holds), in CUBIC units (cm3, m3, ft3). It answers \"how much fits inside?\"" },
  { term: "Base area (B)", def: "the area of the prism's or pyramid's base polygon, the starting point of every volume formula in this lesson." },
  { term: "Vertical height (of a pyramid)", def: "the straight-down distance from apex to base, through the inside. Volume uses THIS height - the slant height returns to its surface-area job only." },
  { term: "One-third relationship", def: "a pyramid holds exactly 1/3 of a prism with the same base and height; a cone holds exactly 1/3 of its cylinder (Lesson L7)." },
];

export const C10U02L6_TEACHING: C10U02LessonData["teaching"] = {
  workedExample:
    "Sketch and label first. A right triangular prism has a triangular base with base 6 cm and height 4 cm; the prism is 10 cm long. Find its volume. Step 1: Base area: B = 1/2 x 6 x 4 = 12 cm2. Step 2: V = B x length = 12 x 10 = 120 cm3. For a rectangular prism this is the familiar l x w x h wearing its general form: B = l x w, then x h.",
  selfExplanation: {
    prompt: "Why does the prism formula multiply the base area by the length?",
    choices: [
      "Each 1 cm slice along the length is a copy of the base - the volume is the base area, stacked length-many times",
      "Because all volume formulas multiply three numbers",
      "Because stacking copies of the base works only for prisms with square bases",
    ],
    answer: "Each 1 cm slice along the length is a copy of the base - the volume is the base area, stacked length-many times",
  },
  paired: "Rectangular prism 8 cm by 3 cm by 5 cm -> B = 24; V = 24 x 5 = 120 cm3",
  faded:
    "\"Triangular prism: triangle base 8 cm, triangle height 5 cm, length 7 cm. B = 1/2 x 8 x 5 = 20 cm2; V = 20 x 7 = ___ cm3\" -> 140 cm3",
  visuals: {
    workedExample: {
      kind: "polygons",
      shapes: [
        { preset: "isoscelesTriangle", sideLabels: [null, "6 cm", null], dashedHeight: { label: "4 cm" }, areaLabel: "12 cm²", label: "the triangular base" },
      ],
      caption:
        "The prism's base: a triangle with base 6 cm and height 4 cm, area ½ × 6 × 4 = 12 cm². Volume stacks this base through the prism's 10 cm length — 10 layers of the base, each 1 cm thick: V = 12 × 10 = 120 cm³.",
    },
    paired: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 8, h: 3, sideLabels: ["8 cm", "3 cm", "8 cm", "3 cm"], areaLabel: "24 cm²", label: "the rectangular base" },
      ],
      caption:
        "The base: 8 × 3 = 24 cm². Stack it through the prism's 5 cm height — 5 layers of this base: V = 24 × 5 = 120 cm³.",
    },
  },
};

export const C10U02L6_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find the volume of a rectangular prism measuring 9 cm by 5 cm by 4 cm.",
    answer: "180 cm3", accept: ["180 cm³"],
    hints: [
      "Base area first, then stack it. Which face do you take as the base?",
      "B = 9 x 5 = 45; the remaining dimension is the length.",
      "V = 45 x 4 = ___ cm3.",
    ],
    wrongFeedback:
      "B = 9 x 5 = 45, stacked through 4: V = 45 x 4 = 180 cm3. Any order of 9, 5 and 4 multiplies to the same volume - a different total means an arithmetic slip, not a formula choice.",
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 9, h: 5, sideLabels: ["9 cm", "5 cm", "9 cm", "5 cm"], areaLabel: "?", label: "the rectangular base" },
      ],
      caption:
        "The prism's base, 9 cm by 5 cm, area ?. Volume stacks this base through the remaining dimension, 4 cm — 4 layers of the base. V = ? × 4.",
    },
  },
  {
    n: 2, type: "short",
    question: "A right square pyramid has base edge 5 cm and vertical height 6 cm. Find its volume.",
    answer: "50 cm3", accept: ["50 cm³"],
    hints: [
      "Pyramid - which of the three volume ingredients change compared with a prism?",
      "B = 25; the pyramid takes 1/3 of B x h.",
      "V = 1/3 x 25 x 6 = 1/3 x 150 = ___ cm3.",
    ],
    wrongFeedback:
      "Pyramids take a third: V = 1/3 x 25 x 6 = 50 cm3. 150 cm3 is the matching prism - the 1/3 is the mark this item grades.",
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "square", sideLabels: ["5 cm", "5 cm", "5 cm", "5 cm"], areaLabel: "?", label: "the pyramid's base" },
      ],
      caption:
        "The pyramid's base: a 5 cm square, area ?. The pyramid's volume is ONE THIRD of the prism built on this base with the same vertical height, 6 cm: V = ⅓ × ? × 6.",
    },
  },
  {
    n: 3, type: "mc",
    question: "A right pyramid and a right prism have the same base area and the same height. The volume of the pyramid is:",
    choices: [
      "equal to the prism's volume",
      "three times the prism's volume",
      "one third of the prism's volume",
      "one half of the prism's volume",
    ],
    wrongFeedback:
      "Three pyramid-fulls fill the matching prism, so one pyramid is ONE THIRD of the prism - not equal, not triple, not half. The prism is the whole; the pyramid is one of its three equal parts.",
    answer: "one third of the prism's volume",
    hints: [
      "Recall the one-third relationship from this lesson's goal: how many pyramid-fulls fill the prism?",
      "Three - so one pyramid is one out of three equal parts of the prism.",
      "The pyramid's volume is ___ of the prism's.",
    ],
  },
  {
    n: 4, type: "short",
    question: "A triangular-prism chocolate package has a triangular end with base 9 cm and height 4 cm, and the package is 20 cm long. Find the volume of the package.",
    answer: "360 cm3", accept: ["360 cm³"],
    hints: [
      "Volume of a prism: B first. The base here is which shape?",
      "B = 1/2 x 9 x 4 = 18 cm2.",
      "V = 18 x 20 = ___ cm3.",
    ],
    wrongFeedback:
      "B first with this triangle: B = 1/2 x 9 x 4 = 18 cm2, then V = 18 x 20 = 360 cm3. Reusing the worked example's triangle (B = 12) answers a different package.",
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "isoscelesTriangle", sideLabels: [null, "9 cm", null], dashedHeight: { label: "4 cm" }, areaLabel: "?", label: "the triangular end" },
      ],
      caption:
        "The package's triangular end: base 9 cm, height 4 cm dashed, area ?. Volume stacks this end through the package's 20 cm length — 20 layers of the end.",
    },
  },
  {
    n: 5, type: "short",
    question: "A right pyramid has a rectangular base 8 cm by 5 cm and a vertical height of 9 cm. Find its volume.",
    answer: "120 cm3", accept: ["120 cm³"],
    hints: [
      "B for a rectangle, then the pyramid's factor.",
      "B = 40. V = 1/3 x 40 x 9.",
      "V = 1/3 x 360 = ___ cm3.",
    ],
    wrongFeedback:
      "B = 8 x 5 = 40, then the pyramid's third: V = 1/3 x 40 x 9 = 120 cm3. 360 cm3 fills the prism around it - the 1/3 was dropped.",
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 8, h: 5, sideLabels: ["8 cm", "5 cm", "8 cm", "5 cm"], areaLabel: "?", label: "the pyramid's base" },
      ],
      caption:
        "The pyramid's base, 8 cm by 5 cm, area ?. A pyramid holds one third of its prism: V = ⅓ × ? × the vertical height, 9 cm.",
    },
  },
  {
    n: 6, type: "mc",
    question: "A right triangular prism has a triangular base with base 10 cm and height 6 cm; the prism is 7 cm long. Its volume is:",
    choices: ["210 cm3", "420 cm3", "600 cm3", "105 cm3"], answer: "210 cm3",
    hints: [
      "B first - and the base is a triangle, so watch for its 1/2.",
      "B = 1/2 x 10 x 6 = 30. Option B (420) multiplied all three numbers raw, skipping the triangle's 1/2; option D applied 1/2 twice.",
      "V = 30 x 7 = ___ cm3.",
    ],
    wrongFeedback:
      "B = 1/2 x 10 x 6 = 30, so V = 30 x 7 = 210 cm3. 420 multiplied 10 x 6 x 7 raw, skipping the triangle's 1/2; 105 applied the 1/2 twice.",
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "isoscelesTriangle", sideLabels: [null, "10 cm", null], dashedHeight: { label: "6 cm" }, areaLabel: "?", label: "the triangular base" },
      ],
      caption:
        "The prism's triangular base: base 10 cm, height 6 cm dashed, area ?. Stack it through the prism's 7 cm length for the volume, then read it off the choices.",
    },
  },
  {
    n: 7, type: "short",
    question: "A storage bin is a rectangular prism 4 ft long, 3 ft wide, and 2.5 ft tall. How many cubic feet does it hold?",
    answer: "30 ft3", accept: ["30 ft³"],
    hints: [
      "\"How many cubic feet does it hold\" - volume of a box.",
      "V = 4 x 3 x 2.5. Multiply in a friendly order: 4 x 2.5 = 10 first.",
      "V = 10 x 3 = ___ ft3.",
    ],
    wrongFeedback:
      "Volume of a box multiplies all three dimensions: 4 x 3 x 2.5 = 30 ft3. Stopping at a face area (for example 4 x 3 = 12) measures a wall, not what the bin holds.",
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 4, h: 3, sideLabels: ["4 ft", "3 ft", "4 ft", "3 ft"], areaLabel: "?", label: "the bin's base" },
      ],
      caption:
        "The bin's base, 4 ft by 3 ft, area ?. The bin holds layers of this base stacked 2.5 ft tall: V = ? × 2.5.",
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Nadia's problem: \"Find the volume of a right square pyramid with base edge 7 cm and vertical height 6 cm.\" Nadia writes: V = 49 x 6 = 294 cm3. Find Nadia's mistake and write the correct volume.",
    answer: "98 cm3 - Nadia computed the volume of a PRISM with that base and height; she omitted the pyramid's factor of 1/3. Correct: V = 1/3 x 49 x 6 = 1/3 x 294 = 98 cm3", accept: ["Nadia computed the volume of a PRISM with that base and height - she omitted the pyramid's factor of 1/3. Correct: V = 1/3 x 49 x 6 = 1/3 x 294 = 98 cm3."],
    hints: [
      "Nadia's 294 is a perfectly good volume - of which solid? Compare the problem's solid with her formula.",
      "A pyramid holds one third of the matching prism (this lesson's one-third relationship). Her number needs the 1/3.",
      "Correct: V = 1/3 x 294 = ___ cm3.",
    ],
    wrongFeedback:
      "You have filled the PRISM around the pyramid. Three pyramid-fulls fill it - a pyramid always takes its 1/3, exactly like a cone.",
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "square", sideLabels: ["7 cm", "7 cm", "7 cm", "7 cm"], areaLabel: "49 cm²", label: "the pyramid's base" },
      ],
      caption:
        "The pyramid's base, 49 cm² — Nadia's own starting point, and her multiplication 49 × 6 prices the PRISM on this base. A pyramid holds only a fraction of that prism. The pyramid's volume is ?.",
    },
  },
  {
    n: 9, type: "short",
    question: "A rectangular prism has volume 360 cm3. Its base measures 12 cm by 6 cm. Find its height.",
    answer: "5 cm",
    hints: [
      "Work backwards: V = B x h, and you know V and B. What operation undoes the multiplication?",
      "B = 72 cm2. h = 360 / 72.",
      "h = ___ cm. (Check by multiplying back: 72 x 5 = 360.)",
    ],
    wrongFeedback:
      "Work backwards: B = 12 x 6 = 72, so h = 360 / 72 = 5 cm. Multiplying 360 by 72 runs the formula the wrong way and grows the height instead of freeing it.",
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 12, h: 6, sideLabels: ["12 cm", "6 cm", "12 cm", "6 cm"], areaLabel: "72 cm²", label: "the prism's base" },
      ],
      caption:
        "The prism's base: 12 cm by 6 cm, 72 cm² — and the volume is given: 360 cm³. Run the stacking backwards: the height is the number of 1 cm layers, 360 ÷ 72 = ?.",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A right pyramid has a triangular base with base 8 cm and height 5 cm, and the pyramid's vertical height is 9 cm. Find its volume.",
    answer: "60 cm3", accept: ["60 cm³"],
    hints: [
      "Three ingredients: B (a triangle - mind its 1/2), the vertical height, and the pyramid factor. Assemble them in that order.",
      "B = 1/2 x 8 x 5 = 20 cm2.",
      "V = 1/3 x 20 x 9 = 1/3 x 180 = ___ cm3.",
    ],
    wrongFeedback:
      "Base area first: 1/2 x 8 x 5 = 20 cm2. A pyramid takes one third of its prism: V = 1/3 x 20 x 9 = 60 cm3.",
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "isoscelesTriangle", sideLabels: [null, "8 cm", null], dashedHeight: { label: "5 cm" }, areaLabel: "?", label: "the pyramid's triangular base" },
      ],
      caption:
        "The pyramid's base: a triangle with base 8 cm and height 5 cm dashed, area ?. The pyramid's vertical height is 9 cm — do not confuse it with the triangle's own 5 cm height. V = ⅓ × ? × 9.",
    },
  },
];
