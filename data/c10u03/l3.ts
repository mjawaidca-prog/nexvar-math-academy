// Lesson C10U03 L3 - transcribed from curriculum/content/C10U03-trigonometry.md
import type { PracticeItem } from "../u04";
import type { C10U03LessonData } from "./index";

export const C10U03L3_GOAL =
  "I can find an unknown acute angle of a right triangle when I know two sides: I build the ratio from the two known sides, then use the inverse key (sin⁻¹, cos⁻¹, tan⁻¹) to undo the ratio and recover the angle.";

export const C10U03L3_VOCAB = [
  { term: "Inverse trigonometric ratio", def: "the calculator operation that undoes a ratio: sin⁻¹, cos⁻¹, tan⁻¹. Feed it a ratio, get back the angle." },
  { term: "Ratio value", def: "the decimal you get by dividing the two sides before touching the inverse key, e.g. 6 ÷ 12 = 0.5." },
  { term: "Acute angle", def: "an angle between 0° and 90°; both non-right angles of a right triangle are acute, so every angle answer in this unit lands in that range." },
];

export const C10U03L3_TEACHING: C10U03LessonData["teaching"] = {
  workedExample:
    "A right triangle has hypotenuse 12 cm. The side opposite the marked angle θ is 6 cm. Find θ. Step 1: Sides in play: opposite and hypotenuse -> sin. Step 2: Build the ratio value first, as an ordinary division: sin θ = 6/12 = 0.5. Step 3: Undo it. θ = sin⁻¹(0.5) = 30°. Say it plainly: the calculator's sin⁻¹ does not \"do trigonometry\" — it answers one question: \"sin of what angle equals this number?\"",
  selfExplanation: {
    prompt: "Why must the division 6 ÷ 12 happen before the inverse key?",
    choices: [
      "The inverse key needs the ratio value as its input — it undoes a ratio, not a pair of sides",
      "Calculators cannot divide and invert at the same time",
      "Because the inverse key expects the larger side divided by the smaller",
    ],
    answer: "The inverse key needs the ratio value as its input — it undoes a ratio, not a pair of sides",
  },
  paired: "Hypotenuse 10 cm, side adjacent to θ is 8 cm. Find θ -> 37° (cos θ = 8/10 = 0.8, so θ = cos⁻¹(0.8) = 37°)",
  faded:
    "\"Opposite 5 cm, adjacent 12 cm: tan θ = 5/12 ≈ 0.417, so θ = tan⁻¹(0.417) = ___°\" -> 23°",
  visuals: {
    workedExample: {
      kind: "triangle",
      legs: [10.4, 6],
      rightAngleAt: 1,
      sideLabels: [null, "6 cm", "12 cm"],
      angleLabels: ["?", null, null],
      caption:
        "Opposite side 6 cm, hypotenuse 12 cm, marked angle ?. Build the ratio first: sin θ = 6/12 = 0.5. Then undo it: θ = sin⁻¹(0.5) = 30°. The division happens BEFORE the inverse key.",
    },
    paired: {
      kind: "triangle",
      legs: [8, 6],
      rightAngleAt: 1,
      sideLabels: ["8 cm", null, "10 cm"],
      angleLabels: ["?", null, null],
      caption:
        "Adjacent side 8 cm, hypotenuse 10 cm, angle ?. cos θ = 8/10 = 0.8, so θ = cos⁻¹(0.8) ≈ 37°.",
    },
  },
};

