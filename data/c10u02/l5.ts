// Lesson C10U02 L5 - transcribed from curriculum/content/C10U02-surface-area-volume.md
import type { PracticeItem } from "../u04";

export const C10U02L5_GOAL =
  "I can find the surface area of a sphere (4πr²) and of a closed hemisphere (3πr²), and the surface area of a composite object by adding only the parts that are actually exposed - a face where two solids join is counted zero times.";

export const C10U02L5_VOCAB = [
  { term: "Sphere", def: "a perfectly round solid; every point on its surface is the radius r from the centre. It has no net you can draw flat without stretching - its area formula is simply 4πr²." },
  { term: "Hemisphere", def: "half a sphere. OPEN (a bowl): curved surface only, 2πr². CLOSED (with its flat circular face): 2πr² + πr² = 3πr²." },
  { term: "Composite object", def: "a solid built from two or more known solids joined together (a silo: cylinder + hemisphere; a pencil: cylinder + cone)." },
  { term: "Hidden face", def: "the part of a surface where two solids touch. It is inside the composite - exposed to nothing - so it is subtracted from BOTH solids that share it (counted zero times total)." },
];

export const C10U02L5_TEACHING = {
  workedExample:
    "A sphere has radius 6 cm. Find its surface area. Step 1: SA = 4πr² = 4π x 36. Step 2: SA = 144π ≈ 452.39 cm2. (Memory anchor: a sphere's area is exactly FOUR great circles' worth - 4 x πr².)",
  selfExplanation: {
    prompt: "A closed hemisphere (a dome with a floor) has radius 6 cm. Its TOTAL surface area is...",
    choices: [
      "72π - exactly half the sphere, since it is half a sphere",
      "108π - the curved half (72π) PLUS the flat circle (36π)",
    ],
    answer: "108π - the curved half (72π) PLUS the flat circle (36π)",
  },
  paired: "Closed hemisphere, r = 5 cm -> curved 2π x 25 = 50π; flat circle 25π; total 75π ≈ 235.62 cm2",
  faded: "\"Sphere, r = 7 cm: SA = 4π x ___ = ___π ≈ ___ cm2\" -> 49; 196π ≈ 615.75 cm2",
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
  },
  {
    n: 4, type: "short",
    question: "A ball has radius 7 cm. How much material covers it? (Model the ball as a sphere.)",
    answer: "615.75 cm2", accept: ["615.75 cm²", "196π", "196pi"],
    hints: [
      "Sphere formula, r = 7.",
      "4π x 49.",
      "SA = 196π ≈ ___ cm2.",
    ],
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
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Liam's problem: \"Find the surface area of a sphere with radius 3 cm.\" Liam writes: SA = 4π(3) = 12π ≈ 37.70 cm2. Find Liam's mistake and write the correct surface area.",
    answer: "113.10 cm2 - Liam did not square the radius: SA = 4π(3²) = 4π x 9 = 36π ≈ 113.10 cm2", accept: ["Liam did not square the radius. SA = 4π(3²) = 4π x 9 = 36π ≈ 113.10 cm2.", "113.10 cm²", "36π", "36pi"],
    hints: [
      "Read Liam's line against the formula 4πr², symbol by symbol. One symbol is missing.",
      "The formula needs r² = 9, not r = 3. His answer is exactly one third of the correct one - he lost a factor of r.",
      "Correct: SA = 4π x 9 = 36π ≈ ___ cm2.",
    ],
    wrongFeedback:
      "The formula is 4πr² - the radius is SQUARED. Read your substitution symbol by symbol against the formula before you compute: 4 · π · r², with r² = 9 when r = 3.",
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
  },
];
