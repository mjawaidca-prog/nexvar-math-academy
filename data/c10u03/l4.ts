// Lesson C10U03 L4 - transcribed from curriculum/content/C10U03-trigonometry.md
import type { PracticeItem } from "../u04";
import type { C10U03LessonData } from "./index";

export const C10U03L4_GOAL =
  "I can solve a right triangle — find every side and every angle — from any two given pieces (a side and an acute angle, or two sides), choosing Pythagoras, a ratio, an inverse ratio or the 90° complement in an efficient order, and checking the finished triangle against the angle sum and Pythagoras.";

export const C10U03L4_VOCAB = [
  { term: "Solve a triangle", def: "find all three sides and all three angles. In a right triangle the right angle is free, so the job is: two sides and two acute angles." },
  { term: "Complementary angles", def: "two angles that add to 90°. The two acute angles of a right triangle are always complementary, so finding one gives the other for free." },
  { term: "Given pieces", def: "the two facts a problem hands you. Two sides -> start with Pythagoras or an inverse. A side and an angle -> start with ratios." },
];

export const C10U03L4_TEACHING: C10U03LessonData["teaching"] = {
  workedExample:
    "A right triangle has hypotenuse 18 cm and one acute angle of 35°. Solve the triangle. Step 1 (the free angle): the other acute angle is 90° - 35° = 55°. Take it first — it costs nothing. Step 2 (opposite the 35° angle): sin 35° = x/18 -> x = 18 × sin 35° ≈ 18 × 0.574 = 10.3 cm. Step 3 (adjacent to the 35° angle): cos 35° = y/18 -> y = 18 × cos 35° ≈ 18 × 0.819 = 14.7 cm. Step 4 (audit): 10.3² + 14.7² = 106.1 + 216.1 = 322.2 ≈ 18² = 324 ✓ (close — the gap is rounding). Angles: 35 + 55 + 90 = 180 ✓.",
  selfExplanation: {
    prompt: "Why take the complementary angle first?",
    choices: [
      "It is free information — and some solution routes need it; an angle you already have can never be a rounding error later",
      "Because the marked angle must always be found before its complement",
      "Because the complement is the only angle findable without a calculator",
    ],
    answer: "It is free information — and some solution routes need it; an angle you already have can never be a rounding error later",
  },
  paired: "Marked angle 62°, adjacent side 7 cm. Find the other angle, the hypotenuse and the opposite side. -> Other angle: 90 - 62 = 28°. Hypotenuse: cos 62° = 7/h -> h = 7 ÷ cos 62° ≈ 14.9 cm. Opposite: tan 62° = x/7 -> x = 7 × tan 62° ≈ 13.2 cm.",
  faded:
    "\"Hypotenuse 30 cm, one leg 18 cm. Other leg = √(30² - 18²) = ___ cm. Angle opposite the 18 cm leg: sin⁻¹(18/30) = ___°. Other acute angle = ___°.\" -> 24 cm; 37°; 53°",
  visuals: {
    workedExample: {
      kind: "triangle",
      legs: [14.7, 10.3],
      rightAngleAt: 1,
      sideLabels: ["14.7 cm", "10.3 cm", "18 cm"],
      angleLabels: ["35°", null, "55°"],
      caption:
        "The solved triangle: hypotenuse 18 cm, angles 35° and 55° (the free angle first: 90 − 35), legs 10.3 cm opposite the 35° and 14.7 cm beside it. Audit: 10.3² + 14.7² ≈ 324 = 18², and 35 + 55 + 90 = 180.",
    },
    paired: {
      kind: "triangle",
      legs: [7, 13.2],
      rightAngleAt: 1,
      sideLabels: ["7 cm", "13.2 cm", "14.9 cm"],
      angleLabels: ["62°", null, "28°"],
      caption:
        "The paired solution: angle 62° with adjacent side 7 cm. Other angle 28° (the free complement), hypotenuse 7 ÷ cos 62° ≈ 14.9 cm, opposite side 7 × tan 62° ≈ 13.2 cm.",
    },
  },
};

