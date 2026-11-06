// Lesson C10U03 L2 - transcribed from curriculum/content/C10U03-trigonometry.md
import type { PracticeItem } from "../u04";
import type { C10U03LessonData } from "./index";

export const C10U03L2_GOAL =
  "I can find an unknown side of a right triangle when I know one acute angle and one side: I choose the ratio that uses the known side and the unknown side, write the equation, and rearrange it — multiplying when the unknown is in the numerator and dividing when it is in the denominator.";

export const C10U03L2_VOCAB = [
  { term: "Reference angle", def: "the marked acute angle the ratio is built from; opposite and adjacent are named relative to it." },
  { term: "Unknown (pronumeral)", def: "the side we are solving for, written as a letter (x, h, …) inside the ratio equation." },
  { term: "Isolate", def: "to rearrange an equation so the unknown stands alone on one side; whatever is done to one side is done to the other." },
];

export const C10U03L2_TEACHING: C10U03LessonData["teaching"] = {
  workedExample:
    "A right triangle has hypotenuse 20 cm. The marked angle is 30°. Find the side opposite the 30° angle. Step 1: Sides in play: hypotenuse (known, 20) and opposite (unknown, x). The ratio that uses exactly those two is sin (SOH). Step 2: Write the definition with the angle and numbers: sin 30° = x/20. Step 3: x is in the numerator. Multiply both sides by 20: x = 20 × sin 30° = 20 × 0.5 = 10 cm. Sanity check: 10 < 20 ✓ (a leg must be shorter than the hypotenuse), and sin 30° = 0.5 exactly, so the opposite side is exactly half the hypotenuse — worth remembering.",
  selfExplanation: {
    prompt: "In sin 30° = x/20, why do we multiply by 20 instead of dividing?",
    choices: [
      "x is multiplied by (1/20) through the fraction; multiplying by 20 undoes that and leaves x alone",
      "Because the hypotenuse is always the biggest number",
      "Because sin 30° is defined as division by the hypotenuse",
    ],
    answer: "x is multiplied by (1/20) through the fraction; multiplying by 20 undoes that and leaves x alone",
  },
  paired: "Hypotenuse 15 cm, marked angle 40°, find the adjacent side -> 11.5 cm (cos 40° = x/15, so x = 15 × cos 40° = 15 × 0.766 = 11.5 cm)",
  faded:
    "\"Marked angle 35°, adjacent side 9 m, opposite side x: tan 35° = x/9, so x = 9 × tan 35° = 9 × 0.700 = ___ m\" -> 6.3 m",
  visuals: {
    workedExample: {
      kind: "triangle",
      legs: [17.3, 10],
      rightAngleAt: 1,
      sideLabels: [null, "x = 10 cm", "20 cm"],
      angleLabels: ["30°", null, null],
      caption:
        "Hypotenuse 20 cm, marked angle 30°, and the side opposite it labelled x. The ratio using exactly those two sides is sin: sin 30° = x/20, and x sits on top, so multiply: x = 20 × 0.5 = 10 cm — exactly half the hypotenuse.",
    },
    paired: {
      kind: "triangle",
      legs: [11.5, 9.6],
      rightAngleAt: 1,
      sideLabels: ["x = 11.5 cm", null, "15 cm"],
      angleLabels: ["40°", null, null],
      caption:
        "Hypotenuse 15 cm, angle 40°, and the ADJACENT side labelled x. Adjacent plus hypotenuse is cos: x = 15 × cos 40° ≈ 11.5 cm. (The third side, unlabelled, is not part of this problem.)",
    },
  },
};

