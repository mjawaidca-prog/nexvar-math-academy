// Lesson C10U03 L2 - transcribed from curriculum/content/C10U03-trigonometry.md
import type { PracticeItem } from "../u04";

export const C10U03L2_GOAL =
  "I can find an unknown side of a right triangle when I know one acute angle and one side: I choose the ratio that uses the known side and the unknown side, write the equation, and rearrange it — multiplying when the unknown is in the numerator and dividing when it is in the denominator.";

export const C10U03L2_VOCAB = [
  { term: "Reference angle", def: "the marked acute angle the ratio is built from; opposite and adjacent are named relative to it." },
  { term: "Unknown (pronumeral)", def: "the side we are solving for, written as a letter (x, h, …) inside the ratio equation." },
  { term: "Isolate", def: "to rearrange an equation so the unknown stands alone on one side; whatever is done to one side is done to the other." },
];

export const C10U03L2_TEACHING = {
  workedExample:
    "A right triangle has hypotenuse 20 cm. The marked angle is 30°. Find the side opposite the 30° angle. Step 1: Sides in play: hypotenuse (known, 20) and opposite (unknown, x). The ratio that uses exactly those two is sin (SOH). Step 2: Write the definition with the angle and numbers: sin 30° = x/20. Step 3: x is in the numerator. Multiply both sides by 20: x = 20 × sin 30° = 20 × 0.5 = 10 cm. Sanity check: 10 < 20 ✓ (a leg must be shorter than the hypotenuse), and sin 30° = 0.5 exactly, so the opposite side is exactly half the hypotenuse — worth remembering.",
  selfExplanation: {
    prompt: "In sin 30° = x/20, why do we multiply by 20 instead of dividing?",
    choices: [
      "x is multiplied by (1/20) through the fraction; multiplying by 20 undoes that and leaves x alone",
      "Because the hypotenuse is always the biggest number",
    ],
    answer: "x is multiplied by (1/20) through the fraction; multiplying by 20 undoes that and leaves x alone",
  },
  paired: "Hypotenuse 15 cm, marked angle 40°, find the adjacent side -> 11.5 cm (cos 40° = x/15, so x = 15 × cos 40° = 15 × 0.766 = 11.5 cm)",
  faded:
    "\"Marked angle 35°, adjacent side 9 m, opposite side x: tan 35° = x/9, so x = 9 × tan 35° = 9 × 0.700 = ___ m\" -> 6.3 m",
};

