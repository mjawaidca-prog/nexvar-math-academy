// Lesson G5U11 L4 - transcribed from curriculum/content/G5U11-area-perimeter.md (Lesson L4)
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G5U11L4_GOAL =
  "I can choose whether cm2, m2, or km2 is the appropriate unit for a given area and justify my choice, estimate an area using a 1 cm2 or 1 m2 benchmark, convert between m2 and cm2, and solve problems that mix perimeter and area.";

export const G5U11L4_VOCAB = [
  { term: "Appropriate unit", def: "the unit whose size suits the thing being measured, so the number is easy to picture: cm2 for small flat objects, m2 for rooms and yards, km2 for parks, cities and lakes." },
  { term: "Benchmark", def: "a known area you compare against to estimate: 1 cm2 is about a fingernail or postage stamp; 1 m2 is about a large beach towel, or one big floor tile." },
  { term: "Estimate", def: "a reasoned \"about\" answer found by comparing with a benchmark, not by exact measurement." },
  { term: "Convert", def: "to restate the same area in a different unit (for example, 3 m2 = 30 000 cm2) without changing the area itself." },
];

export const G5U11L4_TEACHING = {
  workedExample:
    "Choose the unit for the area of a notebook cover. Step 1: Size picture: a notebook cover is a small flat object - bigger than a stamp, far smaller than a room. Step 2: In cm2: a cover 30 cm by 20 cm has area 600 cm2 - a friendly number. Step 3: In m2 the same cover is 0.06 m2 - awkward; in km2 it is hopeless. So cm2 is the appropriate unit, BECAUSE the object is hand-sized and cm2 gives a whole number you can picture. Say it plainly: the rule for choosing is \"pick the unit that makes the number easy to picture.\" Small flat things -> cm2. Rooms, floors, yards, fields -> m2. Parks, towns, lakes, farms -> km2.",
  selfExplanation: {
    prompt: "The area of a school gymnasium floor is best expressed in...",
    choices: [
      "cm2",
      "m2",
      "km2",
    ],
    answer: "m2",
  },
  paired: "The area of a city park -> km2 (land-sized; a park can cover several km2, and m2 would give a number in the millions)",
  faded:
    "\"The area of a sticky note: choose ___, because it is a small flat object about the size of a few fingernails\" -> cm2",
  visuals: {
    workedExample: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 6, h: 4, sideLabels: ["30 cm", "20 cm", "30 cm", "20 cm"], areaLabel: "600 cm²", label: "notebook cover" },
      ],
      caption:
        "The notebook cover: 30 cm by 20 cm, covering 600 cm² — a friendly, picturable number. In m² the same cover is 0.06, and in km² it is hopeless, so cm² is the appropriate unit.",
    } satisfies VisualSpec,
  },
};

