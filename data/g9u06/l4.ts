// Lesson G9U06 L4 - transcribed from curriculum/content/G9U06-composite-solids.md
import type { PracticeItem } from "../u04";

export const G9U06L4_GOAL =
  "I can take an unfamiliar composite solid and choose the right routine on my own: decompose it, correct surface area for joins, add or subtract volumes, and use SA-volume relationships to make and defend a design decision. (Formulas provided: rectangular prism V = lwh, SA = 2(lw + lh + wh); triangular prism V = (area of triangular base) x length; cylinder V = pi x r^2 x h, lateral surface 2 x pi x r x h, one end pi x r^2 (pi = 3.14); pyramid V = (1/3) x base area x (perpendicular) height; pyramid surface = base + triangular faces (slant height given).)";

export const G9U06L4_VOCAB = [
  { term: "Composite 3-D shape", def: "built from prisms, pyramids, cylinders (L1)." },
  { term: "Join", def: "the hidden touching face; counted zero times in surface area, irrelevant to volume (L1-L2)." },
  { term: "Minimize", def: "for a fixed volume, the cube is the rectangular prism with the smallest surface area (L3)." },
];

export const G9U06L4_TEACHING = {
  workedExample:
    "A garden shed is a rectangular body 6 m wide x 8 m deep x 4 m high, with a triangular-prism roof: the triangular ends have base 6 m and height 4 m, each sloped side is 5 m long, and the roof runs the 8 m depth of the shed. Find (a) the surface area (for cladding) and (b) the volume (for storage). (a) Surface area - list exposed faces: Body bottom: 6 x 8 = 48. Body front/back: 6 x 4 = 24 each, total 48. Body ends: 8 x 4 = 32 each, total 64. (Body top: 0 - the roof sits on it: join.) Roof triangles: 2 x ((1/2) x 6 x 4) = 24. Roof slopes: 2 x (5 x 8) = 80. SA = 48 + 48 + 64 + 24 + 80 = 264 m2. Check: SA(body) = 2(48 + 24 + 32) = 208; SA(roof, including its underside) = 24 + 80 + 48 = 152; join 48: 208 + 152 - 2 x 48 = 264. (b) Volume - no join correction, just add: Body: 6 x 8 x 4 = 192. Roof: ((1/2) x 6 x 4) x 8 = 96. V = 192 + 96 = 288 m3. Say it plainly: SAME decomposition, two different rules. Surface area asks \"what is exposed?\" and punishes hidden faces; volume asks \"what is filled?\" and never does.",
  selfExplanation: {
    prompt: "In the shed problem, the join (the body's top, 48 m2) was...",
    choices: [
      "subtracted twice from the volume",
      "subtracted twice from the surface area, and ignored by the volume",
    ],
    answer: "subtracted twice from the surface area, and ignored by the volume",
  },
  paired: "A dog house: body 4 m long x 3 m deep x 3 m high; roof is a triangular prism with triangular ends of base 4 m and height 1.5 m, sloped sides 2.5 m, running the 3 m depth. Find SA and V. -> SA: bottom 12; front/back 12 x 2 = 24; ends 9 x 2 = 18; triangles 2 x ((1/2)(4)(1.5)) = 6; slopes 2 x (2.5 x 3) = 15; total 75 m2. V: body 36; roof ((1/2)(4)(1.5)) x 3 = 9; total 45 m3.",
  faded:
    "\"For the shed: SA(body) = 208, SA(roof) = 152, join = 48. Composite SA = 208 + 152 - ___ = ___ m2. Composite V = 192 + 96 - ___ = ___ m3 (volume takes NO join correction).\" -> 96; 264; 0; 288",
};

