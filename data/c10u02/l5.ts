// Lesson C10U02 L5 - transcribed from curriculum/content/C10U02-surface-area-volume.md
import type { PracticeItem } from "../u04";
import type { C10U02LessonData } from "./index";

export const C10U02L5_GOAL =
  "I can find the surface area of a sphere (4πr²) and of a closed hemisphere (3πr²), and the surface area of a composite object by adding only the parts that are actually exposed - a face where two solids join is counted zero times.";

export const C10U02L5_VOCAB = [
  { term: "Sphere", def: "a perfectly round solid; every point on its surface is the radius r from the centre. It has no net you can draw flat without stretching - its area formula is simply 4πr²." },
  { term: "Hemisphere", def: "half a sphere. OPEN (a bowl): curved surface only, 2πr². CLOSED (with its flat circular face): 2πr² + πr² = 3πr²." },
  { term: "Composite object", def: "a solid built from two or more known solids joined together (a silo: cylinder + hemisphere; a pencil: cylinder + cone)." },
  { term: "Hidden face", def: "the part of a surface where two solids touch. It is inside the composite - exposed to nothing - so it is subtracted from BOTH solids that share it (counted zero times total)." },
];

export const C10U02L5_TEACHING: C10U02LessonData["teaching"] = {
  workedExample:
    "A sphere has radius 6 cm. Find its surface area. Step 1: SA = 4πr² = 4π x 36. Step 2: SA = 144π ≈ 452.39 cm2. (Memory anchor: a sphere's area is exactly FOUR great circles' worth - 4 x πr².)",
  selfExplanation: {
    prompt: "A closed hemisphere (a dome with a floor) has radius 6 cm. Its TOTAL surface area is...",
    choices: [
      "72π - exactly half the sphere, since it is half a sphere",
      "108π - the curved half (72π) PLUS the flat circle (36π)",
      "Because a hemisphere's floor is not part of its surface area",
    ],
    answer: "108π - the curved half (72π) PLUS the flat circle (36π)",
  },
  paired: "Closed hemisphere, r = 5 cm -> curved 2π x 25 = 50π; flat circle 25π; total 75π ≈ 235.62 cm2",
  faded: "\"Sphere, r = 7 cm: SA = 4π x ___ = ___π ≈ ___ cm2\" -> 49; 196π ≈ 615.75 cm2",
  visuals: {
    workedExample: {
      kind: "circle",
      radius: { label: "r = 6 cm" },
      caption:
        "The sphere's great circle — a cross-section through its centre — with radius 6 cm. A sphere's surface is exactly FOUR of these circles: SA = 4 × π × 36 = 144π ≈ 452.39 cm².",
    },
    paired: {
      kind: "circle",
      radius: { label: "r = 5 cm" },
      caption:
        "The closed hemisphere's flat circular face, radius 5 cm: 25π cm². The dome's curved half is two great circles' worth, 50π. Total: 75π ≈ 235.62 cm² — three great circles, not two, because the floor counts.",
    },
  },
};