export const C10U03L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A right triangle has hypotenuse 20 cm and the side opposite the marked angle is 12 cm. Find the marked angle.",
    answer: "37°", accept: ["37", "37 degrees", "θ = 37°"],
    hints: [
      "Which two sides do you have, and which ratio uses exactly them?",
      "Divide first: 12 ÷ 20 = 0.6. The inverse key comes second.",
      "θ = sin⁻¹(0.6) — press it; 0.6 is the sine of an angle in the high thirties.",
    ],
    wrongFeedback: "Opposite plus hypotenuse is sin: sin θ = 12 ÷ 20 = 0.6, so θ = sin⁻¹(0.6) ≈ 37°. Divide first, invert second — feeding the inverse key the two sides separately never recovers the angle.",
    visual: {
      kind: "triangle",
      legs: [16, 12],
      rightAngleAt: 1,
      sideLabels: [null, "12 cm", "20 cm"],
      angleLabels: ["?", null, null],
      caption:
        "Opposite 12 cm, hypotenuse 20 cm. The marked angle is the ?. Opposite over hypotenuse is sin — divide first, then press the inverse key.",
    },
  },
  {
    n: 2, type: "short",
    question: "A right triangle has hypotenuse 15 cm and the side adjacent to the marked angle is 9 cm. Find the marked angle.",
    answer: "53°", accept: ["53", "53 degrees", "θ = 53°"],
    hints: [
      "Adjacent + hypotenuse — CAH. The inverse of cos is cos⁻¹.",
      "Ratio value: 9 ÷ 15 = 0.6.",
      "θ = cos⁻¹(0.6) — cos shrinks as the angle grows; 0.6 is a smaller cos, so expect the larger end, about 53°.",
    ],
    wrongFeedback: "Adjacent plus hypotenuse is cos: cos θ = 9 ÷ 15 = 0.6, so θ = cos⁻¹(0.6) ≈ 53°. A cos of 0.6 belongs to an angle over 45° — if you landed near 37°, that is the complement, the triangle's other acute angle.",
    visual: {
      kind: "triangle",
      legs: [9, 12],
      rightAngleAt: 1,
      sideLabels: ["9 cm", null, "15 cm"],
      angleLabels: ["?", null, null],
      caption:
        "Adjacent 9 cm, hypotenuse 15 cm. The marked angle is the ?. Adjacent over hypotenuse is cos — build the decimal, then undo it with cos⁻¹.",
    },
  },
  {
    n: 3, type: "short",
    question: "A right triangle has the side opposite the marked angle equal to 7 cm and the adjacent side equal to 12 cm. Find the angle.",
    answer: "30°", accept: ["30", "30 degrees", "θ = 30°"],
    hints: [
      "No hypotenuse in sight — only one ratio is available.",
      "tan θ = opposite ÷ adjacent = 7 ÷ 12.",
      "θ = tan⁻¹(0.583): the opposite is shorter than the adjacent, so expect an angle under 45°, about 30°.",
    ],
    wrongFeedback: "No hypotenuse is in play, so tan is the ratio: tan θ = 7 ÷ 12 ≈ 0.583, so θ = tan⁻¹(0.583) ≈ 30°. Flipping the division (12 ÷ 7) finds the other acute angle, ≈ 60°.",
    visual: {
      kind: "triangle",
      legs: [12, 7],
      rightAngleAt: 1,
      sideLabels: ["12 cm", "7 cm", null],
      angleLabels: ["?", null, null],
      caption:
        "Opposite 7 cm, adjacent 12 cm — no hypotenuse is given or needed. Opposite over adjacent is tan: divide, then tan⁻¹. The angle is the ?.",
    },
  },
  {
    n: 4, type: "mc",
    question: "A right triangle has the side opposite θ equal to 9 cm and the adjacent side equal to 15 cm. Which calculation finds θ?",
    choices: ["θ = sin⁻¹(9/15)", "θ = cos⁻¹(9/15)", "θ = tan⁻¹(9/15)", "θ = tan⁻¹(15/9)"], answer: "θ = tan⁻¹(9/15)",
    hints: [
      "Opposite and adjacent are the ingredients of exactly one ratio.",
      "That ratio is tan, and tan is opposite over adjacent — not the reverse.",
      "θ = tan⁻¹(9 ÷ 15): option C. (A and B invent a hypotenuse of 15 that does not exist; D flips the division and finds the other acute angle, ≈ 59°.)",
    ],
    wrongFeedback: "Opposite and adjacent with no hypotenuse in sight means tan, and tan is opposite over adjacent: θ = tan⁻¹(9/15). Flipping to 15/9 finds the other acute angle (≈ 59°); sin⁻¹ and cos⁻¹ invent a hypotenuse of 15 that this triangle does not have.",
    visual: {
      kind: "triangle",
      legs: [15, 9],
      rightAngleAt: 1,
      sideLabels: ["15 cm", "9 cm", null],
      angleLabels: ["θ", null, null],
      caption:
        "θ with opposite 9 cm and adjacent 15 cm. Test each choice against this picture: the right calculation builds opposite-over-adjacent and undoes it with the inverse of the ratio that pairs those two sides.",
    },
  },
  {
    n: 5, type: "short",
    question: "A ramp rises 2 m over a horizontal run of 8 m. What angle does the ramp make with the ground?",
    answer: "14°", accept: ["14", "14 degrees", "θ = 14°"],
    hints: [
      "Rise is opposite the ground angle, run is adjacent. Which inverse?",
      "Ratio value: 2 ÷ 8 = 0.25 — a gentle ramp, so expect a small angle.",
      "θ = tan⁻¹(0.25) — finish on the calculator.",
    ],
    wrongFeedback: "Rise over run is tan: θ = tan⁻¹(2 ÷ 8) = tan⁻¹(0.25) ≈ 14°. A rise well under the run must give a gentle angle — if yours is over 45°, the division went the wrong way.",
    visual: {
      kind: "triangle",
      legs: [8, 2],
      rightAngleAt: 1,
      sideLabels: ["8 m", "2 m", null],
      angleLabels: ["?", null, null],
      caption:
        "The ramp's cross-section: run 8 m along the ground, rise 2 m. The angle the ramp makes with the ground is the ?, at the foot of the ramp. Rise over run is tan — divide, then inverse.",
    },
  },
  {
    n: 6, type: "short",
    question: "A right triangle has legs 7 cm (opposite the marked angle) and 24 cm (adjacent). Find the marked angle. (The hypotenuse is not given.)",
    answer: "16°", accept: ["16", "16 degrees", "θ = 16°"],
    hints: [
      "With no hypotenuse, tan is the only door.",
      "Ratio value: 7 ÷ 24 ≈ 0.292.",
      "θ = tan⁻¹(0.292). Cross-check available: the hypotenuse is 25 (7-24-25 triangle), and sin⁻¹(7/25) gives the same angle.",
    ],
    wrongFeedback: "No hypotenuse is given, so tan is the only door: θ = tan⁻¹(7 ÷ 24) ≈ tan⁻¹(0.292) ≈ 16°. The short leg faces a small angle — an answer near 74° means you divided 24 by 7 and found the other angle.",
    visual: {
      kind: "triangle",
      legs: [24, 7],
      rightAngleAt: 1,
      sideLabels: ["24 cm", "7 cm", null],
      angleLabels: ["?", null, null],
      caption:
        "Legs 7 cm (opposite the marked angle) and 24 cm (adjacent). With two LEGS in play, the ratio is tan — no hypotenuse is needed, which is why none is given. The angle is the ?.",
    },
  },
  {
    n: 7, type: "short",
    question: "A right triangle has hypotenuse 18 cm and the side adjacent to the marked angle is 15 cm. Find the marked angle.",
    answer: "34°", accept: ["34", "34 degrees", "θ = 34°"],
    hints: [
      "Adjacent and hypotenuse — cos and cos⁻¹.",
      "Ratio value: 15 ÷ 18 ≈ 0.833, a large cos, so the angle should be well under 45°.",
      "θ = cos⁻¹(0.833) — finish.",
    ],
    wrongFeedback: "Adjacent plus hypotenuse is cos: θ = cos⁻¹(15 ÷ 18) = cos⁻¹(0.833) ≈ 34°. A cos value that large (close to 1) must belong to a small angle — if you landed near 56°, you took the complement.",
    visual: {
      kind: "triangle",
      legs: [15, 9.9],
      rightAngleAt: 1,
      sideLabels: ["15 cm", null, "18 cm"],
      angleLabels: ["?", null, null],
      caption:
        "Adjacent 15 cm, hypotenuse 18 cm. The marked angle is the ?. Adjacent over hypotenuse is cos — build 15/18 first, then cos⁻¹.",
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Priya's problem: \"A right triangle has the side opposite θ equal to 4 cm and hypotenuse 5 cm. Find θ.\" Priya writes sin θ = 5/4 = 1.25 and her calculator refuses sin⁻¹(1.25). Find Priya's mistake and write the correct angle.",
    answer: "53°", accept: ["Priya flipped the division: sin is opposite ÷ hypotenuse = 4/5 = 0.8, so θ = sin⁻¹(0.8) ≈ 53°. A sine value can never exceed 1, because the opposite side can never exceed the hypotenuse — 1.25 was the alarm bell.", "53 degrees", "θ = 53°"],
    hints: [
      "A ratio of 1.25 for sine is impossible before any calculator work — which side must always be the bigger one in sin?",
      "Sin = opposite ÷ hypotenuse; Priya put the hypotenuse on top.",
      "sin θ = 4 ÷ 5 = 0.8, then θ = sin⁻¹(0.8) — a 3-4-5 triangle angle, in the low fifties.",
    ],
    wrongFeedback: "Sine is opposite ÷ hypotenuse = 4/5 = 0.8, so θ = sin⁻¹(0.8) ≈ 53°. A sine above 1 is the alarm bell: the opposite side can never exceed the hypotenuse, so 5/4 had the division backwards.",
    visual: {
      kind: "triangle",
      legs: [3, 4],
      rightAngleAt: 1,
      sideLabels: [null, "4 cm", "5 cm"],
      angleLabels: ["?", null, null],
      caption:
        "Opposite side 4 cm, hypotenuse 5 cm, angle ?. Priya built the ratio UPSIDE DOWN — 5/4 = 1.25 — and no sine can exceed 1, which is why her calculator refused. Build it right side up: opposite over hypotenuse, a value under 1, then sin⁻¹.",
    },
  },
  {
    n: 9, type: "short",
    question: "A 6 m ladder leans against a wall. Its top reaches 5.4 m up the wall. What angle does the ladder make with the ground?",
    answer: "64°", accept: ["64", "64 degrees", "θ = 64°"],
    hints: [
      "Draw the triangle: ground, wall, ladder. The ladder is which side?",
      "Height reached is opposite the ground angle; sin θ = 5.4 ÷ 6 = 0.9 — a ratio close to 1 means the angle is close to… steep.",
      "θ = sin⁻¹(0.9) — finish.",
    ],
    wrongFeedback: "The ladder is the hypotenuse and the 5.4 m reach is opposite the ground angle: sin θ = 5.4 ÷ 6 = 0.9, so θ = sin⁻¹(0.9) ≈ 64°. A ratio that close to 1 means a steep ladder — a small angle would mean the division was flipped.",
    visual: {
      kind: "triangle",
      legs: [2.6, 5.4],
      rightAngleAt: 1,
      sideLabels: [null, "5.4 m", "6 m"],
      angleLabels: ["?", null, null],
      caption:
        "The ladder is the hypotenuse: 6 m. Its top reaches 5.4 m up the wall — the side OPPOSITE the angle at the ground, which is the ?. Opposite over hypotenuse, then the inverse key.",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A right triangle has hypotenuse 25 cm. The side adjacent to the marked angle θ is 20 cm. Find θ, then find the other acute angle of the triangle.",
    answer: "θ = 37°; the other acute angle is 53°", accept: ["θ = 37° (cos⁻¹(20/25) = cos⁻¹(0.8) ≈ 36.9°); the other acute angle is 90° - 37° = 53°.", "37° and 53°", "37; 53"],
    hints: [
      "Step one is a CAH job: cos θ = 20 ÷ 25.",
      "θ = cos⁻¹(0.8). Write it down before step two.",
      "The two acute angles of a right triangle add to 90° (the third angle is the right angle, and the total is 180°): other angle = 90° - your θ.",
    ],
    wrongFeedback: "Adjacent + hypotenuse is cos: θ = cos⁻¹(20/25) = cos⁻¹(0.8) ≈ 37°. The two acute angles are complementary, so the other is 90° - 37° = 53°.",
    visual: {
      kind: "triangle",
      legs: [20, 15],
      rightAngleAt: 1,
      sideLabels: ["20 cm", null, "25 cm"],
      angleLabels: ["?", null, "?"],
      caption:
        "Adjacent 20 cm, hypotenuse 25 cm. The marked angle θ is the first ? — adjacent over hypotenuse, then cos⁻¹. The other acute angle, the second ?, is free once θ is known: the two acute angles of a right triangle add to 90°.",
    },
  },
];
