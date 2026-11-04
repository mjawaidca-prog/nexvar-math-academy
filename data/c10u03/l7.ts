// Lesson C10U03 L7 - transcribed from curriculum/content/C10U03-trigonometry.md
import type { PracticeItem } from "../u04";

export const C10U03L7_GOAL =
  "I can look at any right-triangle problem in this unit — naming ratios, finding a side, finding an angle, solving completely, elevation/depression, or two triangles — and select the correct first move without being told which lesson it came from.";

export const C10U03L7_VOCAB = [
  { term: "First move", def: "the decision that starts every problem: name the sides relative to the marked angle, then pick Pythagoras, a ratio, an inverse, the complement, or the shared side." },
  { term: "Audit", def: "the closing check: legs² vs hypotenuse², angle sum 180°, bigger angle facing the bigger leg, and the hypotenuse longer than every leg." },
];

export const C10U03L7_TEACHING = {
  workedExample:
    "Four mini-problems, sorted aloud: (a) Hypotenuse 34, angle 57°, find the opposite side -> ratio (x on top): 34 × sin 57°. (b) Legs 20 and 21, find the hypotenuse -> Pythagoras: √(400 + 441) = 29. (c) Opposite 11, adjacent 11, find the angle -> inverse: tan⁻¹(1) = 45°. (d) Angle 18°, hypotenuse 34, both legs wanted -> complement + ratios: other angle 72°; legs = 34 × sin 18° ≈ 10.5 and 34 × cos 18° ≈ 32.3. Say it plainly: every problem in this unit is one of five first moves. The numbers are the easy part; the sort is the skill.",
  selfExplanation: {
    prompt: "A problem gives one leg and the hypotenuse and asks for an angle. Why is 'ratio' the wrong pile?",
    choices: [
      "A ratio finds a side from an angle; with two sides and no angle, the inverse recovers the angle (or Pythagoras first, then the inverse)",
      "Ratios only work on Tuesdays",
    ],
    answer: "A ratio finds a side from an angle; with two sides and no angle, the inverse recovers the angle (or Pythagoras first, then the inverse)",
  },
  paired: "Sort and start: Legs 8 and 15; find the angle opposite the 8 leg. -> Inverse (after optional Pythagoras): tan⁻¹(8/15) ≈ 28° — no hypotenuse needed.",
  faded:
    "\"First move: ratio, unknown on top. Hypotenuse 80 m of kite string, angle 70°: height = 80 × sin 70° = ___ m.\" -> 75.2 m",
};

export const C10U03L7_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A right triangle has hypotenuse 34 cm and a marked angle of 57°. Find the side opposite the marked angle.",
    answer: "28.5 cm",
    accept: ["28.5 cm (34 × sin 57° ≈ 34 × 0.839)", "28.5"],
    hints: [
      "First move: ratio — angle known, side wanted. Which ratio pairs hypotenuse with opposite?",
      "x sits on top of sin 57° = x/34.",
      "x = 34 × sin 57° — finish; your answer must be a large fraction of 34, since 57° is steep.",
    ],
  },
  {
    n: 2, type: "short",
    question: "A right triangle has the side opposite θ equal to 11 cm and the adjacent side equal to 11 cm. Find θ.",
    answer: "45°",
    accept: ["45° (tan θ = 11/11 = 1; θ = tan⁻¹(1))", "45 degrees", "45"],
    hints: [
      "First move: inverse — two sides, angle wanted, no hypotenuse.",
      "Ratio value first: 11 ÷ 11 = 1.",
      "θ = tan⁻¹(1): equal legs always meet at 45°.",
    ],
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
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "A right triangle has, for angle θ: adjacent side 12 cm, opposite side 16 cm, hypotenuse 20 cm. Ravi writes: \"cos θ = 16/20 = 0.8, so θ = cos⁻¹(0.8) = 37°.\" Find Ravi's mistake and write the correct value of θ.",
    answer: "53°",
    accept: ["Ravi put the OPPOSITE side into cosine. cos θ = adjacent ÷ hypotenuse = 12/20 = 0.6, so θ = cos⁻¹(0.6) ≈ 53°. (His 16/20 is sin θ — and 37° is the triangle's other acute angle.)", "θ = cos⁻¹(0.6) ≈ 53°", "53 degrees", "53"],
    hints: [
      "Check the audit trail: with adjacent 12 and opposite 16, θ faces the longer leg, so θ must exceed 45°. Ravi's 37° already fails the pairing audit.",
      "Cosine is built from the side that touches θ (besides the hypotenuse): 12.",
      "θ = cos⁻¹(12 ÷ 20) = cos⁻¹(0.6) — a 3-4-5-family angle, in the fifties.",
    ],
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
  },
];
