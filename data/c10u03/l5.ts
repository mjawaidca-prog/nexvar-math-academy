// Lesson C10U03 L5 - transcribed from curriculum/content/C10U03-trigonometry.md
import type { PracticeItem } from "../u04";
import type { C10U03LessonData } from "./index";

export const C10U03L5_GOAL =
  "I can model a sighting problem as a right triangle: the angle of elevation is measured up from the horizontal, the angle of depression is measured down from the horizontal, and the two are equal (alternate interior angles) when the same sight line is viewed from its two ends. I can find heights and distances from them, adding eye height when the problem gives it.";

export const C10U03L5_VOCAB = [
  { term: "Horizontal", def: "the flat reference line through the observer's eye, parallel to the ground. Elevation and depression are always measured from this line, never from the vertical." },
  { term: "Line of sight", def: "the straight line from the observer's eye to the object being sighted; it becomes the hypotenuse (or a leg) of the model triangle." },
  { term: "Angle of elevation", def: "the angle between the horizontal and the line of sight when the object is above the observer." },
  { term: "Angle of depression", def: "the angle between the horizontal and the line of sight when the object is below the observer." },
];

export const C10U03L5_TEACHING: C10U03LessonData["teaching"] = {
  workedExample:
    "From a point 40 m from the base of a tower, the angle of elevation to the top is 37°. Find the tower's height. Step 1: Model. Ground distance = adjacent (40). Height = opposite. The line of sight is the hypotenuse. Angle at the observer: 37°, measured from the horizontal ground line. Step 2: Opposite + adjacent -> tan. tan 37° = h/40. Step 3: h = 40 × tan 37° ≈ 40 × 0.754 = 30.1 m. (Note how the numbers echo L3/L4: tan⁻¹(30/40) is how you would find the angle if the height were known instead.)",
  selfExplanation: {
    prompt: "Why is tan the default first choice for elevation problems?",
    choices: [
      "Height (opposite) and ground distance (adjacent) are the two legs — exactly tan's two sides",
      "Tan is always the strongest ratio",
      "Because tan uses the hypotenuse whenever the angle is at the top",
    ],
    answer: "Height (opposite) and ground distance (adjacent) are the two legs — exactly tan's two sides",
  },
  paired: "From 25 m away, the angle of elevation to the top of a building is 48°. Find the height. -> Height = 25 × tan 48° ≈ 25 × 1.111 = 27.8 m.",
  faded:
    "\"Distance 100 m, elevation 30°: h = 100 × tan 30° = 100 × 0.577 = ___ m\" -> 57.7 m",
  visuals: {
    workedExample: {
      kind: "triangle",
      legs: [40, 30.1],
      rightAngleAt: 1,
      sideLabels: ["40 m", "30.1 m", null],
      angleLabels: ["37°", null, null],
      caption:
        "The model triangle: ground distance 40 m (adjacent), tower height (opposite), line of sight as hypotenuse, and the 37° angle of elevation at the observer, measured UP from the horizontal ground line. Opposite plus adjacent means tan: h = 40 × tan 37° ≈ 30.1 m.",
    },
    paired: {
      kind: "triangle",
      legs: [25, 27.8],
      rightAngleAt: 1,
      sideLabels: ["25 m", "27.8 m", null],
      angleLabels: ["48°", null, null],
      caption:
        "25 m from the building, angle of elevation 48° at the observer. Height = 25 × tan 48° ≈ 27.8 m.",
    },
  },
};

