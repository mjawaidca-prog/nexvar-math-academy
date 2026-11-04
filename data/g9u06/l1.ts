// Lesson G9U06 L1 - transcribed from curriculum/content/G9U06-composite-solids.md
import type { PracticeItem } from "../u04";

export const G9U06L1_GOAL =
  "I can find the surface area of a composite solid by listing every EXPOSED face - and I know the faces where two parts join are hidden, so they are counted zero times, not twice.";

export const G9U06L1_VOCAB = [
  { term: "Composite 3-D shape", def: "a solid built by joining (or cutting into) two or more simpler solids, e.g. a pyramid sitting on a cube." },
  { term: "Surface area", def: "the total area of the surface of a solid, in SQUARE units (cm2, m2): the amount of wrapping that would cover it exactly." },
  { term: "Join (interface)", def: "the face where two parts touch. Once the parts are joined, that face is inside the solid: it is NOT part of the surface." },
  { term: "Slant height", def: "for a pyramid, the height of one triangular face, measured up the face itself (not the pyramid's vertical height). It is given whenever needed." },
];

export const G9U06L1_TEACHING = {
  workedExample:
    "A step-shaped block is made from two rectangular prisms. The bottom prism measures 10 cm long x 6 cm deep x 4 cm high. The top prism measures 4 cm long x 6 cm deep x 3 cm high and sits on top of the bottom prism at the left end, flush on the left side and flush front-to-back. Find the surface area of the block. Step 1: Name the join. The top prism sits on a patch of the bottom prism's top: 4 x 6 = 24 cm2. That patch is hidden on BOTH solids - it contributes 0. Step 2: List the exposed faces by direction. Bottom: 10 x 6 = 60. Top: top of the small prism 4 x 6 = 24, plus the exposed part of the big top (10 - 4) x 6 = 36, total 60. Front: big front 10 x 4 = 40, plus small front 4 x 3 = 12, total 52. Back: also 52. Left end: big 6 x 4 = 24, plus small 6 x 3 = 18, total 42. Right end: big 6 x 4 = 24, plus the small prism's right face 6 x 3 = 18, total 42. (That right face of the small prism hangs above the big prism's top - it is exposed to the air, so it counts.) Step 3: Add: 60 + 60 + 52 + 52 + 42 + 42 = 308 cm2. Step 4 (check by the second method): SA(bottom prism) = 2(60 + 40 + 24) = 248; SA(top prism) = 2(24 + 12 + 18) = 108; subtract the join TWICE (once for each solid that lost it): 248 + 108 - 2 x 24 = 308. Both methods agree. Say it plainly: SUM OF PARTS - 2 x JOIN. The join is never counted once, and never left in twice.",
  selfExplanation: {
    prompt: "Two prisms touch on a face of 20 cm2. Compared with the two separate surface areas added together, the composite's surface area is...",
    choices: [
      "20 cm2 less",
      "40 cm2 less",
    ],
    answer: "40 cm2 less",
  },
  paired: "A block: bottom prism 8 x 5 x 2, top prism 8 x 5 x 3 stacked on it with the SAME footprint (a straight stack). -> Compute by parts: SA(bottom) = 2(40 + 16 + 10) = 132; SA(top) = 2(40 + 24 + 15) = 158; join 40: 132 + 158 - 80 = 210 cm2. (Sanity: it is just one 8 x 5 x 5 prism: 2(40 + 40 + 25) = 210.)",
  faded:
    "\"A cube of edge 5 cm has a second cube of edge 5 cm placed on top of it. SA(one cube) = 150. Join = ___ cm2. Composite SA = 150 + 150 - 2 x ___ = ___ cm2\" -> 25; 25; 250 cm2",
};

