// Lesson C10U03 L3 - transcribed from curriculum/content/C10U03-trigonometry.md
import type { PracticeItem } from "../u04";

export const C10U03L3_GOAL =
  "I can find an unknown acute angle of a right triangle when I know two sides: I build the ratio from the two known sides, then use the inverse key (sin⁻¹, cos⁻¹, tan⁻¹) to undo the ratio and recover the angle.";

export const C10U03L3_VOCAB = [
  { term: "Inverse trigonometric ratio", def: "the calculator operation that undoes a ratio: sin⁻¹, cos⁻¹, tan⁻¹. Feed it a ratio, get back the angle." },
  { term: "Ratio value", def: "the decimal you get by dividing the two sides before touching the inverse key, e.g. 6 ÷ 12 = 0.5." },
  { term: "Acute angle", def: "an angle between 0° and 90°; both non-right angles of a right triangle are acute, so every angle answer in this unit lands in that range." },
];

export const C10U03L3_TEACHING = {
  workedExample:
    "A right triangle has hypotenuse 12 cm. The side opposite the marked angle θ is 6 cm. Find θ. Step 1: Sides in play: opposite and hypotenuse -> sin. Step 2: Build the ratio value first, as an ordinary division: sin θ = 6/12 = 0.5. Step 3: Undo it. θ = sin⁻¹(0.5) = 30°. Say it plainly: the calculator's sin⁻¹ does not \"do trigonometry\" — it answers one question: \"sin of what angle equals this number?\"",
  selfExplanation: {
    prompt: "Why must the division 6 ÷ 12 happen before the inverse key?",
    choices: [
      "The inverse key needs the ratio value as its input — it undoes a ratio, not a pair of sides",
      "Calculators cannot divide and invert at the same time",
    ],
    answer: "The inverse key needs the ratio value as its input — it undoes a ratio, not a pair of sides",
  },
  paired: "Hypotenuse 10 cm, side adjacent to θ is 8 cm. Find θ -> 37° (cos θ = 8/10 = 0.8, so θ = cos⁻¹(0.8) = 37°)",
  faded:
    "\"Opposite 5 cm, adjacent 12 cm: tan θ = 5/12 ≈ 0.417, so θ = tan⁻¹(0.417) = ___°\" -> 23°",
};

export const C10U03L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A right triangle has hypotenuse 12 cm and the side opposite the marked angle is 6 cm. Find the marked angle.",
    answer: "30°", accept: ["30", "30 degrees", "θ = 30°"],
    hints: [
      "Which two sides do you have, and which ratio uses exactly them?",
      "Divide first: 6 ÷ 12 = 0.5. The inverse key comes second.",
      "θ = sin⁻¹(0.5) — press it (the answer is a \"nice\" angle).",
    ],
  },
  {
    n: 2, type: "short",
    question: "A right triangle has hypotenuse 10 cm and the side adjacent to the marked angle is 8 cm. Find the marked angle.",
    answer: "37°", accept: ["37", "37 degrees", "θ = 37°"],
    hints: [
      "Adjacent + hypotenuse — CAH. The inverse of cos is cos⁻¹.",
      "Ratio value: 8 ÷ 10 = 0.8.",
      "θ = cos⁻¹(0.8) — between 30° and 45°, closer to 45°? No — cos shrinks as the angle grows; 0.8 is a \"large\" cos, so expect the smaller end, about 37°.",
    ],
  },
  {
    n: 3, type: "short",
    question: "A right triangle has the side opposite the marked angle equal to 5 cm and the adjacent side equal to 12 cm. Find the angle.",
    answer: "23°", accept: ["23", "23 degrees", "θ = 23°"],
    hints: [
      "No hypotenuse in sight — only one ratio is available.",
      "tan θ = opposite ÷ adjacent = 5 ÷ 12.",
      "θ = tan⁻¹(0.417): the opposite is much shorter than the adjacent, so expect a small angle, low twenties.",
    ],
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
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Priya's problem: \"A right triangle has the side opposite θ equal to 4 cm and hypotenuse 5 cm. Find θ.\" Priya writes sin θ = 5/4 = 1.25 and her calculator refuses sin⁻¹(1.25). Find Priya's mistake and write the correct angle.",
    answer: "53°", accept: ["Priya flipped the division: sin is opposite ÷ hypotenuse = 4/5 = 0.8, so θ = sin⁻¹(0.8) ≈ 53°. A sine value can never exceed 1, because the opposite side can never exceed the hypotenuse — 1.25 was the alarm bell.", "53", "53 degrees", "θ = 53°"],
    hints: [
      "A ratio of 1.25 for sine is impossible before any calculator work — which side must always be the bigger one in sin?",
      "Sin = opposite ÷ hypotenuse; Priya put the hypotenuse on top.",
      "sin θ = 4 ÷ 5 = 0.8, then θ = sin⁻¹(0.8) — a 3-4-5 triangle angle, in the low fifties.",
    ],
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
  },
];