export const C10U03L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A right triangle has hypotenuse 24 cm and a marked angle of 30°. Find the side opposite the marked angle.",
    answer: "12 cm", accept: ["12", "12 cm (x = 24 × sin 30° = 24 × 0.5)"],
    hints: [
      "Known side and wanted side are hypotenuse and opposite — which ratio uses only those two?",
      "sin 30° = x/24; x is in the numerator.",
      "x = 24 × sin 30°, and sin 30° = 0.5 exactly — finish the multiplication.",
    ],
    wrongFeedback: "Known and wanted sides are hypotenuse and opposite, so sin is the ratio: x = 24 × sin 30° = 24 × 0.5 = 12 cm. The opposite side is exactly half the hypotenuse at 30° — if you divided, the leg came out longer than the hypotenuse, which no leg can do.",
    visual: {
      kind: "triangle",
      legs: [20.8, 12],
      rightAngleAt: 1,
      sideLabels: [null, "?", "24 cm"],
      angleLabels: ["30°", null, null],
      caption:
        "Hypotenuse 24 cm, marked angle 30°. The side opposite the angle is the ?. Pick the ratio that uses hypotenuse and opposite, write it with x on top, and multiply.",
    },
  },
  {
    n: 2, type: "short",
    question: "A right triangle has hypotenuse 18 cm and a marked angle of 40°. Find the side adjacent to the marked angle.",
    answer: "13.8 cm", accept: ["13.8", "13.8 cm (x = 18 × cos 40° ≈ 18 × 0.766)"],
    hints: [
      "Hypotenuse plus adjacent — that is CAH.",
      "cos 40° = x/18, unknown on top.",
      "x = 18 × cos 40° — use your calculator for cos 40° ≈ 0.766 and finish.",
    ],
    wrongFeedback: "Hypotenuse plus adjacent is cos, with the unknown on top: x = 18 × cos 40° ≈ 18 × 0.766 ≈ 13.8 cm. Sin would find the opposite side instead (≈ 11.6 cm) — name the wanted side before naming the ratio.",
    visual: {
      kind: "triangle",
      legs: [13.8, 11.6],
      rightAngleAt: 1,
      sideLabels: ["?", null, "18 cm"],
      angleLabels: ["40°", null, null],
      caption:
        "Hypotenuse 18 cm, marked angle 40°. The side ADJACENT to the angle is the ?. The ratio pairing adjacent with hypotenuse is cos — x on top, so multiply.",
    },
  },
  {
    n: 3, type: "short",
    question: "A right triangle has a marked angle of 35°. The side adjacent to the angle is 11 m. Find the side opposite the angle.",
    answer: "7.7 m", accept: ["7.7", "7.7 m (x = 11 × tan 35° ≈ 11 × 0.700)"],
    hints: [
      "Opposite and adjacent only — the hypotenuse stays out: TOA.",
      "tan 35° = x/11.",
      "x = 11 × tan 35°, with tan 35° ≈ 0.700 — finish.",
    ],
    wrongFeedback: "Opposite and adjacent only — tan, unknown on top: x = 11 × tan 35° ≈ 11 × 0.700 ≈ 7.7 m. The hypotenuse stays out of this one entirely; bringing it in means the wrong ratio was chosen.",
    visual: {
      kind: "triangle",
      legs: [11, 7.7],
      rightAngleAt: 1,
      sideLabels: ["11 m", "?", null],
      angleLabels: ["35°", null, null],
      caption:
        "Marked angle 35°, adjacent side 11 m. The opposite side is the ?. Opposite over adjacent is tan — and x is on top of that fraction, so multiply 11 by tan 35°.",
    },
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
    wrongFeedback: "Adjacent plus hypotenuse is cos, so the sin option is out. With x on top of cos 50° = x/12, solving multiplies: x = 12 × cos 50°. Dividing (12 ÷ cos 50° ≈ 18.7) would make a leg longer than the 12 cm hypotenuse.",
    visual: {
      kind: "triangle",
      legs: [7.7, 9.2],
      rightAngleAt: 1,
      sideLabels: ["x", null, "12 cm"],
      angleLabels: ["50°", null, null],
      caption:
        "Hypotenuse 12 cm, angle 50°, and x is the side ADJACENT to the angle. Test each choice of equation against this picture: the right one pairs x with the hypotenuse through the ratio for adjacent — read it off the choices.",
    },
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
    wrongFeedback: "The string is the hypotenuse and the height is opposite the 60° angle, so h = 50 × sin 60° ≈ 43.3 m. Cos would give the ground distance (≈ 25 m), not the height.",
    visual: {
      kind: "triangle",
      legs: [25, 43.3],
      rightAngleAt: 1,
      sideLabels: [null, "?", "50 m (string)"],
      angleLabels: ["60°", null, null],
      caption:
        "The kite string is the hypotenuse: 50 m, making 60° with the ground at the flyer. The kite's height is the side opposite the 60° — the ?. The ratio pairing opposite with hypotenuse is sin, with x on top.",
    },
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
    wrongFeedback: "Here the hypotenuse is the unknown in the denominator: cos 60° = 10/h, so h = 10 ÷ cos 60° = 10 ÷ 0.5 = 20 cm. Multiplying (10 × cos 60° = 5) answers a different question — the leg next to a 60° angle in a 10 cm-hypotenuse triangle.",
    visual: {
      kind: "triangle",
      legs: [10, 17.3],
      rightAngleAt: 1,
      sideLabels: ["10 cm", null, "?"],
      angleLabels: ["60°", null, null],
      caption:
        "Marked angle 60°, adjacent side 10 cm, and the HYPOTENUSE is the ?. This time x is the DENOMINATOR of cos 60° = 10/x — so the rearrangement divides: x = 10 ÷ cos 60°. Sanity check: the hypotenuse must be the longest side.",
    },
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
    wrongFeedback: "Opposite plus hypotenuse is sin with the hypotenuse underneath: h = 7 ÷ sin 25° ≈ 16.6 cm. The hypotenuse must beat the 7 cm leg — if your answer came out under 7, you multiplied instead of dividing.",
    visual: {
      kind: "triangle",
      legs: [15, 7],
      rightAngleAt: 1,
      sideLabels: [null, "7 cm", "?"],
      angleLabels: ["25°", null, null],
      caption:
        "Marked angle 25°, opposite side 7 cm, hypotenuse the ?. x is the denominator of sin 25° = 7/x, so divide: x = 7 ÷ sin 25°. The answer must exceed 7 — a hypotenuse is never shorter than a leg.",
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Jordan's problem: \"A right triangle has hypotenuse 14 cm and a marked angle of 45°. Find the side opposite the angle.\" Jordan writes: x = 14 ÷ sin 45° = 19.8 cm. Find Jordan's mistake and write the correct length.",
    answer: "9.9 cm", accept: ["Jordan divided, but the unknown is in the numerator of sin 45° = x/14, so the fix is to multiply: x = 14 × sin 45° ≈ 9.9 cm. His 19.8 cm is impossible — a leg cannot be longer than the 14 cm hypotenuse."],
    hints: [
      "Sanity check first: can any side of this triangle be 19.8 cm when the hypotenuse — the longest side — is 14?",
      "Write the definition: sin 45° = x/14. Where does x sit, top or bottom?",
      "x = 14 × sin 45°, with sin 45° ≈ 0.707 — finish, and note the answer must come out under 14.",
    ],
    wrongFeedback: "Check the setup before the arithmetic: sin 45° = x/14 has the unknown on TOP, so you multiply: x = 14 x sin 45° ≈ 9.9 cm. Jordan's 19.8 cm is impossible - no leg can beat the 14 cm hypotenuse.",
    visual: {
      kind: "triangle",
      legs: [9.9, 9.9],
      rightAngleAt: 1,
      sideLabels: [null, "?", "14 cm"],
      angleLabels: ["45°", null, null],
      caption:
        "Hypotenuse 14 cm, angle 45°, opposite side the ?. Jordan DIVIDED and got 19.8 cm — longer than the hypotenuse itself, which no leg can be. That impossibility is the tell: with x on top of sin 45° = x/14, the rearrangement multiplies.",
    },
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
    wrongFeedback: "The ramp surface is the hypotenuse and the 1.2 m rise is opposite the 15° angle: L = 1.2 ÷ sin 15° ≈ 4.6 m. A shallow 15° ramp is much longer than its rise — 1.2 × sin 15° ≈ 0.3 m could never reach.",
    visual: {
      kind: "triangle",
      legs: [4.5, 1.2],
      rightAngleAt: 1,
      sideLabels: [null, "1.2 m", "?"],
      angleLabels: ["15°", null, null],
      caption:
        "The ramp's cross-section: the ramp surface is the hypotenuse (the ?), the rise is the side opposite the 15° angle, 1.2 m. sin pairs opposite with hypotenuse, and x is its denominator — divide.",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A right triangle has hypotenuse 26 cm and a marked angle of 67°. Find BOTH legs, then the perimeter of the triangle.",
    answer: "Opposite = 23.9 cm; adjacent = 10.2 cm; perimeter = 60.1 cm", accept: ["Opposite = 23.9 cm (26 × sin 67° ≈ 26 × 0.921); adjacent = 10.2 cm (26 × cos 67° ≈ 26 × 0.391); perimeter = 26 + 23.9 + 10.2 = 60.1 cm.", "23.9 cm; 10.2 cm; 60.1 cm"],
    hints: [
      "Two separate ratio jobs: opposite comes from sin, adjacent from cos — both unknowns are numerators.",
      "opp = 26 × sin 67°; adj = 26 × cos 67°. Compute both legs before adding anything.",
      "Add hypotenuse + both legs (26 + 23.9 + 10.2) — use your unrounded leg values, then round the total at the end.",
    ],
    wrongFeedback: "Build each leg from the hypotenuse: opposite = 26 x sin 67° ≈ 23.9 cm; adjacent = 26 x cos 67° ≈ 10.2 cm. Perimeter = 26 + 23.9 + 10.2 = 60.1 cm - all three numbers, not just the total.",
    visual: {
      kind: "triangle",
      legs: [10.2, 23.9],
      rightAngleAt: 1,
      sideLabels: ["?", "?", "26 cm"],
      angleLabels: ["67°", null, null],
      caption:
        "Hypotenuse 26 cm, marked angle 67°, and BOTH legs are ?. One ratio finds each: sin for the leg opposite the 67°, cos for the leg beside it. Add the two legs to the 26 for the perimeter — and check each leg lands shorter than 26.",
    },
  },
];
