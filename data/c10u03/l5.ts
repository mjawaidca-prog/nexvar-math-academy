// Lesson C10U03 L5 - transcribed from curriculum/content/C10U03-trigonometry.md
import type { PracticeItem } from "../u04";

export const C10U03L5_GOAL =
  "I can model a sighting problem as a right triangle: the angle of elevation is measured up from the horizontal, the angle of depression is measured down from the horizontal, and the two are equal (alternate interior angles) when the same sight line is viewed from its two ends. I can find heights and distances from them, adding eye height when the problem gives it.";

export const C10U03L5_VOCAB = [
  { term: "Horizontal", def: "the flat reference line through the observer's eye, parallel to the ground. Elevation and depression are always measured from this line, never from the vertical." },
  { term: "Line of sight", def: "the straight line from the observer's eye to the object being sighted; it becomes the hypotenuse (or a leg) of the model triangle." },
  { term: "Angle of elevation", def: "the angle between the horizontal and the line of sight when the object is above the observer." },
  { term: "Angle of depression", def: "the angle between the horizontal and the line of sight when the object is below the observer." },
];

export const C10U03L5_TEACHING = {
  workedExample:
    "From a point 40 m from the base of a tower, the angle of elevation to the top is 37°. Find the tower's height. Step 1: Model. Ground distance = adjacent (40). Height = opposite. The line of sight is the hypotenuse. Angle at the observer: 37°, measured from the horizontal ground line. Step 2: Opposite + adjacent -> tan. tan 37° = h/40. Step 3: h = 40 × tan 37° ≈ 40 × 0.754 = 30.1 m. (Note how the numbers echo L3/L4: tan⁻¹(30/40) is how you would find the angle if the height were known instead.)",
  selfExplanation: {
    prompt: "Why is tan the default first choice for elevation problems?",
    choices: [
      "Height (opposite) and ground distance (adjacent) are the two legs — exactly tan's two sides",
      "Tan is always the strongest ratio",
    ],
    answer: "Height (opposite) and ground distance (adjacent) are the two legs — exactly tan's two sides",
  },
  paired: "From 25 m away, the angle of elevation to the top of a building is 48°. Find the height. -> Height = 25 × tan 48° ≈ 25 × 1.111 = 27.8 m.",
  faded:
    "\"Distance 100 m, elevation 30°: h = 100 × tan 30° = 100 × 0.577 = ___ m\" -> 57.7 m",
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
  },
  {
    n: 2, type: "short",
    question: "From a point 25 m from a building's base, the angle of elevation to the roof is 48°. Find the building's height (eye at ground level).",
    answer: "27.8 m",
    accept: ["27.8 m (h = 25 × tan 48° ≈ 25 × 1.111)", "27.8"],
    hints: [
      "Height is opposite, ground distance adjacent — tan, unknown on top.",
      "h = 25 × tan 48°.",
      "tan 48° ≈ 1.111 — an angle over 45° makes the height exceed the distance; check yours does.",
    ],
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
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Lee's problem: \"From the top of a 45 m lighthouse, the angle of depression to a boat is 20°. Find the boat's distance from the base.\" Lee writes: distance = 45 × tan 20° = 16.4 m. Find Lee's mistake and write the correct distance.",
    answer: "123.6 m",
    accept: ["Lee multiplied where the setup divides (and, underneath, treated the 20° as if it paired the height with the distance as tan = d/45, i.e. used the angle as though it were measured from the vertical). At the boat, tan 20° = 45/d, so d = 45 ÷ tan 20° ≈ 123.6 m.", "d = 45 ÷ tan 20° ≈ 123.6 m", "123.6"],
    hints: [
      "Sanity check first: at only 20° of depression, is the boat close (16 m) or far (over 100 m)? Picture the shallow line of sight.",
      "Write the ratio at the mirrored angle: tan 20° = opposite ÷ adjacent = 45 ÷ d. Where is d?",
      "d = 45 ÷ tan 20°, with tan 20° ≈ 0.364 — finish.",
    ],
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
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A surveyor stands 100 m from a communications tower (eye at ground level). The angle of elevation to the top is 30°. (a) Find the tower's height. (b) A technician at the top looks down at the surveyor: state the angle of depression and explain why it must be what it is.",
    answer: "(a) 57.7 m; (b) 30°",
    accept: ["(a) 57.7 m (100 × tan 30° ≈ 100 × 0.577). (b) 30° — the angle of depression equals the angle of elevation between the same two points: parallel horizontal lines cut by the same line of sight give equal alternate interior angles.", "57.7 m; 30°", "57.7 m; 30 degrees"],
    hints: [
      "Part (a) is a standard tan job: opposite = adjacent × tan(angle).",
      "100 × tan 30°, with tan 30° ≈ 0.577 — finish (a) before touching (b).",
      "For (b): no new calculation exists to do — the horizontals through the two observers are parallel, and the sight line is the transversal. Name the angle and the reason.",
    ],
  },
];