export const G9U06L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A step block: bottom prism 8 cm long x 4 cm deep x 3 cm high; top prism 5 cm long x 4 cm deep x 2 cm high, sitting on top at one end, flush on that end and front-to-back. Find the surface area. (Use pi = 3.14 wherever a circle appears.)",
    answer: "172 cm2", accept: ["172", "172 cm²"],
    hints: [
      "Sketch the six directions. Which faces exist in each direction, and which patch is the join?",
      "Join = 5 x 4 = 20. Use the second method as scaffolding: SA(bottom) = 2(32 + 24 + 12) = 136; SA(top) = 2(20 + 10 + 8) = 76; now adjust for the join.",
      "136 + 76 - 2 x 20 = 172 cm2.",
    ],
  },
  {
    n: 2, type: "mc",
    question: "Two solids are joined face-to-face on a patch of area J. The surface area of the composite, compared with the sum of the two separate surface areas, is:",
    choices: ["larger by J", "smaller by J", "smaller by 2J", "exactly the same"], answer: "smaller by 2J",
    hints: [
      "The patch disappears from the surface of how many solids?",
      "It was counted once in EACH solid's surface area, and survives in NEITHER: the loss is J + J.",
      "Smaller by 2J.",
    ],
  },
  {
    n: 3, type: "short",
    question: "A display stand is a rectangular prism 10 cm x 10 cm x 4 cm high, with a cylinder of radius 3 cm and height 6 cm standing upright in the middle of its top. (Use pi = 3.14.) Find the total surface area.",
    answer: "473.04 cm2", accept: ["473.04", "473.04 cm²"],
    hints: [
      "The join is a circle - what is its area, and where does it get removed?",
      "Circle = 3.14 x 3^2 = 28.26. The prism's top keeps 100 - 28.26 = 71.74; the cylinder contributes its side (2 x pi x r x h) and ONE end only.",
      "Sum: 100 + 160 + 71.74 + 113.04 + 28.26 = 473.04 cm2.",
    ],
  },
  {
    n: 4, type: "short",
    question: "A wooden step stool is one solid piece: a lower box 60 cm long x 30 cm deep x 20 cm high, with an upper box 30 cm long x 30 cm deep x 20 cm high sitting on top of it at the left end (flush left, flush front-to-back). It will be varnished on every exposed surface, including the bottom. Find the area to varnish.",
    answer: "1.32 m2", accept: ["13200 cm2", "13 200 cm2", "1.32 m²", "13200 cm²"],
    hints: [
      "Same step shape as the worked example, in centimetres. List the six directions before touching a calculator.",
      "Check with parts: SA(lower) = 2(1800 + 1200 + 600) = 7200; SA(upper) = 2(900 + 600 + 600) = 4200; join = 30 x 30 = 900.",
      "7200 + 4200 - 2 x 900 = 13200 cm2 = 1.32 m2.",
    ],
  },
  {
    n: 5, type: "short",
    question: "A cube of edge 4 cm carries a square pyramid (base 4 cm x 4 cm, slant height 3 cm) on its top. Find the surface area.",
    answer: "104 cm2", accept: ["104", "104 cm²"],
    hints: [
      "Which face of the cube is missing, and why?",
      "The top (16) is the join - count the cube's other five faces: 5 x 16 = 80; triangles use the SLANT height: (1/2)(4)(3) = 6 each.",
      "80 + 24 = 104 cm2.",
    ],
  },
  {
    n: 6, type: "mc",
    question: "A small rectangular notch is cut into the edge of a wooden block, all the way through the block. Compared with the original block, the surface area of the notched block is:",
    choices: ["smaller", "the same", "larger", "zero"], answer: "larger",
    hints: [
      "Cutting removes some outside surface - but what does the inside of the notch become?",
      "The notch has its own walls: brand-new surface that did not exist before, more than replacing the strip that was cut away.",
      "Larger. (Removing material does not always shrink surface area.)",
    ],
  },
  {
    n: 7, type: "short",
    question: "A sloped loading ramp is attached to the side of a platform. The platform is a rectangular prism 5 m long x 6 m wide x 3 m high. The ramp is a triangular prism: its triangular ends have base 4 m (horizontal) and height 3 m, the ramp is 6 m wide (the same as the platform), and its sloped top edge is 5 m long. The ramp's vertical back face (3 m x 6 m) is pressed against the platform. Find the total surface area of platform + ramp.",
    answer: "174 m2", accept: ["174", "174 m²"],
    hints: [
      "One face is hidden on EACH solid. Which one, and how big is it?",
      "Join = 3 x 6 = 18. Ramp faces: triangles (1/2)(4)(3) = 6 each; bottom 24; slope 30; back 18 - excluded.",
      "(126 - 18) + (12 + 24 + 30) = 174 m2.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Mia's problem: a step block with bottom prism 6 cm x 4 cm x 3 cm and top prism 2 cm x 4 cm x 3 cm on one end. Mia writes: \"SA(bottom) = 108, SA(top) = 52, so the block's surface area is 108 + 52 = 160 cm2.\" Find Mia's mistake and write the correct surface area.",
    answer: "144 cm2 - Mia counted the joined faces as surface", accept: ["Mia counted the joined faces as surface. The join (2 x 4 = 8 cm2) is hidden inside BOTH prisms, so it must be subtracted twice: 160 - 2 x 8 = 144 cm2", "144 cm2"],
    hints: [
      "Where the two prisms touch - can you see or touch that patch on the finished block?",
      "The patch is 2 x 4 = 8, and it was inside Mia's 108 AND inside her 52. Each copy has to go.",
      "160 - 16 = 144 cm2.",
    ],
    wrongFeedback:
      "You priced the wrapping for two separate solids. The finished solid has less surface: every touching face disappears from both parts.",
  },
  {
    n: 9, type: "short",
    question: "A model castle tower is a square prism with base 5 cm x 5 cm and height 8 cm, topped by a square pyramid whose base is 5 cm x 5 cm and whose slant height is 4 cm. Find the surface area of the model (the base of the tower sits on the table but still counts as surface).",
    answer: "225 cm2", accept: ["225", "225 cm²"],
    hints: [
      "List what is exposed: tower bottom, tower sides, pyramid triangles. What is NOT on the list?",
      "The tower's top (25) is the join - it appears nowhere. Triangles: (1/2)(5)(4) = 10 each.",
      "25 + 160 + 40 = 225 cm2.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A cylinder of radius 2 cm and height 5 cm stands upright in the middle of the top face of a cube of edge 6 cm. (Use pi = 3.14.) Find the total surface area.",
    answer: "278.8 cm2", accept: ["278.8", "278.8 cm²"],
    hints: [
      "Three regions to build: cube-with-a-patch-missing, cylinder side, cylinder top. What is the patch?",
      "Patch = pi x r^2 = 3.14 x 4 = 12.56. Cube keeps 180 + (36 - 12.56) = 203.44; the cylinder's bottom circle is the SAME patch - do not add it again.",
      "203.44 + 62.8 + 12.56 = 278.8 cm2.",
    ],
  },
];