export const G9U06L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A playhouse is a rectangular body 8 m wide x 6 m deep x 4 m high, with a triangular-prism roof: triangular ends have base 8 m and height 3 m, sloped sides are 5 m, and the roof runs the 6 m depth. Find the surface area.",
    answer: "244 m2", accept: ["244", "244 m²"],
    hints: [
      "Copy the shed routine: which faces exist, which face is the join?",
      "The body's top (48) is hidden. Roof triangles: (1/2)(8)(3) = 12 each; slopes use the SLOPE length 5, not the height 3: 5 x 6 = 30 each.",
      "Add the six numbers: 48 + 64 + 48 + 24 + 60 = 244 m2.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Find the VOLUME of the same playhouse (body 8 x 6 x 4; roof as in Q1).",
    answer: "264 m3", accept: ["264", "264 m³"],
    hints: [
      "Same parts as Q1 - but what changes in the routine?",
      "No join correction, and the roof's volume uses its triangular AREA times its length: (12) x 6.",
      "192 + 72 = 264 m3.",
    ],
  },
  {
    n: 3, type: "short",
    question: "A square column 5 cm x 5 cm x 5 cm has a cylinder of radius 2 cm and height 5 cm standing on top of it. Find the total volume. (Use pi = 3.14.)",
    answer: "187.8 cm3", accept: ["187.8", "187.8 cm³"],
    hints: [
      "Two parts - which two formulas?",
      "Column: l x w x h = 125. Cylinder: pi x r^2 x h with r^2 = 4: 3.14 x 20.",
      "125 + 62.8 = 187.8 cm3.",
    ],
  },
  {
    n: 4, type: "mc",
    question: "In the surface area of a composite solid, the faces where two parts join are counted:",
    choices: ["once", "twice", "zero times", "only if they are circles"], answer: "zero times",
    hints: [
      "Can paint reach the join? Can air touch it?",
      "A face inside the solid is not part of its surface at all - the count is not \"once.\"",
      "Zero times.",
    ],
  },
  {
    n: 5, type: "short",
    question: "A tower is a square prism with base 6 cm x 6 cm and height 10 cm, topped by a square pyramid with base 6 cm x 6 cm and slant height 5 cm. Find the surface area.",
    answer: "336 cm2", accept: ["336", "336 cm²"],
    hints: [
      "Three regions: bottom, sides, triangles. What is missing from the list and why?",
      "The tower's top (36) is the join - gone. Triangles use slant height: (1/2)(6)(5) = 15 each.",
      "36 + 240 + 60 = 336 cm2.",
    ],
  },
  {
    n: 6, type: "short",
    question: "A two-tier stage stands on the floor. The lower tier is 6 m x 4 m x 1 m high; the upper tier is 4 m x 4 m x 1 m high and sits on top of the lower tier. The stage will be painted on its top and sides only (the bottoms touch the floor and are not painted). Find the area to paint.",
    answer: "60 m2", accept: ["60", "60 m²"],
    hints: [
      "\"Painted surfaces\" is a CONTEXT list, not the full surface area: no bottoms, and part of the lower top is covered.",
      "The upper tier covers 4 x 4 = 16 of the lower tier's 24 top, leaving 8. Every vertical face counts once.",
      "20 + 8 + 16 + 16 = 60 m2.",
    ],
  },
  {
    n: 7, type: "short",
    question: "A metal block 15 cm x 10 cm x 8 cm has a cylindrical hole of radius 3 cm drilled through it (hole height 8 cm). Find the remaining volume. (Use pi = 3.14.)",
    answer: "973.92 cm3", accept: ["973.92", "973.92 cm³"],
    hints: [
      "The hole is a missing solid - name it, then choose add or subtract.",
      "Cylinder: 3.14 x 9 x 8 = 226.08. Block: 15 x 10 x 8 = 1200.",
      "1200 - 226.08 = 973.92 cm3.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Omar's problem: a cube of edge 5 cm with a square pyramid on top (base 5 cm x 5 cm, slant height 4 cm). Omar writes: \"SA(cube) = 150. SA(pyramid) = 25 + 4 x 10 = 65. Total surface area = 150 + 65 = 215 cm2.\" Find Omar's mistake and write the correct surface area.",
    answer: "165 cm2 - Omar counted the join twice as surface", accept: ["Omar counted the join twice as surface: the cube's top face (25) is covered by the pyramid, and the pyramid's base (25) is inside the solid. Neither is surface. Correct: 215 - 2 x 25 = 165 cm2", "165 cm2"],
    hints: [
      "Omar's arithmetic is fine - his MODEL double-counts something. What patch appears inside both of his numbers?",
      "The 5 x 5 patch: it is the cube's top in the 150 AND the pyramid's base in the 65. A join is counted ZERO times.",
      "215 - 25 - 25 = 165 cm2.",
    ],
  },
  {
    n: 9, type: "short",
    question: "A food company needs a closed box holding exactly 576 cm3. Design 1: 12 cm x 8 cm x 6 cm. Design 2: 9 cm x 8 cm x 8 cm. Which design uses less material? Support your answer with both surface areas.",
    answer: "Design 2: 416 cm2 vs design 1: 432 cm2 - design 2 uses less", accept: ["Design 2 uses less (416 cm2 vs 432 cm2)", "Design 2; 432 cm2 and 416 cm2"],
    hints: [
      "Decision problems have two steps: verify the constraint (equal volumes), then compare surface areas.",
      "Volumes: 12 x 8 x 6 = 576; 9 x 8 x 8 = 576. Face triples: design 1 (96, 72, 48); design 2 (72, 72, 64).",
      "SA1 = 2 x 216 = 432; SA2 = 2 x 208 = 416. Design 2 - it is closer to a cube.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A water feature is a cylinder of radius 4 m and height 6 m mounted on a square slab 10 m x 10 m x 2 m thick. Find the total volume. (Use pi = 3.14.)",
    answer: "501.44 m3", accept: ["501.44", "501.44 m³"],
    hints: [
      "Two parts, two formulas - and no corrections of any kind for volume.",
      "r^2 = 16, so the cylinder is 3.14 x 16 x 6 = 3.14 x 96 = 301.44. Slab: 10 x 10 x 2 = 200.",
      "301.44 + 200 = 501.44 m3.",
    ],
  },
];
