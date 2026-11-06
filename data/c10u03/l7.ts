// Lesson C10U03 L7 - transcribed from curriculum/content/C10U03-trigonometry.md
import type { PracticeItem } from "../u04";
import type { C10U03LessonData } from "./index";

export const C10U03L7_GOAL =
  "I can look at any right-triangle problem in this unit — naming ratios, finding a side, finding an angle, solving completely, elevation/depression, or two triangles — and select the correct first move without being told which lesson it came from.";

export const C10U03L7_VOCAB = [
  { term: "First move", def: "the decision that starts every problem: name the sides relative to the marked angle, then pick Pythagoras, a ratio, an inverse, the complement, or the shared side." },
  { term: "Audit", def: "the closing check: legs² vs hypotenuse², angle sum 180°, bigger angle facing the bigger leg, and the hypotenuse longer than every leg." },
];

export const C10U03L7_TEACHING: C10U03LessonData["teaching"] = {
  workedExample:
    "Four mini-problems, sorted aloud: (a) Hypotenuse 34, angle 57°, find the opposite side -> ratio (x on top): 34 × sin 57°. (b) Legs 20 and 21, find the hypotenuse -> Pythagoras: √(400 + 441) = 29. (c) Opposite 11, adjacent 11, find the angle -> inverse: tan⁻¹(1) = 45°. (d) Angle 18°, hypotenuse 34, both legs wanted -> complement + ratios: other angle 72°; legs = 34 × sin 18° ≈ 10.5 and 34 × cos 18° ≈ 32.3. Say it plainly: every problem in this unit is one of five first moves. The numbers are the easy part; the sort is the skill.",
  selfExplanation: {
    prompt: "A problem gives one leg and the hypotenuse and asks for an angle. Why is 'ratio' the wrong pile?",
    choices: [
      "A ratio finds a side from an angle; with two sides and no angle, use the inverse (or Pythagoras first)",
      "Because ratios only work when the hypotenuse is known",
      "Because a ratio can recover an angle if you press equals twice",
    ],
    answer: "A ratio finds a side from an angle; with two sides and no angle, use the inverse (or Pythagoras first)",
  },
  paired: "Sort and start: Legs 8 and 15; find the angle opposite the 8 leg. -> Inverse (after optional Pythagoras): tan⁻¹(8/15) ≈ 28° — no hypotenuse needed.",
  faded:
    "\"First move: ratio, unknown on top. Hypotenuse 80 m of kite string, angle 70°: height = 80 × sin 70° = ___ m.\" -> 75.2 m",
  visuals: {
    workedExample: {
      kind: "triangle",
      legs: [18.5, 28.5],
      rightAngleAt: 1,
      sideLabels: [null, "28.5 cm", "34 cm"],
      angleLabels: ["57°", null, null],
      caption:
        "Mini-problem (a), drawn: hypotenuse 34, angle 57°, opposite side 28.5 cm — the 'ratio, x on top' sort: 34 × sin 57°. The other three sorts are carried in words: (b) legs 20 and 21 wanting the hypotenuse is Pythagoras, √(400 + 441) = 29; (c) opposite 11, adjacent 11 wanting the angle is the inverse sort, tan⁻¹(1) = 45°; (d) angle 18° with hypotenuse 34 wanting both legs is complement-plus-ratios: other angle 72°, legs 34 × sin 18° ≈ 10.5 and 34 × cos 18° ≈ 32.3.",
    },
    paired: {
      kind: "triangle",
      legs: [15, 8],
      rightAngleAt: 1,
      sideLabels: ["15", "8", null],
      angleLabels: ["?", null, null],
      caption:
        "The paired sort: legs 8 and 15, and the angle opposite the 8 leg is wanted — the INVERSE sort. No hypotenuse is needed: tan⁻¹(8/15) ≈ 28°.",
    },
  },
};