export const C10U03L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A right triangle has hypotenuse 20 cm and a marked angle of 30°. Find the side opposite the marked angle.",
    answer: "10 cm", accept: ["10", "10 cm (x = 20 × sin 30° = 20 × 0.5)"],
    hints: [
      "Known side and wanted side are hypotenuse and opposite — which ratio uses only those two?",
      "sin 30° = x/20; x is in the numerator.",
      "x = 20 × sin 30°, and sin 30° = 0.5 exactly — finish the multiplication.",
    ],
  },
  {
    n: 2, type: "short",
    question: "A right triangle has hypotenuse 15 cm and a marked angle of 40°. Find the side adjacent to the marked angle.",
    answer: "11.5 cm", accept: ["11.5", "11.5 cm (x = 15 × cos 40° ≈ 15 × 0.766)"],
    hints: [
      "Hypotenuse plus adjacent — that is CAH.",
      "cos 40° = x/15, unknown on top.",
      "x = 15 × cos 40° — use your calculator for cos 40° ≈ 0.766 and finish.",
    ],
  },
  {
    n: 3, type: "short",
    question: "A right triangle has a marked angle of 35°. The side adjacent to the angle is 9 m. Find the side opposite the angle.",
    answer: "6.3 m", accept: ["6.3", "6.3 m (x = 9 × tan 35° ≈ 9 × 0.700)"],
    hints: [
      "Opposite and adjacent only — the hypotenuse stays out: TOA.",
      "tan 35° = x/9.",
      "x = 9 × tan 35°, with tan 35° ≈ 0.700 — finish.",
    ],
  },
  {
    n: 4, type: "mc",
    question: "A right triangle has hypotenuse 12 cm and a marked angle of 50°. x is the side adjacent to the marked angle. Which equation finds x?",
    choices: ["x = 12 × sin 50°", "x = cos 50° ÷ 12", "x = 12 × cos 50°", "x = 12 ÷ cos 50°"], answer: "x = 12 × cos 50°",
    hints: [
      "Adjacent + hypotenuse means cos. Cross out the sin option.",
      "x sits in the numerator of cos 50° = x/12 — so solving multiplies, never divides.",
      "x = 12 × cos 50° — that is option C. (A finds the opposite side; D would give a \"leg\" longer than the hypotenuse: 12 ÷ 0.643 ≈ 18.7 — impossible.)",
    ],
  },
  {
    n: 5, type: "short",
    question: "A kite string is 50 m long and perfectly straight. The string makes a 60° angle with the ground. How high is the kite above the ground?",
    answer: "43.3 m", accept: ["43.3", "43.3 m (h = 50 × sin 60° ≈ 50 × 0.866)"],
    hints: [
      "Model it: ground, string, and the vertical line under the kite form the triangle. Which side is the string?",
      "Height is opposite the 60° angle, string is hypotenuse: sin.",
      "h = 50 × sin 60°, with sin 60° ≈ 0.866 — finish.",
    ],
  },
  {
    n: 6, type: "short",
    question: "A right triangle has a marked angle of 60° and the adjacent side is 10 cm. Find the hypotenuse.",
    answer: "20 cm", accept: ["20", "20 cm (h = 10 ÷ cos 60° = 10 ÷ 0.5)"],
    hints: [
      "Adjacent + hypotenuse = cos, and this time the hypotenuse is the unknown.",
      "The unknown is in the denominator: h = adjacent ÷ cos(angle).",
      "h = 10 ÷ cos 60°, and cos 60° = 0.5 exactly — finish.",
    ],
  },
  {
    n: 7, type: "short",
    question: "A right triangle has a marked angle of 25° and the side opposite the angle is 7 cm. Find the hypotenuse.",
    answer: "16.6 cm", accept: ["16.6", "16.6 cm (h = 7 ÷ sin 25° ≈ 7 ÷ 0.423)"],
    hints: [
      "Opposite + hypotenuse = sin; the unknown is the hypotenuse.",
      "Denominator unknown: h = opposite ÷ sin(angle).",
      "h = 7 ÷ sin 25°, with sin 25° ≈ 0.423 — finish.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Jordan's problem: \"A right triangle has hypotenuse 14 cm and a marked angle of 45°. Find the side opposite the angle.\" Jordan writes: x = 14 ÷ sin 45° = 19.8 cm. Find Jordan's mistake and write the correct length.",
    answer: "9.9 cm", accept: ["Jordan divided, but the unknown is in the numerator of sin 45° = x/14, so the fix is to multiply: x = 14 × sin 45° ≈ 9.9 cm. His 19.8 cm is impossible — a leg cannot be longer than the 14 cm hypotenuse.", "9.9"],
    hints: [
      "Sanity check first: can any side of this triangle be 19.8 cm when the hypotenuse — the longest side — is 14?",
      "Write the definition: sin 45° = x/14. Where does x sit, top or bottom?",
      "x = 14 × sin 45°, with sin 45° ≈ 0.707 — finish, and note the answer must come out under 14.",
    ],
  },
  {
    n: 9, type: "short",
    question: "A loading ramp rises 1.2 m. The ramp surface makes a 15° angle with the ground. How long is the ramp surface?",
    answer: "4.6 m", accept: ["4.6", "4.6 m (L = 1.2 ÷ sin 15° ≈ 1.2 ÷ 0.259)"],
    hints: [
      "The ramp surface is the hypotenuse; the rise is opposite the 15° angle. Which ratio?",
      "The unknown is the denominator of sin 15° = 1.2/L, so divide the known side by the ratio.",
      "L = 1.2 ÷ sin 15°, with sin 15° ≈ 0.259 — finish.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A right triangle has hypotenuse 26 cm and a marked angle of 67°. Find BOTH legs, then the perimeter of the triangle.",
    answer: "Opposite = 23.9 cm; adjacent = 10.2 cm; perimeter = 60.1 cm", accept: ["Opposite = 23.9 cm (26 × sin 67° ≈ 26 × 0.921); adjacent = 10.2 cm (26 × cos 67° ≈ 26 × 0.391); perimeter = 26 + 23.9 + 10.2 = 60.1 cm.", "60.1 cm"],
    hints: [
      "Two separate ratio jobs: opposite comes from sin, adjacent from cos — both unknowns are numerators.",
      "opp = 26 × sin 67°; adj = 26 × cos 67°. Compute both legs before adding anything.",
      "Add hypotenuse + both legs (26 + 23.9 + 10.2) — use your unrounded leg values, then round the total at the end.",
    ],
  },
];
