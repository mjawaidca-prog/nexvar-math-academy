// Lesson C10U03 L1 - transcribed from curriculum/content/C10U03-trigonometry.md
import type { PracticeItem } from "../u04";

export const C10U03L1_GOAL =
  "I can explain why, in any right triangle with the same acute angle, the ratios opposite/hypotenuse, adjacent/hypotenuse and opposite/adjacent are always the same number — and I can name the hypotenuse, opposite and adjacent sides for a marked angle and compute sin, cos and tan from side lengths.";

export const C10U03L1_VOCAB = [
  { term: "Hypotenuse", def: "the side across from the right angle; always the longest side. It never changes with the marked angle." },
  { term: "Opposite side", def: "the side directly across from the marked acute angle; it does not touch that angle." },
  { term: "Adjacent side", def: "the side that forms the marked angle together with the hypotenuse; it is not the hypotenuse." },
  { term: "Primary trigonometric ratio", def: "one of sine, cosine, tangent: a ratio of two side lengths that depends only on the angle, never on the triangle's size." },
];

export const C10U03L1_TEACHING = {
  workedExample:
    "Draw a right triangle with acute angle θ = the marked angle. Its sides are: opposite θ = 3, adjacent to θ = 4, hypotenuse = 5. Now double every side: 6, 8, 10. Now triple: 9, 12, 15. Step 1: opposite ÷ hypotenuse: 3/5 = 0.6; 6/10 = 0.6; 9/15 = 0.6. It never moves. Step 2: adjacent ÷ hypotenuse: 4/5 = 8/10 = 12/15 = 0.8. Opposite ÷ adjacent: 3/4 = 6/8 = 9/12 = 0.75. Also constant. Say it plainly: similar right triangles share angles, so these three ratios are properties of the angle, not of the triangle. That is the whole idea of trigonometry — measure the ratio once, use it at any size.",
  selfExplanation: {
    prompt: "A fourth similar triangle has hypotenuse 25. Without measuring, opposite ÷ hypotenuse is still 0.6 because…",
    choices: [
      "The triangles are similar, so corresponding side ratios are equal",
      "25 is a multiple of 5, and multiples keep decimals",
    ],
    answer: "The triangles are similar, so corresponding side ratios are equal",
  },
  paired: "A similar triangle has hypotenuse 20 and the same marked angle θ. Using the ratio 0.6, find the side opposite θ -> 12 (20 × 0.6 = 12)",
  faded:
    "\"Same family, hypotenuse 50: opposite = 50 × ___ = ___\" -> 0.6; 30",
};