export const C10U03L7_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A right triangle has hypotenuse 29 cm and a marked angle of 57°. Find the side opposite the marked angle.",
    answer: "24.3 cm",
    accept: ["24.3 cm (29 × sin 57° ≈ 29 × 0.839)", "24.3"],
    hints: [
      "First move: ratio — angle known, side wanted. Which ratio pairs hypotenuse with opposite?",
      "x sits on top of sin 57° = x/29.",
      "x = 29 × sin 57° — finish; your answer must be a large fraction of 29, since 57° is steep.",
    ],
    wrongFeedback: "First move: ratio — angle known, side wanted. Opposite plus hypotenuse is sin with x on top: x = 29 × sin 57° ≈ 24.3 cm. At a steep 57° the opposite side must be a large fraction of the 29 cm hypotenuse — a small answer means cos was used instead.",
    visual: {
      kind: "triangle",
      legs: [15.8, 24.3],
      rightAngleAt: 1,
      sideLabels: [null, "?", "29 cm"],
      angleLabels: ["57°", null, null],
      caption:
        "Hypotenuse 29 cm, marked angle 57°, opposite side the ?. Sort it first: one angle and one side, a leg wanted — the ratio sort, with x on top.",
    },
  },
  {
    n: 2, type: "short",
    question: "A right triangle has the side opposite θ equal to 13 cm and the adjacent side equal to 13 cm. Find θ.",
    answer: "45°",
    accept: ["45° (tan θ = 13/13 = 1; θ = tan⁻¹(1))", "45 degrees", "45"],
    hints: [
      "First move: inverse — two sides, angle wanted, no hypotenuse.",
      "Ratio value first: 13 ÷ 13 = 1.",
      "θ = tan⁻¹(1): equal legs always meet at 45°.",
    ],
    wrongFeedback: "First move: inverse — two sides, angle wanted, no hypotenuse. Ratio value first: 13 ÷ 13 = 1, so θ = tan⁻¹(1) = 45°. Equal legs always meet at 45°; any other value means the ratio was not 1.",
    visual: {
      kind: "triangle",
      legs: [13, 13],
      rightAngleAt: 1,
      sideLabels: ["13 cm", "13 cm", null],
      angleLabels: ["?", null, null],
      caption:
        "Opposite θ is 13 cm and adjacent is 13 cm — the legs are EQUAL. θ is the ?. Equal legs make a ratio of exactly 1, and the inverse sort answers: which angle has tan equal to 1?",
    },
  },
  {
    n: 3, type: "short",
    question: "A right triangle has an acute angle of 25° and the side adjacent to it is 14 cm. Find the hypotenuse and the opposite side.",
    answer: "Hypotenuse = 15.4 cm; opposite = 6.5 cm",
    accept: ["Hypotenuse = 15.4 cm (14 ÷ cos 25°); opposite = 6.5 cm (14 × tan 25°). (The other acute angle is 65°.)", "15.4 cm; 6.5 cm"],
    hints: [
      "First moves: complement (65°, free), then two ratio jobs from the same adjacent side.",
      "Hypotenuse sits under cos — divide; opposite sits on top of tan — multiply.",
      "Compute both; audit: 14² + 6.5² = 196 + 42.3 = 238.3 ≈ 15.4² = 237.2 (rounding) ✓ territory.",
    ],
    wrongFeedback: "Both unknowns hang off the 14 cm adjacent side: hypotenuse = 14 ÷ cos 25° ≈ 15.4 cm (unknown underneath, so divide) and opposite = 14 × tan 25° ≈ 6.5 cm (unknown on top, so multiply). Audit afterwards: 14² + 6.5² ≈ 15.4².",
    visual: {
      kind: "triangle",
      legs: [14, 6.5],
      rightAngleAt: 1,
      sideLabels: ["14 cm", "?", "?"],
      angleLabels: ["25°", null, null],
      caption:
        "Angle 25°, adjacent side 14 cm, and BOTH other sides are ?. Sort: the hypotenuse comes from cos with x in the denominator (divide); the opposite side follows from sin once the hypotenuse is known, or from tan directly.",
    },
  },
  {
    n: 4, type: "mc",
    question: "Which value is sin 40° (to two decimals)?",
    choices: ["0.77", "0.64", "0.84", "1.19"], answer: "0.64",
    hints: [
      "Eliminate by bounds: sin is a leg over the hypotenuse, so it must be under 1 — D is out.",
      "0.77 is cos 40° and 0.84 is tan 40° — name each trap before choosing.",
      "40° is under 45°, so sin < cos here: the smaller of the two sub-1 candidates, 0.64.",
    ],
    wrongFeedback: "First bound it: sin is a leg over the hypotenuse, so 1.19 is impossible. Then name the traps — 0.77 is cos 40° and 0.84 is tan 40°. At 40° (under 45°) sin is the smaller one: 0.64.",
  },
  {
    n: 5, type: "short",
    question: "From a point 60 m from a building, the angle of elevation to the roof is 28° (eye at ground level). Find the building's height.",
    answer: "31.9 m",
    accept: ["31.9 m (60 × tan 28° ≈ 60 × 0.532)", "31.9"],
    hints: [
      "First move: ratio — height is opposite, distance adjacent.",
      "h = 60 × tan 28°: unknown on top.",
      "tan 28° ≈ 0.532 — a shallow angle, so the height should be roughly half the distance. Check yours is.",
    ],
    wrongFeedback: "Height is opposite and the 60 m distance is adjacent: h = 60 × tan 28° ≈ 31.9 m. At a shallow 28° the height should land near half the distance — if yours tops 60 m, the setup divided instead of multiplying.",
    visual: {
      kind: "triangle",
      legs: [60, 31.9],
      rightAngleAt: 1,
      sideLabels: ["60 m", "?", null],
      angleLabels: ["28°", null, null],
      caption:
        "60 m from the building, angle of elevation 28° at ground level, height the ?. The elevation sort: opposite over adjacent is tan, with h on top.",
    },
  },
  {
    n: 6, type: "short",
    question: "A drone hovers 120 m above a field. The angle of depression from the drone to a landing pad is 18°. Find the horizontal distance from the point below the drone to the pad.",
    answer: "369.3 m",
    accept: ["369.3 m (d = 120 ÷ tan 18° ≈ 120 ÷ 0.325)", "369.3"],
    hints: [
      "Mirror the angle to the pad: elevation 18°, opposite = 120. First move is a ratio with the unknown underneath.",
      "tan 18° = 120/d -> divide.",
      "d = 120 ÷ tan 18°: at 18° the reach is about three times the height — 369 m fits.",
    ],
    wrongFeedback: "Mirror the 18° to the pad: tan 18° = 120/d with d underneath, so d = 120 ÷ tan 18° ≈ 369.3 m — about three times the height, as an 18° angle demands. Multiplying (120 × tan 18° ≈ 39 m) collapses a long shallow reach.",
    visual: {
      kind: "triangle",
      legs: [369.3, 120],
      rightAngleAt: 1,
      sideLabels: ["?", "120 m", null],
      angleLabels: [null, null, null],
      caption:
        "The drone's triangle, drawn to scale: altitude 120 m, the horizontal distance to the pad the ?. The given 18° is the angle of DEPRESSION at the drone — outside the triangle, at the top — and it equals the angle at the pad, where the 120 m is the opposite side. At 18°, expect a distance several times the altitude.",
    },
  },
  {
    n: 7, type: "short",
    question: "A wire runs from the top of a pole to a ground anchor 10 m from the base, making a 52° angle with the ground. Find the pole's height, then the wire's length.",
    answer: "Height = 12.8 m; wire = 16.2 m",
    accept: ["Height = 12.8 m (10 × tan 52°); wire = 16.2 m (height ÷ sin 52°, or 10 ÷ cos 52° — both ≈ 16.24).", "12.8 m; 16.2 m"],
    hints: [
      "Shared side first: the pole. Height is opposite the 52° angle with adjacent 10.",
      "h = 10 × tan 52° ≈ 12.80 — hold the digits. Wire: it is the hypotenuse; from triangle's knowns, wire = 10 ÷ cos 52° (or h ÷ sin 52°).",
      "Finish: about 16.2 m — and audit: 10² + 12.8² = 263.8 ≈ 16.2² = 262.4 ✓ territory.",
    ],
    wrongFeedback: "The pole is the shared side: height = 10 × tan 52° ≈ 12.8 m first, then the wire is the hypotenuse — 10 ÷ cos 52° ≈ 16.2 m. The wire must be the longest of the three lengths; a wire under 12.8 m fails the audit.",
    visual: {
      kind: "triangle",
      legs: [10, 12.8],
      rightAngleAt: 1,
      sideLabels: ["10 m", "?", "?"],
      angleLabels: ["52°", null, null],
      caption:
        "The wire's triangle: anchor 10 m from the base, wire at 52° with the ground. The pole's height AND the wire's length are both ?. Height first (tan, x on top — it is opposite the 52°); then the wire is the hypotenuse, from cos with x in the denominator.",
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "A right triangle has, for angle θ: adjacent side 12 cm, opposite side 16 cm, hypotenuse 20 cm. Ravi writes: \"cos θ = 16/20 = 0.8, so θ = cos⁻¹(0.8) = 37°.\" Find Ravi's mistake and write the correct value of θ.",
    answer: "53°",
    accept: ["Ravi put the OPPOSITE side into cosine. cos θ = adjacent ÷ hypotenuse = 12/20 = 0.6, so θ = cos⁻¹(0.6) ≈ 53°. (His 16/20 is sin θ — and 37° is the triangle's other acute angle.)", "θ = cos⁻¹(0.6) ≈ 53°", "53 degrees"],
    hints: [
      "Check the audit trail: with adjacent 12 and opposite 16, θ faces the longer leg, so θ must exceed 45°. Ravi's 37° already fails the pairing audit.",
      "Cosine is built from the side that touches θ (besides the hypotenuse): 12.",
      "θ = cos⁻¹(12 ÷ 20) = cos⁻¹(0.6) — a 3-4-5-family angle, in the fifties.",
    ],
    wrongFeedback: "Cosine takes the ADJACENT side: cos θ = 12/20 = 0.6, so θ = cos⁻¹(0.6) ≈ 53°. Ravi fed cosine the opposite side - his 16/20 is sin θ, and 37° is the OTHER acute angle.",
    visual: {
      kind: "triangle",
      legs: [12, 16],
      rightAngleAt: 1,
      sideLabels: ["12 cm", "16 cm", "20 cm"],
      angleLabels: ["θ", null, null],
      caption:
        "θ's three sides, all labelled: adjacent 12 cm, opposite 16 cm, hypotenuse 20 cm. Ravi wrote cos θ = 16/20 — he fed cos the OPPOSITE side. Cos pairs the hypotenuse with the side that FORMS θ together with it: the 12. Rebuild the ratio with the right side, then use the inverse key.",
    },
  },
  {
    n: 9, type: "short",
    question: "A roof section rises 2.8 m over a horizontal run of 7 m. Find the roof's angle with the horizontal, and the length of the rafter that spans the rise and run.",
    answer: "Angle = 22°; rafter = 7.5 m",
    accept: ["Angle = 22° (tan⁻¹(2.8/7) = tan⁻¹(0.4) ≈ 21.8°); rafter = 7.5 m (√(2.8² + 7²) = √56.84 ≈ 7.54).", "22°; 7.5 m", "22 degrees; 7.5 m"],
    hints: [
      "Two jobs, two first moves: the angle wants an inverse (two legs known); the rafter wants Pythagoras (it is a hypotenuse).",
      "Angle: tan⁻¹(2.8 ÷ 7). Rafter: √(7.84 + 49).",
      "Finish both; audit: sin⁻¹(2.8/7.54) ≈ 21.8° agrees with the tan route ✓.",
    ],
    wrongFeedback: "Two first moves: the angle needs an inverse — tan⁻¹(2.8 ÷ 7) = tan⁻¹(0.4) ≈ 22° — and the rafter needs Pythagoras: √(2.8² + 7²) ≈ 7.5 m. A rise well under the run means a shallow angle; an answer over 45° means the legs were divided backwards.",
    visual: {
      kind: "triangle",
      legs: [7, 2.8],
      rightAngleAt: 1,
      sideLabels: ["7 m", "2.8 m", "?"],
      angleLabels: ["?", null, null],
      caption:
        "The roof section: run 7 m, rise 2.8 m, rafter the ?. The angle with the horizontal is also a ?. Sort both: the rafter is a hypotenuse (Pythagoras), and the angle comes from the inverse sort on rise over run.",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A right triangle has hypotenuse 41 cm and one leg of 9 cm. Solve the triangle completely.",
    answer: "Other leg = 40 cm; angle opposite the 9 leg = 13°; other acute angle = 77°",
    accept: ["Other leg = 40 cm (√(41² - 9²) = √1600); angle opposite the 9 leg = 13° (sin⁻¹(9/41) ≈ 12.7°); other acute angle = 77°.", "40 cm; 13°; 77°", "40 cm; 13 degrees; 77 degrees"],
    hints: [
      "First move: Pythagoras — no angle is given, so no ratio can start.",
      "Other leg = √(1681 - 81) = √1600, a perfect square. Then one inverse: sin⁻¹(9 ÷ 41).",
      "Complement for the last angle; final audit: 13° faces the 9 leg (the short one) ✓ and 13 + 77 + 90 = 180 ✓.",
    ],
    wrongFeedback: "Other leg first: √(41² - 9²) = √1600 = 40 cm. Angle opposite the 9 leg: sin⁻¹(9/41) ≈ 13°; the complement is 77°. A complete solve reports the leg AND both angles.",
    visual: {
      kind: "triangle",
      legs: [40, 9],
      rightAngleAt: 1,
      sideLabels: ["?", "9 cm", "41 cm"],
      angleLabels: ["?", null, "?"],
      caption:
        "Hypotenuse 41 cm, one leg 9 cm. The other leg and both acute angles are ?. Solve in order: Pythagoras for the leg (a triple is hiding here), then the angle opposite the 9 cm leg from sin⁻¹(9/41), then its complement.",
    },
  },
];