export const C10U03L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "An observer stands 40 m from the base of a tower. The angle of elevation to the top is 37°. The observer's eye is at ground level for this problem. Find the angle the other way: a second observer at the top of the 30.1 m tower looks down at the first observer. State the angle of depression, and justify it.",
    answer: "37°",
    accept: ["37° — the angle of depression from the top equals the angle of elevation from the bottom (alternate interior angles between the parallel horizontals, cut by the same line of sight).", "37 degrees", "37"],
    hints: [
      "Draw both horizontals — at ground level and at tower-top level. They are parallel.",
      "The line of sight is a transversal crossing them; the elevation and depression sit in alternate interior positions.",
      "Alternate interior angles of parallel lines are equal, so depression = the given 37°.",
    ],
    wrongFeedback: "No calculation is hiding here: the two horizontals are parallel and the line of sight cuts them, so the depression angle equals the elevation angle, 37° (alternate interior angles). Measuring from the vertical instead would give 53° — depression is always measured from the horizontal.",
    visual: {
      kind: "triangle",
      legs: [40, 30.1],
      rightAngleAt: 1,
      sideLabels: ["40 m", "30.1 m", null],
      angleLabels: ["37°", null, null],
      caption:
        "The same sighting from ground level: elevation 37°, tower 30.1 m. The angle of depression is NOT the angle inside this triangle at the top — it is measured at the TOP of the tower, outside the triangle, between the horizontal there and the sight line coming down. The two horizontals are parallel and the sight line cuts them, so the depression equals the 37° at the ground. State it and justify it.",
    },
  },
  {
    n: 2, type: "short",
    question: "From a point 32 m from a building's base, the angle of elevation to the roof is 48°. Find the building's height (eye at ground level).",
    answer: "35.5 m",
    accept: ["35.5 m (h = 32 × tan 48° ≈ 32 × 1.111)", "35.5"],
    hints: [
      "Height is opposite, ground distance adjacent — tan, unknown on top.",
      "h = 32 × tan 48°.",
      "tan 48° ≈ 1.111 — an angle over 45° makes the height exceed the distance; check yours does.",
    ],
    wrongFeedback: "Height is opposite and the 32 m distance is adjacent, so h = 32 × tan 48° ≈ 35.5 m. Because 48° is over 45°, the height must exceed the 32 m distance — an answer under 32 m means the ratio was set up as distance over height.",
    visual: {
      kind: "triangle",
      legs: [32, 35.5],
      rightAngleAt: 1,
      sideLabels: ["32 m", "?", null],
      angleLabels: ["48°", null, null],
      caption:
        "32 m from the building's base, angle of elevation 48° at the observer, height the ?. Opposite over adjacent is tan, with h on top — multiply.",
    },
  },
  {
    n: 3, type: "short",
    question: "From the top of a 60 m cliff, the angle of depression to a boat is 37°. How far is the boat from the base of the cliff?",
    answer: "79.6 m",
    accept: ["79.6 m (d = 60 ÷ tan 37° ≈ 60 ÷ 0.754)", "79.6"],
    hints: [
      "Use the mirror fact — work with the elevation angle at the boat, 37°, where the cliff height is the opposite side.",
      "tan 37° = 60/d: the unknown is underneath, so divide.",
      "d = 60 ÷ tan 37° — finish; a distance longer than the height is expected, since 37° < 45°.",
    ],
    wrongFeedback: "Mirror the angle down to the boat: elevation 37° with the 60 m cliff as opposite side. tan 37° = 60/d puts d underneath, so d = 60 ÷ tan 37° ≈ 79.6 m — longer than the cliff, as a sub-45° angle demands.",
    visual: {
      kind: "triangle",
      legs: [79.6, 60],
      rightAngleAt: 1,
      sideLabels: ["?", "60 m", null],
      angleLabels: [null, null, null],
      caption:
        "The cliff triangle: height 60 m, the boat's distance from the base the ?. No angle is labelled inside the triangle on purpose: the given 37° is the angle of DEPRESSION, measured at the top, outside the triangle, between the horizontal and the sight line. It equals the angle at the boat (parallel horizontals), and from THAT angle the 60 m is the opposite side — tan, with the distance in the denominator.",
    },
  },
  {
    n: 4, type: "mc",
    question: "Which description correctly defines an angle of depression of 25°?",
    choices: ["The angle between the vertical and the line of sight, looking down", "The angle between the horizontal (at the observer) and the line of sight to an object below the observer", "The angle between the ground and the object, measured at the object", "The angle between the line of sight and the object's vertical shadow"], answer: "The angle between the horizontal (at the observer) and the line of sight to an object below the observer",
    hints: [
      "Two ingredients are non-negotiable: measured at the observer, and from the horizontal.",
      "A uses the vertical — that angle would be 65°, the complement. C measures at the wrong point entirely.",
      "Only B has both ingredients.",
    ],
    wrongFeedback: "Two ingredients decide it: the angle is measured at the observer and from the horizontal. The vertical-based choice describes 65°, the complement; only the horizontal-at-the-observer choice states a depression of 25°.",
  },
  {
    n: 5, type: "short",
    question: "A student whose eyes are 1.7 m above the ground stands 15 m from a building. The angle of elevation from her eyes to the roof is 55°. Find the building's total height.",
    answer: "23.1 m",
    accept: ["23.1 m (height above eye level = 15 × tan 55° ≈ 21.4 m; total = 21.4 + 1.7)", "23.1"],
    hints: [
      "The model triangle starts at her eyes, not at the ground — its opposite side is the height above eye level.",
      "Above eye: 15 × tan 55°, with tan 55° ≈ 1.428.",
      "Add the 1.7 m eye height at the end — forgetting it is the classic way to lose this mark.",
    ],
    wrongFeedback: "The triangle starts at her eyes: height above eye level = 15 × tan 55° ≈ 21.4 m, then add the 1.7 m eye height for 23.1 m total. Stopping at 21.4 m is this item's classic dropped mark.",
    visual: {
      kind: "triangle",
      legs: [15, 21.4],
      rightAngleAt: 1,
      sideLabels: ["15 m", "?", null],
      angleLabels: ["55°", null, null],
      caption:
        "The model triangle starts at the student's EYES, not at the ground: 15 m to the building, elevation 55°, and the ? is the height ABOVE EYE LEVEL only. Find it with tan — then add the 1.7 m of eye height underneath the triangle to get the building's total height.",
    },
  },
  {
    n: 6, type: "short",
    question: "A plane is flying at an altitude of 900 m. From the plane, the angle of depression to a ship is 12°. Find the horizontal distance from the plane to the ship, to the nearest metre.",
    answer: "4234 m",
    accept: ["≈ 4234 m", "≈ 4234 m (d = 900 ÷ tan 12° ≈ 900 ÷ 0.213 = 4234.2)", "4234"],
    hints: [
      "Mirror the angle to the ship: elevation 12°, opposite side 900.",
      "tan 12° = 900/d — divide.",
      "A 12° angle is shallow, so expect a distance several times the altitude; 900 ÷ 0.213, finish to the nearest metre.",
    ],
    wrongFeedback: "Mirror the 12° down to the ship: tan 12° = 900/d, so d = 900 ÷ tan 12° ≈ 4234 m. A shallow 12° sighting stretches the distance to several times the altitude — multiplying (900 × tan 12° ≈ 191 m) shrinks it the wrong way.",
    visual: {
      kind: "triangle",
      legs: [4234, 900],
      rightAngleAt: 1,
      sideLabels: ["?", "900 m", null],
      angleLabels: [null, null, null],
      caption:
        "The plane's triangle, drawn to scale: altitude 900 m, horizontal distance the ?. The given 12° is the angle of DEPRESSION at the plane — outside the triangle, at the top. It equals the angle at the ship, where the 900 m is the opposite side: tan, with the distance in the denominator. At only 12°, the distance should come out several times the altitude.",
    },
  },
  {
    n: 7, type: "short",
    question: "A flagpole is 6 m tall. The sun's rays make an angle of elevation of 40° above the horizon (equivalently, the angle at the top of the pole between the horizontal and the sun's ray down to the shadow tip is 40° of depression). How long is the pole's shadow?",
    answer: "7.2 m",
    accept: ["7.2 m (the shadow is the adjacent side: shadow = 6 ÷ tan 40° ≈ 6 ÷ 0.839 = 7.15 -> 7.2 m)", "7.2"],
    hints: [
      "Model: pole vertical (opposite), shadow horizontal (adjacent), angle 40° at the shadow's tip looking up.",
      "tan 40° = 6/shadow — the unknown is underneath, so divide.",
      "Shadow = 6 ÷ tan 40°; morning sun at 40° gives a shadow a bit longer than the pole — check yours is.",
    ],
    wrongFeedback: "The shadow is the adjacent side and the 6 m pole is opposite the 40° angle at the shadow's tip: shadow = 6 ÷ tan 40° ≈ 7.2 m. At 40° (under 45°) the shadow runs a little longer than the pole is tall.",
    visual: {
      kind: "triangle",
      legs: [7.2, 6],
      rightAngleAt: 1,
      sideLabels: ["?", "6 m", null],
      angleLabels: ["40°", null, null],
      caption:
        "The flagpole and its shadow: pole 6 m, shadow the ?, and the sun's 40° angle of elevation sits at the shadow's tip, where the sun's ray meets the ground. Opposite over adjacent is tan, with the shadow in the denominator — divide.",
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Lee's problem: \"From the top of a 45 m lighthouse, the angle of depression to a boat is 20°. Find the boat's distance from the base.\" Lee writes: distance = 45 × tan 20° = 16.4 m. Find Lee's mistake and write the correct distance.",
    answer: "123.6 m",
    accept: ["Lee multiplied where the setup divides (and, underneath, treated the 20° as if it paired the height with the distance as tan = d/45, i.e. used the angle as though it were measured from the vertical). At the boat, tan 20° = 45/d, so d = 45 ÷ tan 20° ≈ 123.6 m.", "d = 45 ÷ tan 20° ≈ 123.6 m"],
    hints: [
      "Sanity check first: at only 20° of depression, is the boat close (16 m) or far (over 100 m)? Picture the shallow line of sight.",
      "Write the ratio at the mirrored angle: tan 20° = opposite ÷ adjacent = 45 ÷ d. Where is d?",
      "d = 45 ÷ tan 20°, with tan 20° ≈ 0.364 — finish.",
    ],
    wrongFeedback: "At the boat, the same 20° gives tan 20° = 45/d - the distance is in the DENOMINATOR, so d = 45 ÷ tan 20° ≈ 123.6 m. A shallow sighting angle means a long distance; 16.4 m should have felt too short.",
    visual: {
      kind: "triangle",
      legs: [123.6, 45],
      rightAngleAt: 1,
      sideLabels: ["?", "45 m", null],
      angleLabels: [null, null, null],
      caption:
        "The lighthouse triangle: height 45 m, the boat's distance the ?. The given 20° is the angle of DEPRESSION at the top of the lighthouse — outside this triangle. Lee multiplied 45 × tan 20° and got 16.4 m, a boat almost under the light; at a shallow 20° depression the sight line runs FAR before it lands. Use the equal angle at the boat: the 45 m is opposite it, so the distance is in the denominator.",
    },
  },
  {
    n: 9, type: "short",
    question: "From a balcony 48 m above the ground, the angle of depression to a bicycle at ground level is 31°. How far is the bicycle from the base of the building?",
    answer: "79.9 m",
    accept: ["79.9 m (d = 48 ÷ tan 31° ≈ 48 ÷ 0.601)", "79.9"],
    hints: [
      "Mirror to the bicycle: elevation 31°, opposite = 48.",
      "tan 31° = 48/d — divide the height by the ratio.",
      "d = 48 ÷ tan 31° — finish; expect a distance noticeably larger than 48.",
    ],
    wrongFeedback: "Mirror to the bicycle: elevation 31° with 48 m opposite. tan 31° = 48/d, so d = 48 ÷ tan 31° ≈ 79.9 m. The distance must clearly beat 48 m at this shallow angle — multiplying gives ≈ 28.8 m, far too short.",
    visual: {
      kind: "triangle",
      legs: [79.9, 48],
      rightAngleAt: 1,
      sideLabels: ["?", "48 m", null],
      angleLabels: [null, null, null],
      caption:
        "The balcony triangle: height 48 m, the bicycle's distance from the base the ?. The given 31° is the angle of DEPRESSION at the balcony — outside the triangle, at the top — and it equals the angle at the bicycle, where the 48 m is the opposite side. Divide, don't multiply.",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A surveyor stands 80 m from a communications tower (eye at ground level). The angle of elevation to the top is 30°. (a) Find the tower's height. (b) A technician at the top looks down at the surveyor: state the angle of depression and explain why it must be what it is.",
    answer: "(a) 46.2 m; (b) 30°",
    accept: ["(a) 46.2 m (80 × tan 30° ≈ 80 × 0.577). (b) 30° — the angle of depression equals the angle of elevation between the same two points: parallel horizontal lines cut by the same line of sight give equal alternate interior angles.", "46.2 m; 30°", "46.2 m; 30 degrees"],
    hints: [
      "Part (a) is a standard tan job: opposite = adjacent × tan(angle).",
      "80 × tan 30°, with tan 30° ≈ 0.577 — finish (a) before touching (b).",
      "For (b): no new calculation exists to do — the horizontals through the two observers are parallel, and the sight line is the transversal. Name the angle and the reason.",
    ],
    wrongFeedback: "(a) Height = 80 x tan 30° ≈ 46.2 m. (b) The angle of depression is also 30°: the two horizontals are parallel and the line of sight cuts them, so the alternate interior angles are equal.",
    visual: {
      kind: "triangle",
      legs: [80, 46.2],
      rightAngleAt: 1,
      sideLabels: ["80 m", "?", null],
      angleLabels: ["30°", null, null],
      caption:
        "Part (a): 80 m from the tower, elevation 30° at the surveyor, height the ? — tan, with h on top. Part (b) is the return look: the technician's angle of depression is measured at the top, outside this triangle — and parallel horizontals cut by the same sight line force it to equal the 30° drawn here.",
    },
  },
];
