// Lesson C10U03 L1 - transcribed from curriculum/content/C10U03-trigonometry.md
import type { PracticeItem } from "../u04";
import type { C10U03LessonData } from "./index";

export const C10U03L1_GOAL =
  "I can explain why, in any right triangle with the same acute angle, the ratios opposite/hypotenuse, adjacent/hypotenuse and opposite/adjacent are always the same number — and I can name the hypotenuse, opposite and adjacent sides for a marked angle and compute sin, cos and tan from side lengths.";

export const C10U03L1_VOCAB = [
  { term: "Hypotenuse", def: "the side across from the right angle; always the longest side. It never changes with the marked angle." },
  { term: "Opposite side", def: "the side directly across from the marked acute angle; it does not touch that angle." },
  { term: "Adjacent side", def: "the side that forms the marked angle together with the hypotenuse; it is not the hypotenuse." },
  { term: "Primary trigonometric ratio", def: "one of sine, cosine, tangent: a ratio of two side lengths that depends only on the angle, never on the triangle's size." },
];

export const C10U03L1_TEACHING: C10U03LessonData["teaching"] = {
  workedExample:
    "Draw a right triangle with acute angle θ = the marked angle. Its sides are: opposite θ = 3, adjacent to θ = 4, hypotenuse = 5. Now double every side: 6, 8, 10. Now triple: 9, 12, 15. Step 1: opposite ÷ hypotenuse: 3/5 = 0.6; 6/10 = 0.6; 9/15 = 0.6. It never moves. Step 2: adjacent ÷ hypotenuse: 4/5 = 8/10 = 12/15 = 0.8. Opposite ÷ adjacent: 3/4 = 6/8 = 9/12 = 0.75. Also constant. Say it plainly: similar right triangles share angles, so these three ratios are properties of the angle, not of the triangle. That is the whole idea of trigonometry — measure the ratio once, use it at any size.",
  selfExplanation: {
    prompt: "A fourth similar triangle has hypotenuse 25. Without measuring, opposite ÷ hypotenuse is still 0.6 because…",
    choices: [
      "The triangles are similar, so corresponding side ratios are equal",
      "25 is a multiple of 5, and multiples keep decimals",
      "Because the hypotenuse is a multiple of 5 in both triangles",
    ],
    answer: "The triangles are similar, so corresponding side ratios are equal",
  },
  paired: "A similar triangle has hypotenuse 20 and the same marked angle θ. Using the ratio 0.6, find the side opposite θ -> 12 (20 × 0.6 = 12)",
  faded:
    "\"Same family, hypotenuse 50: opposite = 50 × ___ = ___\" -> 0.6; 30",
  visuals: {
    workedExample: {
      kind: "triangle",
      legs: [4, 3],
      rightAngleAt: 1,
      sideLabels: ["4", "3", "5"],
      angleLabels: ["θ", null, null],
      second: {
        legs: [8, 6],
        rightAngleAt: 1,
        sideLabels: ["8", "6", "10"],
        angleLabels: ["θ", null, null],
        label: "the doubled triangle",
      },
      caption:
        "Two similar right triangles with the same marked angle θ: sides 3, 4, 5 and their doubles 6, 8, 10. (A third, 9, 12, 15, behaves the same.) Opposite ÷ hypotenuse: 3/5 = 6/10 = 0.6 — it never moves. The ratios belong to the angle, not to the triangle's size.",
    },
    paired: {
      kind: "triangle",
      legs: [16, 12],
      rightAngleAt: 1,
      sideLabels: ["16", "12", "20"],
      angleLabels: ["θ", null, null],
      caption:
        "The similar triangle with hypotenuse 20 and the same angle θ. The opposite side is the ratio times the hypotenuse: 20 × 0.6 = 12 — and the triangle drawn here confirms it: opposite 12, adjacent 16, hypotenuse 20.",
    },
  },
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
    wrongFeedback: "The hypotenuse never moves: it is AC = 10 cm, across from the right angle at B. Opposite and adjacent swap with the marked angle — for angle A, BC = 8 cm does not touch A (opposite) and AB = 6 cm touches A (adjacent).",
    visual: {
      kind: "triangle",
      legs: [6, 8],
      rightAngleAt: 1,
      sideLabels: ["AB = 6 cm", "BC = 8 cm", "CA = 10 cm"],
      angleLabels: ["θ", null, null],
      vertexLabels: ["A", "B", "C"],
      caption:
        "Triangle ABC with its right angle at B and the marked angle at A. Name each side FROM the marked angle: the side across the triangle that touches neither A nor the right angle is the hypotenuse; the side facing A is opposite; the side forming A with the hypotenuse is adjacent. Their lengths are labelled.",
    },
  },
  {
    n: 2, type: "short",
    question: "Triangle ABC has its right angle at B. AB = 6 cm, BC = 8 cm, AC = 10 cm. Find sin A as a decimal.",
    answer: "0.8", accept: ["sin A = 0.8"],
    hints: [
      "Sin pairs which two sides? (SOH)",
      "sin A = opposite ÷ hypotenuse, and those sides are 8 and 10.",
      "sin A = 8 ÷ 10 — finish the division.",
    ],
    wrongFeedback: "Sin is SOH — opposite over hypotenuse. For angle A that is 8 ÷ 10 = 0.8. If you got 0.6 you divided the adjacent side (6) instead — that quotient is cos A.",
    visual: {
      kind: "triangle",
      legs: [6, 8],
      rightAngleAt: 1,
      sideLabels: ["AB = 6 cm", "BC = 8 cm", "CA = 10 cm"],
      angleLabels: ["θ", null, null],
      vertexLabels: ["A", "B", "C"],
      caption:
        "The same triangle ABC. sin A uses TWO of the labelled sides: opposite A over hypotenuse. Divide them — sin A is the decimal ?.",
    },
  },
  {
    n: 3, type: "short",
    question: "Triangle ABC has its right angle at B. AB = 6 cm, BC = 8 cm, AC = 10 cm. Find cos A and tan A.",
    answer: "cos A = 0.6; tan A = 8/6 ≈ 1.33", accept: ["0.6; 1.33", "cos A = 0.6; tan A = 1.33"],
    hints: [
      "Cos uses adjacent and hypotenuse; tan uses opposite and adjacent (CAH, TOA).",
      "cos A = 6 ÷ 10; tan A = 8 ÷ 6.",
      "Do both divisions; tan comes out bigger than 1 — that is allowed, because the opposite side (8) is longer than the adjacent (6).",
    ],
    wrongFeedback: "Split the two jobs: cos A = adjacent ÷ hypotenuse = 6 ÷ 10 = 0.6, and tan A = opposite ÷ adjacent = 8 ÷ 6 ≈ 1.33. Tan can pass 1 here because the opposite side (8) is longer than the adjacent (6).",
    visual: {
      kind: "triangle",
      legs: [6, 8],
      rightAngleAt: 1,
      sideLabels: ["AB = 6 cm", "BC = 8 cm", "CA = 10 cm"],
      angleLabels: ["θ", null, null],
      vertexLabels: ["A", "B", "C"],
      caption:
        "The same triangle ABC. cos A is adjacent over hypotenuse; tan A is opposite over adjacent. Both ratios are built from the labelled sides — compute each one.",
    },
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
    wrongFeedback: "Tan never touches the hypotenuse, so any choice with 13 is out. Tan = opposite ÷ adjacent = 5 ÷ 12. 5/13 is sin of this angle and 12/5 is tan of the other acute angle.",
    visual: {
      kind: "triangle",
      legs: [12, 5],
      rightAngleAt: 1,
      sideLabels: ["12 cm", "5 cm", "13 cm"],
      angleLabels: ["θ", null, null],
      caption:
        "The 5-12-13 triangle with θ opposite the 5 cm side. tan θ is opposite over adjacent — build it from the two labelled legs, then read it off the choices.",
    },
  },
  {
    n: 5, type: "short",
    question: "A small right triangle has legs 8 m and 15 m and hypotenuse 17 m. A larger, similar right triangle has legs 16 m and 30 m and hypotenuse 34 m. Find sin of the angle opposite the shorter leg in BOTH triangles, and state what you notice.",
    answer: "0.47 in both triangles - they are equal", accept: ["Small: 8/17 ≈ 0.47. Large: 16/34 ≈ 0.47. They are equal — the ratio belongs to the angle, not the triangle's size.", "0.47; 0.47"],
    hints: [
      "Sin = opposite ÷ hypotenuse in each triangle separately.",
      "Small: 8 ÷ 17. Large: 16 ÷ 34 (the shorter leg is still the opposite side).",
      "Both divisions give the same decimal — write it for each.",
    ],
    wrongFeedback: "Do each triangle on its own: small sin = 8 ÷ 17 ≈ 0.47 and large sin = 16 ÷ 34 ≈ 0.47. The sides doubled but the ratio did not — that sameness is the point of the item.",
    visual: {
      kind: "triangle",
      legs: [15, 8],
      rightAngleAt: 1,
      sideLabels: ["15 m", "8 m", "17 m"],
      angleLabels: ["θ", null, null],
      second: {
        legs: [30, 16],
        rightAngleAt: 1,
        sideLabels: ["30 m", "16 m", "34 m"],
        angleLabels: ["θ", null, null],
        label: "the larger triangle",
      },
      caption:
        "Both triangles, drawn at true relative scale, sharing the angle θ opposite the shorter leg. Compute sin θ in EACH triangle from its own labelled sides — then state what you notice.",
    },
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
    wrongFeedback: "Cos is built from the side that touches the marked angle. At F, EF = 12 cm touches F and is not the hypotenuse, so cos F = 12 ÷ 15 = 0.8. Using DE = 9 gives sin F instead.",
    visual: {
      kind: "triangle",
      legs: [12, 9],
      rightAngleAt: 1,
      sideLabels: ["EF = 12 cm", "DE = 9 cm", "DF = 15 cm"],
      angleLabels: ["∠F", null, null],
      vertexLabels: ["F", "E", "D"],
      caption:
        "Triangle DEF with its right angle at E, drawn with F at the marked corner. cos F is built FROM F: the side forming F with the hypotenuse is its adjacent. Divide adjacent by hypotenuse — cos F is the decimal ?.",
    },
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
    wrongFeedback: "Tan pairs the two legs and ignores the ramp surface: tan = rise ÷ run = 0.9 ÷ 1.2 = 0.75. If you used 1.5 m anywhere, you fed tan the hypotenuse, which it never takes.",
    visual: {
      kind: "triangle",
      legs: [1.2, 0.9],
      rightAngleAt: 1,
      sideLabels: ["1.2 m (run)", "0.9 m (rise)", "1.5 m (ramp)"],
      angleLabels: ["θ", null, null],
      caption:
        "The ramp as a right triangle: run 1.2 m, rise 0.9 m, ramp surface 1.5 m, with θ where the ramp meets the ground. tan θ is rise over run — opposite over adjacent. Compute it.",
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Maya works with triangle ABC from Q1 (right angle at B; AB = 6, BC = 8, AC = 10). She writes: \"sin C = 8/10 = 0.8, because BC is the side I use for angle C.\" Find Maya's mistake and write the correct value of sin C.",
    answer: "sin C = 0.6", accept: ["BC is ADJACENT to C, not opposite — it touches C. The side opposite C is AB = 6 cm, so sin C = 6/10 = 0.6.", "sin C = 6/10 = 0.6"],
    hints: [
      "Put your finger on angle C. Does BC touch it? A side that touches the marked angle can never be its opposite side.",
      "The opposite side is the one across the triangle from C: AB. sin C = AB ÷ AC.",
      "sin C = 6 ÷ 10 — finish, and compare with Maya's 0.8.",
    ],
    wrongFeedback: "Opposite means ACROSS from the angle - the side that does not touch it. For angle C, BC touches C, so BC is adjacent; the side opposite C is AB = 6, and sin C = 6/10 = 0.6.",
    visual: {
      kind: "triangle",
      legs: [6, 8],
      rightAngleAt: 1,
      sideLabels: ["AB = 6 cm", "BC = 8 cm", "CA = 10 cm"],
      angleLabels: [null, null, "∠C"],
      vertexLabels: ["A", "B", "C"],
      caption:
        "Triangle ABC again — but the marked angle is now at C. Maya used BC for angle C 'because BC is the side I use for angle A'. A side's job depends on WHERE YOU STAND: from C, the opposite side is the one C does not touch at all. sin C is that side over the hypotenuse — the value is ?.",
    },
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
    wrongFeedback: "Cos = adjacent ÷ hypotenuse. The hypotenuse is 13 and the leg next to θ is 12, so cos θ = 12/13. Anything over 1 (13/12, 13/5) is impossible for cosine, and 5/12 is tan θ.",
    visual: {
      kind: "triangle",
      legs: [12, 5],
      rightAngleAt: 1,
      sideLabels: ["12", "5", "13"],
      angleLabels: ["θ", null, null],
      caption:
        "The 5-12-13 triangle with θ opposite the 5 side; you are given sin θ = 5/13. cos θ uses the OTHER leg over the same hypotenuse — read it off the choices.",
    },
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
    wrongFeedback: "Similar triangles keep the ratio: sin θ = 5/13 in both. The large hypotenuse is 3 x the small one (39 = 3 x 13), so the opposite side triples too: 3 x 5 = 15 cm.",
    visual: {
      kind: "triangle",
      legs: [12, 5],
      rightAngleAt: 1,
      sideLabels: ["12 cm", "5 cm", "13 cm"],
      angleLabels: ["θ", null, null],
      second: {
        legs: [36, 15],
        rightAngleAt: 1,
        sideLabels: [null, "?", "39 cm"],
        angleLabels: ["θ", null, null],
        label: "the large triangle",
      },
      caption:
        "The similar pair at true relative scale, sharing θ. In the small triangle, opposite over hypotenuse is 5/13 — and that ratio cannot change with size. The large triangle's hypotenuse is 39 cm; its opposite side is the ?.",
    },
  },
];