export const C10U02L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find the surface area of a sphere with radius 5 cm.",
    answer: "314.16 cm2", accept: ["314.16 cm²", "100π", "100pi"],
    hints: [
      "One formula: 4πr². Square first.",
      "4π x 25.",
      "SA = 100π ≈ ___ cm2.",
    ],
    wrongFeedback:
      "Square the radius inside the sphere formula: 4π(25) = 100π ≈ 314.16 cm2. Using r unsquared gives 20π - a circumference-scale answer, not a surface.",
    visual: {
      kind: "circle",
      radius: { label: "r = 5 cm" },
      caption:
        "The sphere's great circle, radius 5 cm. The surface is four of these circles: SA = 4πr² = ?. Four, not one — the πr² circle is only a quarter of the cover.",
    },
  },
  {
    n: 2, type: "short",
    question: "A sphere has diameter 20 cm. Find its surface area.",
    answer: "1256.64 cm2", accept: ["1256.64 cm²", "400π", "400pi"],
    hints: [
      "Halve the diameter first - the formula eats radius, not diameter.",
      "r = 10. 4π x 100.",
      "SA = 400π ≈ ___ cm2.",
    ],
    wrongFeedback:
      "Halve the diameter first: r = 10, so SA = 4π(100) = 400π ≈ 1256.64 cm2. Substituting the diameter 20 as r gives 1600π, four times too large.",
    visual: {
      kind: "circle",
      diameter: { label: "d = 20 cm" },
      caption:
        "The sphere's great circle, with its diameter labelled: d = 20 cm. Halve it to get the radius before using 4πr² — the formula takes r, never d.",
    },
  },
  {
    n: 3, type: "mc",
    question: "A closed hemisphere (curved surface plus its flat circular face) has radius 4 cm. Its total surface area is:",
    choices: ["150.80 cm2", "100.53 cm2", "201.06 cm2", "251.33 cm2"], answer: "150.80 cm2",
    hints: [
      "Two surfaces: the curve and the flat circle. Find each in π form.",
      "Curved: 2π x 16 = 32π ≈ 100.53 (option B - curve only). Flat: π x 16 = 16π. Option C is the FULL sphere (64π).",
      "Total = 32π + 16π = 48π ≈ ___ cm2.",
    ],
    wrongFeedback:
      "Closed means curve PLUS floor: 2π(16) + π(16) = 32π + 16π = 48π ≈ 150.80 cm2. 100.53 cm2 is the curve alone; 201.06 cm2 is the full sphere 64π.",
    visual: {
      kind: "circle",
      radius: { label: "r = 4 cm" },
      caption:
        "The closed hemisphere's flat circular face, radius 4 cm. The total is the curved dome (two great circles' worth) PLUS this flat circle — three great circles in all: 3πr². Compute it, then read it off the choices.",
    },
  },
  {
    n: 4, type: "short",
    question: "A ball has radius 9 cm. How much material covers it? (Model the ball as a sphere.)",
    answer: "1017.88 cm2", accept: ["1017.88 cm²", "324π", "324pi"],
    hints: [
      "Sphere formula, r = 9.",
      "4π x 81.",
      "SA = 324π ≈ ___ cm2.",
    ],
    wrongFeedback:
      "Sphere formula with r = 9: SA = 4π(81) = 324π ≈ 1017.88 cm2. Squaring 9 to 81 is the step - using 9 unsquared gives only 36π.",
    visual: {
      kind: "circle",
      radius: { label: "r = 9 cm" },
      caption:
        "The ball's great circle, radius 9 cm. The material covering the ball is four of these circles: 4πr² = ?.",
    },
  },
  {
    n: 5, type: "short",
    question: "Two cubes with edge 4 cm are glued together face-to-face to make one solid. Find the surface area of the combined solid.",
    answer: "160 cm2", accept: ["160 cm²"],
    hints: [
      "Count faces on a sketch rather than doubling a cube. What happened to the two glued faces?",
      "Separately: 2 x 96 = 192. The glued faces (16 cm2 each) are now inside - remove BOTH.",
      "SA = 192 - 2 x 16 = ___ cm2.",
    ],
    wrongFeedback:
      "The glued faces disappear from BOTH cubes: 2 x 96 = 192 minus 2 x 16 = 32 gives 160 cm2. Subtracting the join only once (176) leaves one hidden face still counted as outside.",
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "square", sideLabels: ["4 cm", "4 cm", "4 cm", "4 cm"], areaLabel: "16 cm²", label: "one face of one cube" },
      ],
      caption:
        "One face of one cube: 4 cm by 4 cm, 16 cm². Two separate cubes would show 12 faces — but the two glued faces are now INSIDE the solid and count zero times, leaving 10 exposed faces. The surface area is 10 × 16 — count the census, don't just double a cube.",
    },
  },
  {
    n: 6, type: "mc",
    question: "When two solids are joined along a face, the surface area of the composite is:",
    choices: [
      "the sum of the two surface areas",
      "the sum minus TWICE the area of the joined face",
      "the sum minus the area of the joined face",
      "the sum plus the area of the joined face",
    ],
    wrongFeedback:
      "The join hides one face on EACH solid, so the composite is the sum MINUS TWICE the joined face. Subtracting it once still counts the second solid's hidden face.",
    answer: "the sum minus TWICE the area of the joined face",
    hints: [
      "The joined face vanishes from the first solid. Does it also vanish from the second?",
      "The join is one face on EACH solid - two faces leave the outside.",
      "Composite SA = sum - ___ x (joined face area).",
    ],
  },
  {
    n: 7, type: "short",
    question: "A pencil display model is a cylinder (radius 2 cm, height 5 cm, closed at the bottom) with a cone (radius 2 cm, slant height 3 cm) sitting on top, covering the cylinder's top circle. Find the total outside surface area.",
    answer: "94.25 cm2", accept: ["94.25 cm²", "30π", "30pi"],
    hints: [
      "List the EXPOSED parts only: cylinder bottom, cylinder side, cone side. What about the cylinder's top circle and the cone's base?",
      "Bottom: 4π. Side: 2π x 2 x 5 = 20π. Cone side: π x 2 x 3 = 6π. The shared circle (4π) is hidden - counted zero times.",
      "SA = 4π + 20π + 6π = 30π ≈ ___ cm2.",
    ],
    wrongFeedback:
      "Count the shared circle ZERO times: bottom 4π + cylinder side 20π + cone side 6π = 30π ≈ 94.25 cm2. Adding the cylinder's top or the cone's base (4π each) counts a face sealed inside the model.",
    visual: {
      kind: "circle",
      radius: { label: "r = 2 cm" },
      caption:
        "The display model's circular cross-section, radius 2 cm — the radius shared by the cylinder below and the cone on top. The census: the cylinder's bottom circle, its curved side (height 5 cm), and the cone's curved side (slant height 3 cm). The cylinder's top circle is NOT in the census — the cone covers it, and a covered face counts zero times.",
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Liam's problem: \"Find the surface area of a sphere with radius 3 cm.\" Liam writes: SA = 4π(3) = 12π ≈ 37.70 cm2. Find Liam's mistake and write the correct surface area.",
    answer: "113.10 cm2 - Liam did not square the radius: SA = 4π(3²) = 4π x 9 = 36π ≈ 113.10 cm2", accept: ["Liam did not square the radius. SA = 4π(3²) = 4π x 9 = 36π ≈ 113.10 cm2."],
    hints: [
      "Read Liam's line against the formula 4πr², symbol by symbol. One symbol is missing.",
      "The formula needs r² = 9, not r = 3. His answer is exactly one third of the correct one - he lost a factor of r.",
      "Correct: SA = 4π x 9 = 36π ≈ ___ cm2.",
    ],
    wrongFeedback:
      "The formula is 4πr² - the radius is SQUARED. Read your substitution symbol by symbol against the formula before you compute: 4 · π · r², with r² = 9 when r = 3.",
    visual: {
      kind: "circle",
      radius: { label: "r = 3 cm" },
      caption:
        "The sphere's great circle, radius 3 cm. Liam wrote 4π(3) — he never squared the radius. The formula is 4πr²: the 3 must be squared before anything is multiplied. The correct surface area is ?.",
    },
  },
  {
    n: 9, type: "short",
    question: "A silo is a cylinder (radius 4 m, height 12 m) topped by a hemispherical roof of radius 4 m. The silo sits on the ground (its floor is not counted). Find the total outside surface area.",
    answer: "402.12 m2", accept: ["402.12 m²", "128π", "128pi"],
    hints: [
      "Exposed parts: cylinder side + hemisphere curve. The cylinder's top circle is covered by the roof; the floor is on the ground.",
      "Side: 2π x 4 x 12 = 96π. Roof: 2π x 16 = 32π.",
      "SA = 96π + 32π = 128π ≈ ___ m2.",
    ],
    wrongFeedback:
      "Exposed parts only: cylinder side 2π(4)(12) = 96π plus hemisphere curve 2π(16) = 32π gives 128π ≈ 402.12 m2. The cylinder's top is covered by the roof and the floor sits on the ground - neither is outside surface.",
    visual: {
      kind: "circle",
      radius: { label: "r = 4 m" },
      caption:
        "The silo's circular cross-section, radius 4 m — the radius of both the cylinder and its hemispherical roof. The census: the cylinder's curved side (height 12 m) plus the dome's curved half. The cylinder's top circle is covered by the dome, and the floor sits on the ground — neither is counted.",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A cube with edge 6 cm has a right square pyramid (base 6 cm by 6 cm, slant height 5 cm) mounted on its top face, covering it exactly. Find the total surface area of the combined solid.",
    answer: "240 cm2", accept: ["240 cm²"],
    hints: [
      "Walk the solid: which cube faces are still outside? Which pyramid faces exist, and what happened to the pyramid's base?",
      "Cube: 5 faces x 36 = 180 (top face is the join - hidden). Pyramid: lateral only, 4 x (1/2 x 6 x 5) = 60.",
      "SA = 180 + 60 = ___ cm2.",
    ],
    wrongFeedback:
      "Count only exposed faces. The cube shows 5 faces (the top is covered): 5 x 36 = 180. The pyramid shows only its 4 triangles: 4 x (1/2 x 6 x 5) = 60. Total 240 cm2. The covered top and the pyramid's base are inside - never count them.",
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "square", sideLabels: ["6 cm", "6 cm", "6 cm", "6 cm"], label: "one face of the cube" },
        { preset: "isoscelesTriangle", sideLabels: [null, "6 cm", null], dashedHeight: { label: "5 cm" }, label: "one pyramid face — there are 4" },
      ],
      caption:
        "The combined solid's census, drawn as separate pieces: the cube's faces and one of the pyramid's four triangles (base 6 cm, slant height 5 cm dashed on the face). Count the cube's faces carefully — its TOP face is covered exactly by the pyramid's base, so it counts zero times, and the pyramid's base is not drawn because it is inside the join.",
    },
  },
];