export const C10U03L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Triangle ABC has its right angle at B. AB = 6 cm, BC = 8 cm, AC = 10 cm. For the marked angle at A, name the hypotenuse, the opposite side and the adjacent side, with their lengths.",
    answer: "Hypotenuse AC = 10 cm; opposite side BC = 8 cm; adjacent side AB = 6 cm", accept: ["AC = 10 cm; BC = 8 cm; AB = 6 cm"],
    hints: [
      "Start with the side across from the right angle — it is the hypotenuse whatever angle is marked.",
      "Opposite = the side that never touches A; adjacent = the side that touches A and is not the hypotenuse.",
      "Across from B is AC; not touching A is BC; touching A (not AC) is AB.",
    ],
  },
  {
    n: 2, type: "short",
    question: "In the same triangle ABC, find sin A as a decimal.",
    answer: "0.8", accept: ["sin A = 0.8"],
    hints: [
      "Sin pairs which two sides? (SOH)",
      "sin A = opposite ÷ hypotenuse, and from Q1 those are 8 and 10.",
      "sin A = 8 ÷ 10 — finish the division.",
    ],
  },
  {
    n: 3, type: "short",
    question: "In triangle ABC, find cos A and tan A.",
    answer: "cos A = 0.6; tan A = 8/6 ≈ 1.33", accept: ["0.6; 1.33", "cos A = 0.6; tan A = 1.33"],
    hints: [
      "Cos uses adjacent and hypotenuse; tan uses opposite and adjacent (CAH, TOA).",
      "cos A = 6 ÷ 10; tan A = 8 ÷ 6.",
      "Do both divisions; tan comes out bigger than 1 — that is allowed, because the opposite side (8) is longer than the adjacent (6).",
    ],
  },
  {
    n: 4, type: "mc",
    question: "A right triangle has sides 5 cm, 12 cm and 13 cm, with the right angle between the 5 cm and 12 cm sides. For the angle opposite the 5 cm side, tan is:",
    choices: ["5/13", "5/12", "12/5", "12/13"], answer: "5/12",
    hints: [
      "Tan never uses the hypotenuse — cross out any option with 13 in it.",
      "Tan = opposite ÷ adjacent; opposite is 5, so the adjacent side must be 12.",
      "tan = 5 ÷ 12 — that is option B. (A is sin of that angle; C is the reciprocal — tan of the other acute angle; D is cos.)",
    ],
  },
  {
    n: 5, type: "short",
    question: "A small right triangle has legs 3 m and 4 m and hypotenuse 5 m. A larger, similar right triangle has legs 9 m and 12 m and hypotenuse 15 m. Find sin of the angle opposite the shorter leg in BOTH triangles, and state what you notice.",
    answer: "0.6 in both triangles - they are equal", accept: ["Small: 3/5 = 0.6. Large: 9/15 = 0.6. They are equal — the ratio belongs to the angle, not the triangle's size.", "0.6; 0.6"],
    hints: [
      "Sin = opposite ÷ hypotenuse in each triangle separately.",
      "Small: 3 ÷ 5. Large: 9 ÷ 15 (the shorter leg is still the opposite side).",
      "Both divisions give the same decimal — write it for each.",
    ],
  },
  {
    n: 6, type: "short",
    question: "Triangle DEF has its right angle at E. DE = 9 cm, EF = 12 cm, DF = 15 cm. Find cos F.",
    answer: "0.8", accept: ["cos F = 0.8", "12/15 = 0.8", "12/15"],
    hints: [
      "Mark angle F: which side touches F and is not the hypotenuse?",
      "cos F = adjacent ÷ hypotenuse = 12 ÷ 15.",
      "Finish the division and simplify the decimal.",
    ],
  },
  {
    n: 7, type: "short",
    question: "A wheelchair ramp rises 0.9 m over a horizontal run of 1.2 m; the ramp surface itself is 1.5 m long. For the angle the ramp makes with the ground, find tan of that angle.",
    answer: "0.75", accept: ["tan = 0.75", "0.9/1.2 = 0.75"],
    hints: [
      "The ramp surface is the hypotenuse — tan does not use it. Which sides does tan use?",
      "Opposite the ground angle is the vertical rise; adjacent is the horizontal run.",
      "tan = 0.9 ÷ 1.2 — finish it.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Maya works with triangle ABC from Q1 (right angle at B; AB = 6, BC = 8, AC = 10). She writes: \"sin C = 8/10 = 0.8, because BC is the side I use for angle C.\" Find Maya's mistake and write the correct value of sin C.",
    answer: "sin C = 0.6", accept: ["BC is ADJACENT to C, not opposite — it touches C. The side opposite C is AB = 6 cm, so sin C = 6/10 = 0.6.", "0.6", "sin C = 6/10 = 0.6"],
    hints: [
      "Put your finger on angle C. Does BC touch it? A side that touches the marked angle can never be its opposite side.",
      "The opposite side is the one across the triangle from C: AB. sin C = AB ÷ AC.",
      "sin C = 6 ÷ 10 — finish, and compare with Maya's 0.8.",
    ],
  },
  {
    n: 9, type: "mc",
    question: "In a 5-12-13 right triangle, θ is the angle opposite the side of length 5, and sin θ = 5/13. What is cos θ?",
    choices: ["13/12", "5/12", "12/13", "13/5"], answer: "12/13",
    hints: [
      "Cos = adjacent ÷ hypotenuse. You know the hypotenuse is 13 — which options have 13 in the denominator and a leg on top?",
      "The side adjacent to θ is the leg that is not 5 and not 13: it is 12.",
      "cos θ = 12 ÷ 13 — option C. (B is tan θ; A and D are bigger than 1, impossible for cosine, which is a leg over the longest side.)",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Two similar right triangles share the marked angle θ. In the small triangle the hypotenuse is 13 cm and the side opposite θ is 5 cm. In the large triangle the hypotenuse is 39 cm. Find the side opposite θ in the large triangle.",
    answer: "15 cm", accept: ["15", "15 cm (sin θ = 5/13; large opposite = 39 × 5/13 = 15)"],
    hints: [
      "First find the ratio the two triangles share: sin θ from the small triangle.",
      "In the large triangle, opposite = hypotenuse × sin θ.",
      "opposite = 39 × (5 ÷ 13) — finish the arithmetic.",
    ],
  },
];