export const C10U03L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A right triangle has hypotenuse 22 cm and an acute angle of 35°. Solve the triangle.",
    answer: "Other angle 55°; side opposite 35° = 12.6 cm; side adjacent to 35° = 18.0 cm",
    accept: ["55°; 12.6 cm; 18.0 cm", "Other angle 55 degrees; side opposite 35 degrees = 12.6 cm; side adjacent to 35 degrees = 18.0 cm"],
    hints: [
      "Free move first: the complement of 35°. Then two ratio jobs with the hypotenuse.",
      "opp = 22 × sin 35°; adj = 22 × cos 35°.",
      "Compute both, then audit: your two legs squared and added should land near 22² = 484.",
    ],
    wrongFeedback: "Free move first: the other angle is 90° - 35° = 55°. Then both legs come off the 22 cm hypotenuse: opposite = 22 × sin 35° ≈ 12.6 cm and adjacent = 22 × cos 35° ≈ 18.0 cm. Audit: 12.6² + 18.0² ≈ 22² = 484.",
    visual: {
      kind: "triangle",
      legs: [18, 12.6],
      rightAngleAt: 1,
      sideLabels: ["?", "?", "22 cm"],
      angleLabels: ["35°", null, "?"],
      caption:
        "Hypotenuse 22 cm, one acute angle 35°. Everything else is a ?: the other angle (take it first — it is free), the side opposite the 35°, and the side beside it. Solve all three, then audit with Pythagoras.",
    },
  },
  {
    n: 2, type: "short",
    question: "A right triangle has legs 9 cm and 12 cm. Solve the triangle.",
    answer: "Hypotenuse 15 cm; angle opposite the 9 leg = 37°; angle opposite the 12 leg = 53°",
    accept: ["15 cm; 37°; 53°", "Hypotenuse 15 cm; angle opposite the 9 leg = 37 degrees; angle opposite the 12 leg = 53 degrees"],
    hints: [
      "Two sides, no angle: Pythagoras for the third side, an inverse for one angle.",
      "hyp = √(9² + 12²); angle = tan⁻¹(9 ÷ 12).",
      "The second angle is the complement — and it must face the 12 leg, the longer one.",
    ],
    wrongFeedback: "Two legs and no angle: Pythagoras first — hypotenuse = √(9² + 12²) = 15 cm. Then tan⁻¹(9 ÷ 12) ≈ 37° faces the 9 leg, and its complement 53° faces the longer 12 leg. Swapping them breaks the bigger-angle-faces-bigger-leg audit.",
    visual: {
      kind: "triangle",
      legs: [12, 9],
      rightAngleAt: 1,
      sideLabels: ["12 cm", "9 cm", "?"],
      angleLabels: ["?", null, "?"],
      caption:
        "Two legs, 9 cm and 12 cm — everything else is a ?. Pythagoras finds the hypotenuse first; then each acute angle comes from a ratio of the two legs you already hold. The two angles must add to 90°.",
    },
  },
  {
    n: 3, type: "short",
    question: "A right triangle has an acute angle of 62° and the side adjacent to that angle is 9 cm. Solve the triangle.",
    answer: "Other angle 28°; hypotenuse 19.2 cm; opposite side 16.9 cm",
    accept: ["28°; 19.2 cm; 16.9 cm", "Other angle 28 degrees; hypotenuse 19.2 cm; opposite side 16.9 cm"],
    hints: [
      "Complement first. Then: adjacent + hypotenuse is cos (unknown on the bottom); adjacent + opposite is tan (unknown on top).",
      "h = 9 ÷ cos 62°; opp = 9 × tan 62°.",
      "Compute both; audit with Pythagoras against your hypotenuse.",
    ],
    wrongFeedback: "Complement first: 28°. From the 9 cm adjacent side, the hypotenuse sits underneath cos — h = 9 ÷ cos 62° ≈ 19.2 cm — and the opposite side sits on top of tan — 9 × tan 62° ≈ 16.9 cm. Audit with Pythagoras against your 19.2 cm hypotenuse.",
    visual: {
      kind: "triangle",
      legs: [9, 16.9],
      rightAngleAt: 1,
      sideLabels: ["9 cm", "?", "?"],
      angleLabels: ["62°", null, "?"],
      caption:
        "Angle 62°, its adjacent side 9 cm. The other angle, the hypotenuse and the opposite side are all ?. Take the free angle first; then the hypotenuse has x in its denominator (divide), and the opposite side has x on top (multiply).",
    },
  },
  {
    n: 4, type: "mc",
    question: "A right triangle has hypotenuse 10 cm and an acute angle of 28°. Which value is the side opposite the 28° angle?",
    choices: ["8.8 cm", "5.3 cm", "4.7 cm", "21.3 cm"], answer: "4.7 cm",
    hints: [
      "Opposite + hypotenuse is sin, unknown on top: the setup is 10 × sin 28°.",
      "Eliminate by size: a leg must be under 10 — D is out. A is what 10 × cos 28° gives (the adjacent side); B is 10 × tan 28°, which ignores that 10 is the hypotenuse.",
      "Evaluate 10 × sin 28° ≈ 10 × 0.469 — finish.",
    ],
    wrongFeedback: "Opposite plus hypotenuse is sin with the unknown on top: 10 × sin 28° ≈ 4.7 cm. 8.8 cm is 10 × cos 28° (the adjacent side) and 5.3 cm is 10 × tan 28°, which pretends 10 is a leg, not the hypotenuse.",
    visual: {
      kind: "triangle",
      legs: [8.8, 4.7],
      rightAngleAt: 1,
      sideLabels: [null, "?", "10 cm"],
      angleLabels: ["28°", null, null],
      caption:
        "Hypotenuse 10 cm, angle 28°. The side OPPOSITE the 28° is the ?. It must be less than half the hypotenuse, because sin 28° is under 0.5 — use that to read the choices.",
    },
  },
  {
    n: 5, type: "short",
    question: "A triangular garden plot is a right triangle. One leg, along the fence, is 20 m. The angle at the fence's far end, between the fence and the diagonal path across the plot, is 50°. Find the other leg and the length of the diagonal path.",
    answer: "Other leg = 23.8 m; diagonal (hypotenuse) = 31.1 m",
    accept: ["Other leg = 23.8 m (20 × tan 50°); diagonal (hypotenuse) = 31.1 m (20 ÷ cos 50°). (The remaining angle is 40°.)", "23.8 m; 31.1 m"],
    hints: [
      "The fence leg is adjacent to the 50° angle; the diagonal is the hypotenuse; the other leg is opposite. Two ratio jobs.",
      "Opposite comes from tan (multiply); hypotenuse from cos (divide — it sits under the fraction).",
      "Compute both, then audit: 20² + 23.8² ≈ 966 vs 31.1² ≈ 967 ✓ territory.",
    ],
    wrongFeedback: "The fence leg (20 m) is adjacent to the 50° angle. The other leg comes from tan: 20 × tan 50° ≈ 23.8 m; the diagonal comes from cos with the unknown underneath: 20 ÷ cos 50° ≈ 31.1 m. Audit: 20² + 23.8² ≈ 31.1².",
    visual: {
      kind: "triangle",
      legs: [20, 23.8],
      rightAngleAt: 0,
      sideLabels: ["20 m (fence)", "?", "?"],
      angleLabels: [null, "50°", null],
      vertexLabels: ["A", "B", "C"],
      caption:
        "The garden plot: the fence (20 m) runs from A to B, the diagonal path leaves B at 50° to the fence, and the right angle sits at A. The other leg and the diagonal are both ?. From the 50° angle, the fence is the ADJACENT side — tan finds the leg across from it, cos finds the diagonal.",
    },
  },
  {
    n: 6, type: "short",
    question: "A right triangle has hypotenuse 34 cm and one leg of 20 cm. Solve the triangle.",
    answer: "Other leg 27.5 cm; angle opposite the 20 leg = 36°; other acute angle = 54°",
    accept: ["27.5 cm; 36°; 54°", "Other leg 27.5 cm; angle opposite the 20 leg = 36 degrees; other acute angle = 54 degrees"],
    hints: [
      "Pythagoras finds the missing leg: √(34² - 20²) = √756.",
      "Any inverse now works — sin⁻¹(20/34) is direct.",
      "Complement for the last angle; check the bigger angle (54°) faces the bigger leg (27.5).",
    ],
    wrongFeedback: "Pythagoras first: other leg = √(34² - 20²) = √756 ≈ 27.5 cm. Then sin⁻¹(20 ÷ 34) ≈ 36° faces the 20 leg, and the complement 54° faces the longer 27.5 leg — the bigger angle must face the bigger leg.",
    visual: {
      kind: "triangle",
      legs: [27.5, 20],
      rightAngleAt: 1,
      sideLabels: [null, "20 cm", "34 cm"],
      angleLabels: ["?", null, "?"],
      caption:
        "Hypotenuse 34 cm, one leg 20 cm. The other leg and both acute angles are ?. Pythagoras finds the leg; then the angle opposite the 20 cm leg comes from sin⁻¹(20/34), and the last angle is its complement.",
    },
  },
  {
    n: 7, type: "short",
    question: "A right triangle has an acute angle of 18° and the side opposite it is 5 cm. Solve the triangle.",
    answer: "Other angle 72°; hypotenuse 16.2 cm; adjacent side 15.4 cm",
    accept: ["72°; 16.2 cm; 15.4 cm", "Other angle 72 degrees; hypotenuse 16.2 cm; adjacent side 15.4 cm"],
    hints: [
      "Complement first. Opposite + hypotenuse is sin — hypotenuse underneath, so divide. Opposite + adjacent is tan — adjacent underneath, so divide again (adj = 5 ÷ tan 18°).",
      "h = 5 ÷ sin 18°; adj = 5 ÷ tan 18°.",
      "Compute both; audit: 5² + 15.4² = 25 + 237.2 = 262.2 ≈ 16.2² = 262.4 ✓.",
    ],
    wrongFeedback: "Complement first: 72°. The 5 cm side is opposite the 18° angle, so both unknowns sit underneath their ratios: hypotenuse = 5 ÷ sin 18° ≈ 16.2 cm and adjacent = 5 ÷ tan 18° ≈ 15.4 cm. Multiplying instead would shrink both below 5 cm, which no side here can do except the given one.",
    visual: {
      kind: "triangle",
      legs: [15.4, 5],
      rightAngleAt: 1,
      sideLabels: ["?", "5 cm", "?"],
      angleLabels: ["18°", null, "?"],
      caption:
        "Angle 18°, its opposite side 5 cm. The other angle, the hypotenuse and the adjacent side are all ?. The hypotenuse has x in the denominator of sin — divide; then the adjacent side follows from the new hypotenuse or from tan.",
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Sam's problem: \"A right triangle has hypotenuse 22 cm and an acute angle of 40°. Find the side adjacent to the 40° angle.\" Sam writes: adj = 22 × tan 40° = 18.5 cm. Find Sam's mistake and write the correct length.",
    answer: "16.9 cm",
    accept: ["Sam used tan with the hypotenuse — tan never involves the hypotenuse. Adjacent + hypotenuse is cos: adj = 22 × cos 40° ≈ 16.9 cm.", "adj = 22 × cos 40° ≈ 16.9 cm"],
    hints: [
      "Name the two sides in play: given hypotenuse, wanted adjacent. Which of SOH CAH TOA uses exactly those?",
      "Tan pairs opposite with adjacent; the hypotenuse is not invited.",
      "adj = 22 × cos 40°, with cos 40° ≈ 0.766 — finish, and check it lands under 22 and above the opposite side's 14.1 (adjacent to 40° beats opposite since 40° < 45°).",
    ],
    wrongFeedback: "Tan never touches the hypotenuse. Adjacent + hypotenuse is cos: adj = 22 x cos 40° ≈ 16.9 cm. Name the two sides in the problem before you name the ratio.",
    visual: {
      kind: "triangle",
      legs: [16.9, 14.1],
      rightAngleAt: 1,
      sideLabels: ["?", null, "22 cm"],
      angleLabels: ["40°", null, null],
      caption:
        "Hypotenuse 22 cm, angle 40°, and the side ADJACENT to the 40° is the ?. Sam reached for tan — but tan never touches the hypotenuse. The ratio pairing adjacent with hypotenuse is cos, with x on top. His 18.5 cm is also longer than the adjacent side of a 40° angle should be — check yours against the picture's proportions.",
    },
  },
  {
    n: 9, type: "short",
    question: "A kite is flown on an 80 m string pulled taut. The string makes a 70° angle with the ground. Find the kite's height above the ground and its horizontal distance from the flyer.",
    answer: "Height = 75.2 m; horizontal distance = 27.4 m",
    accept: ["Height = 75.2 m (80 × sin 70°); horizontal distance = 27.4 m (80 × cos 70°).", "75.2 m; 27.4 m"],
    hints: [
      "The string is the hypotenuse. Height is opposite the 70° angle; ground distance is adjacent.",
      "Two multiplications: 80 × sin 70° and 80 × cos 70°.",
      "Compute both; audit: 75.2² + 27.4² should sit near 80² = 6400.",
    ],
    wrongFeedback: "The 80 m string is the hypotenuse. Height is opposite the 70° angle: 80 × sin 70° ≈ 75.2 m; ground distance is adjacent: 80 × cos 70° ≈ 27.4 m. At a steep 70° the height must dwarf the distance — if yours are reversed, sin and cos traded places.",
    visual: {
      kind: "triangle",
      legs: [27.4, 75.2],
      rightAngleAt: 1,
      sideLabels: ["?", "?", "80 m (string)"],
      angleLabels: ["70°", null, null],
      caption:
        "The kite string is the hypotenuse: 80 m at 70° to the ground. BOTH other sides are ?: the height (opposite the 70° — sin, x on top) and the horizontal distance (adjacent — cos). Find both.",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A right triangle has legs 8 cm and 15 cm. Solve the triangle completely.",
    answer: "Hypotenuse 17 cm; angle opposite the 8 leg = 28°; angle opposite the 15 leg = 62°",
    accept: ["17 cm; 28°; 62°", "Hypotenuse 17 cm; angle opposite the 8 leg = 28 degrees; angle opposite the 15 leg = 62 degrees"],
    hints: [
      "Route: Pythagoras, then one inverse, then the complement. No angle is given, so ratios that find sides cannot start the job.",
      "hyp = √(8² + 15²) = √289. Angle: tan⁻¹(8 ÷ 15).",
      "Finish all three; audit the pairing: 62° must face the 15 leg, and 28 + 62 + 90 = 180.",
    ],
    wrongFeedback: "Pythagoras first: hypotenuse = √(8² + 15²) = 17 cm. Then an inverse: the angle opposite the 8 leg is tan⁻¹(8/15) ≈ 28°, and its complement is 62°. Solve means every side AND every angle.",
    visual: {
      kind: "triangle",
      legs: [15, 8],
      rightAngleAt: 1,
      sideLabels: ["15 cm", "8 cm", "?"],
      angleLabels: ["?", null, "?"],
      caption:
        "Legs 8 cm and 15 cm. The hypotenuse and both acute angles are ?. Pythagoras first (this is a triple in disguise); then the angle opposite the 8 cm leg from tan⁻¹(8/15), and its complement for the last angle.",
    },
  },
];