export const G5U11L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "The area of a postage stamp is best expressed in:",
    choices: ["cm2", "m2", "km2"], answer: "cm2",
    hints: [
      "Picture the object next to the 1 cm2 benchmark (a fingernail).",
      "The stamp is a few fingernails across - hand-sized things take the smallest area unit.",
      "Choose the unit for small flat objects.",
    ],
    wrongFeedback:
      "A stamp is fingernail-sized - in m2 its area would be a tiny decimal, and km2 is for land.",
  },
  {
    n: 2, type: "mc",
    question: "The area of a schoolyard is best expressed in:",
    choices: ["cm2", "m2", "km2"], answer: "m2",
    hints: [
      "Compare the yard with the benchmarks: much bigger than a towel (1 m2), much smaller than a park square (1 km2).",
      "Room-and-ground-sized areas take the middle unit.",
      "Choose the unit between the stamp's and the city's.",
    ],
    wrongFeedback:
      "cm2 would produce a count in the millions; km2 would give a small fraction of 1 - a schoolyard is ground-sized, not land-sized.",
  },
  {
    n: 3, type: "mc",
    question: "The area of a large national park is best expressed in:",
    choices: ["cm2", "m2", "km2"], answer: "km2",
    hints: [
      "Which unit was built for land - parks, towns, lakes?",
      "The biggest areas take the biggest unit.",
      "Choose the unit whose square is 1 km by 1 km.",
    ],
    wrongFeedback:
      "In m2 the park's area would be an unreadable string of digits; km2 keeps the number picturable.",
  },
  {
    n: 4, type: "short",
    question: "A floor is covered by about 5 rows of one-metre squares, with about 4 squares in each row. Estimate the floor's area.",
    answer: "About 20 m2", accept: ["About 20 m²", "20 m2", "about 20"],
    visual: {
      kind: "array",
      layout: "grid", rows: 5, cols: 4, cell: "tile",
      caption: "About 5 rows of one-metre squares, about 4 squares in each row. Estimates from a grid still multiply: about 5 × 4 squares, so about 20 m².",
    },
    hints: [
      "The benchmark squares form an array - which operation counts an array?",
      "About 5 x 4 one-metre squares.",
      "Multiply, and keep the word \"about\" - estimates are approximate.",
    ],
    wrongFeedback:
      "9 m2 means you added 5 + 4 - estimates from a grid still multiply rows x squares per row.",
  },
  {
    n: 5, type: "short",
    question: "Convert: 3 m2 = ___ cm2.",
    answer: "30 000 cm2", accept: ["30 000 cm²", "30000 cm2", "30 000"],
    hints: [
      "How many cm2 in ONE m2, and why? (Both sides are 100 cm.)",
      "Multiply 3 by that conversion number.",
      "3 x 10 000 - write the product.",
    ],
    wrongFeedback:
      "300 cm2 used the x100 trap - each square metre holds 10 000 cm2.",
  },
  {
    n: 6, type: "short",
    question: "Convert: 200 000 cm2 = ___ m2.",
    answer: "20 m2", accept: ["20 m²", "20"],
    hints: [
      "Going from the small unit to the big unit - divide by how much?",
      "200 000 / 10 000.",
      "Cancel four zeros and state the result in m2.",
    ],
    wrongFeedback:
      "2000 m2 came from dividing by 100; the conversion divides by 10 000.",
  },
  {
    n: 7, type: "short",
    question: "A classroom floor is 9 m long and 7 m wide. Floor tiles come as 1 m2 squares. How many tiles are needed to cover the whole floor exactly?",
    answer: "63 tiles", accept: ["63"],
    visual: {
      kind: "array",
      layout: "grid", rows: 7, cols: 9, cell: "tile",
      caption: "Tiles cover the floor, so count the covering: 9 one-metre squares in a row, 7 rows. The area in m² is the tile count.",
    },
    hints: [
      "Tiles COVER the floor - which measure counts the covering?",
      "A = 9 x 7 m2, and each tile covers exactly 1 m2.",
      "Multiply; the area in m2 IS the tile count.",
    ],
    wrongFeedback:
      "32 is the perimeter - tiles cover area, so multiply 9 x 7.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sofia measures her textbook cover (45 cm by 20 cm) and writes: \"Area = 900 m2.\" Find Sofia's mistake and write the corrected statement.",
    answer: "900 cm2", accept: ["The number is right but the unit is wrong: 45 x 20 = 900, and since the sides were measured in centimetres, the area is 900 cm2, not 900 m2. 900 m2 would be the size of several classrooms - impossible for a textbook.", "900 cm²", "900"],
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 9, h: 4, sideLabels: ["45 cm", "20 cm", "45 cm", "20 cm"], areaLabel: "?", label: "Sofia's textbook cover" },
      ],
      caption: "Check the number and the unit separately: the sides are centimetres, so the covering — 45 × 20 — must wear a centimetre square unit. A textbook cover cannot be classroom-sized.",
    },
    hints: [
      "Check the number and the unit separately. Is 45 x 20 really 900? Is a textbook cover classroom-sized?",
      "The cover is hand-sized - which unit belongs to hand-sized areas?",
      "Rewrite the statement keeping 900 but with the correct square unit.",
    ],
    wrongFeedback:
      "If your correction changes the 900, recompute 45 x 20 - the arithmetic was fine; the failure is the unit and the missing reasonableness check.",
  },
  {
    n: 9, type: "short",
    question: "(a) A rectangular park is 2 km long and 1 km wide. Find its area. (b) A rectangular garden is 6 m long and 4 m wide. A low fence goes around all of it. Find the length of the fence.",
    answer: "(a) 2 km2 (b) 20 m", accept: ["(a) A = 2 x 1 = 2 km2. (b) P = 2 x (6 + 4) = 20 m.", "2 km²; 20 m"],
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 2, h: 1, sideLabels: ["2 km", "1 km", "2 km", "1 km"], areaLabel: "?", label: "(a) the park" },
        { preset: "rectangle", w: 6, h: 4, sideLabels: ["6 m", "4 m", "6 m", "4 m"], label: "(b) the garden" },
      ],
      caption: "Two shapes, two different unit worlds — they are NOT drawn to the same scale. Part (a) covers with kilometre sides; part (b) walks the garden's four sides for a fence.",
    },
    hints: [
      "Name each job before computing: (a) covering with km sides; (b) walking with m sides.",
      "(a) multiply 2 x 1 in square kilometres. (b) double (6 + 4).",
      "Finish both and label (a) with a square unit, (b) with a plain unit.",
    ],
    wrongFeedback:
      "In (a) the unit must be km2 (the sides are kilometres); in (b) a fence is a walk, so it is a perimeter in plain metres.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) A rectangular sticker is 10 cm long and 4 cm wide. Find its area. (b) A rectangular rug is 3 m long and 2 m wide. Find its area in m2. (c) Restate the rug's area in cm2.",
    answer: "(a) 40 cm2 (b) 6 m2 (c) 60 000 cm2", accept: ["(a) A = 10 x 4 = 40 cm2. (b) A = 3 x 2 = 6 m2. (c) 6 x 10 000 = 60 000 cm2.", "40 cm2; 6 m2; 60 000 cm2"],
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 10, h: 4, sideLabels: ["10 cm", "4 cm", "10 cm", "4 cm"], areaLabel: "?", label: "(a) the sticker" },
        { preset: "rectangle", w: 3, h: 2, sideLabels: ["3 m", "2 m", "3 m", "2 m"], areaLabel: "?", label: "(b) the rug" },
      ],
      caption: "Parts (a) and (b) are the same job in different units: multiply each pair of sides for the covering inside each ?. Part (c) then changes the rug's unit, not its area.",
    },
    hints: [
      "Parts (a) and (b) are the same job in different units: multiply the sides. Part (c) changes units, not area.",
      "(c): each of the 6 square metres holds 10 000 cm2.",
      "Compute 6 x 10 000 for (c) after finishing (a) and (b).",
    ],
    wrongFeedback:
      "If (c) is 600 cm2, the x100 trap struck again - converting m2 to cm2 multiplies by 10 000.",
  },
];
