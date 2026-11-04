// Lesson C10U03 L4 - transcribed from curriculum/content/C10U03-trigonometry.md
import type { PracticeItem } from "../u04";

export const C10U03L4_GOAL =
  "I can solve a right triangle — find every side and every angle — from any two given pieces (a side and an acute angle, or two sides), choosing Pythagoras, a ratio, an inverse ratio or the 90° complement in an efficient order, and checking the finished triangle against the angle sum and Pythagoras.";

export const C10U03L4_VOCAB = [
  { term: "Solve a triangle", def: "find all three sides and all three angles. In a right triangle the right angle is free, so the job is: two sides and two acute angles." },
  { term: "Complementary angles", def: "two angles that add to 90°. The two acute angles of a right triangle are always complementary, so finding one gives the other for free." },
  { term: "Given pieces", def: "the two facts a problem hands you. Two sides -> start with Pythagoras or an inverse. A side and an angle -> start with ratios." },
];

export const C10U03L4_TEACHING = {
  workedExample:
    "A right triangle has hypotenuse 18 cm and one acute angle of 35°. Solve the triangle. Step 1 (the free angle): the other acute angle is 90° - 35° = 55°. Take it first — it costs nothing. Step 2 (opposite the 35° angle): sin 35° = x/18 -> x = 18 × sin 35° ≈ 18 × 0.574 = 10.3 cm. Step 3 (adjacent to the 35° angle): cos 35° = y/18 -> y = 18 × cos 35° ≈ 18 × 0.819 = 14.7 cm. Step 4 (audit): 10.3² + 14.7² = 106.1 + 216.1 = 322.2 ≈ 18² = 324 ✓ (close — the gap is rounding). Angles: 35 + 55 + 90 = 180 ✓.",
  selfExplanation: {
    prompt: "Why take the complementary angle first?",
    choices: [
      "It is free information — and some solution routes need it; an angle you already have can never be a rounding error later",
      "Angles must always be found in alphabetical order",
    ],
    answer: "It is free information — and some solution routes need it; an angle you already have can never be a rounding error later",
  },
  paired: "Marked angle 62°, adjacent side 7 cm. Find the other angle, the hypotenuse and the opposite side. -> Other angle: 90 - 62 = 28°. Hypotenuse: cos 62° = 7/h -> h = 7 ÷ cos 62° ≈ 14.9 cm. Opposite: tan 62° = x/7 -> x = 7 × tan 62° ≈ 13.2 cm.",
  faded:
    "\"Hypotenuse 30 cm, one leg 18 cm. Other leg = √(30² - 18²) = ___ cm. Angle opposite the 18 cm leg: sin⁻¹(18/30) = ___°. Other acute angle = ___°.\" -> 24 cm; 37°; 53°",
};

export const C10U03L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A right triangle has hypotenuse 18 cm and an acute angle of 35°. Solve the triangle.",
    answer: "Other angle 55°; side opposite 35° = 10.3 cm; side adjacent to 35° = 14.7 cm",
    accept: ["55°; 10.3 cm; 14.7 cm", "Other angle 55 degrees; side opposite 35 degrees = 10.3 cm; side adjacent to 35 degrees = 14.7 cm"],
    hints: [
      "Free move first: the complement of 35°. Then two ratio jobs with the hypotenuse.",
      "opp = 18 × sin 35°; adj = 18 × cos 35°.",
      "Compute both, then audit: your two legs squared and added should land near 18² = 324.",
    ],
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
  },
  {
    n: 3, type: "short",
    question: "A right triangle has an acute angle of 62° and the side adjacent to that angle is 7 cm. Solve the triangle.",
    answer: "Other angle 28°; hypotenuse 14.9 cm; opposite side 13.2 cm",
    accept: ["28°; 14.9 cm; 13.2 cm", "Other angle 28 degrees; hypotenuse 14.9 cm; opposite side 13.2 cm"],
    hints: [
      "Complement first. Then: adjacent + hypotenuse is cos (unknown on the bottom); adjacent + opposite is tan (unknown on top).",
      "h = 7 ÷ cos 62°; opp = 7 × tan 62°.",
      "Compute both; audit with Pythagoras against your hypotenuse.",
    ],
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
  },
  {
    n: 6, type: "short",
    question: "A right triangle has hypotenuse 30 cm and one leg of 18 cm. Solve the triangle.",
    answer: "Other leg 24 cm; angle opposite the 18 leg = 37°; other acute angle = 53°",
    accept: ["24 cm; 37°; 53°", "Other leg 24 cm; angle opposite the 18 leg = 37 degrees; other acute angle = 53 degrees"],
    hints: [
      "Pythagoras finds the missing leg: √(30² - 18²) = √576.",
      "Any inverse now works — sin⁻¹(18/30) is direct.",
      "Complement for the last angle; check the bigger angle (53°) faces the bigger leg (24).",
    ],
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
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Sam's problem: \"A right triangle has hypotenuse 22 cm and an acute angle of 40°. Find the side adjacent to the 40° angle.\" Sam writes: adj = 22 × tan 40° = 18.5 cm. Find Sam's mistake and write the correct length.",
    answer: "16.9 cm",
    accept: ["Sam used tan with the hypotenuse — tan never involves the hypotenuse. Adjacent + hypotenuse is cos: adj = 22 × cos 40° ≈ 16.9 cm.", "adj = 22 × cos 40° ≈ 16.9 cm", "16.9"],
    hints: [
      "Name the two sides in play: given hypotenuse, wanted adjacent. Which of SOH CAH TOA uses exactly those?",
      "Tan pairs opposite with adjacent; the hypotenuse is not invited.",
      "adj = 22 × cos 40°, with cos 40° ≈ 0.766 — finish, and check it lands under 22 and above the opposite side's 14.1 (adjacent to 40° beats opposite since 40° < 45°).",
    ],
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
  },
];
