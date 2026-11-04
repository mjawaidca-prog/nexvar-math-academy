// Lesson C10U03 L6 - transcribed from curriculum/content/C10U03-trigonometry.md
import type { PracticeItem } from "../u04";

export const C10U03L6_GOAL =
  "I can solve problems built from two right triangles that share a side: I find the shared side first, carry its unrounded value into the second triangle, and finish — including indirect measurement with a clinometer, and two-observation problems where I set up an equation from both sightings.";

export const C10U03L6_VOCAB = [
  { term: "Shared side", def: "the side belonging to both triangles in a two-triangle problem (often a height). It is the bridge: find it in one triangle, spend it in the other." },
  { term: "Indirect measurement", def: "finding a length you cannot measure directly (a height, a width) by measuring something else and computing with ratios." },
  { term: "Clinometer", def: "a handheld instrument that measures an angle of elevation or depression from the horizontal; the field tool behind two-observation problems." },
];

export const C10U03L6_TEACHING = {
  workedExample:
    "A vertical pole stands on level ground. From a point 8 m from the pole's base, on one side, a guy wire runs from the ground point to the top of the pole at an angle of 50°. On the opposite side, a second wire runs from the top to a point 11 m from the base. (a) Find the pole's height. (b) Find the angle the second wire makes with the ground. Step 1: Triangle 1 (wire 1, pole, ground): tan 50° = h/8 -> h = 8 × tan 50° ≈ 9.534 m. Keep 9.534 in the calculator — do not round yet. Step 2: Triangle 2 shares the pole: tan θ = h/11 = 9.534/11 ≈ 0.867. Step 3: θ = tan⁻¹(0.867) ≈ 41°. Height to report: 9.5 m. Say it plainly: the shared side is found once and spent twice. Rounding it in the middle taxes both answers.",
  selfExplanation: {
    prompt: "Why do the two parts of this problem have to be done in this order?",
    choices: [
      "Part (b) needs h, which only exists after part (a) — the shared side is the bridge between the triangles",
      "Word problems must always be answered top to bottom",
    ],
    answer: "Part (b) needs h, which only exists after part (a) — the shared side is the bridge between the triangles",
  },
  paired: "A tree is sighted from 18 m away at an elevation of 42°. Find its height; later that day the sun's elevation is 65°, find the tree's shadow. -> Height: h = 18 × tan 42° ≈ 16.2 m. The tree's shadow is h ÷ tan 65° = 16.21 ÷ 2.145 ≈ 7.6 m.",
  faded:
    "\"Rectangle 3.6 m by 2.4 m. Diagonal: √(3.6² + 2.4²) = ___ m. Angle between the diagonal and the long side: tan⁻¹(2.4 ÷ 3.6) = ___°.\" -> 4.3 m; 34°",
};

export const C10U03L6_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "From a point 18 m from a tree, the angle of elevation to the top is 42°. Find the tree's height; then find the length of the tree's shadow when the sun's angle of elevation is 65°.",
    answer: "Height = 16.2 m; shadow = 7.6 m",
    accept: ["Height = 16.2 m (18 × tan 42°); shadow = 7.6 m (16.21 ÷ tan 65°, using the unrounded height).", "16.2 m; 7.6 m"],
    hints: [
      "Two triangles, one bridge: the height belongs to both. Find it first.",
      "h = 18 × tan 42° ≈ 16.21 — hold all the digits. Shadow: tan 65° = h ÷ shadow, so divide.",
      "Finish both divisions/multiplications; the shadow must come out much shorter than the height at a steep 65° sun.",
    ],
  },
  {
    n: 2, type: "short",
    question: "A vertical pole has a guy wire on one side reaching the ground 8 m from the base at an angle of 50°. A second wire on the opposite side reaches the ground 11 m from the base. Find the angle the second wire makes with the ground.",
    answer: "41°",
    accept: ["41° (h = 8 × tan 50° ≈ 9.53 m; tan θ = 9.53/11 ≈ 0.867; θ = tan⁻¹(0.867) ≈ 40.9°)", "41 degrees", "41"],
    hints: [
      "The pole is the shared side; the second triangle cannot start until the pole exists.",
      "h = 8 × tan 50°. Then, in triangle 2, h is opposite and 11 is adjacent to the unknown angle.",
      "θ = tan⁻¹(9.53 ÷ 11) — carry the unrounded h into the division.",
    ],
  },
  {
    n: 3, type: "short",
    question: "A rectangular door frame is 3.6 m wide and 2.4 m tall. A diagonal brace runs corner to corner. Find the brace's length and the angle it makes with the bottom of the frame.",
    answer: "Brace = 4.3 m; angle = 34°",
    accept: ["Brace = 4.3 m (√(3.6² + 2.4²) = √18.72 ≈ 4.33); angle = 34° (tan⁻¹(2.4/3.6) = tan⁻¹(0.667) ≈ 33.7°).", "4.3 m; 34°", "4.3 m; 34 degrees"],
    hints: [
      "The brace is a hypotenuse with no angle given — which theorem finds it?",
      "Pythagoras for the length; then the brace, the bottom and the side form the triangle, and the angle at the bottom corner has opposite 2.4 and adjacent 3.6.",
      "Angle = tan⁻¹(2.4 ÷ 3.6) — finish.",
    ],
  },
  {
    n: 4, type: "mc",
    question: "A student will measure a flagpole's height with a clinometer. Which sequence of steps is a correct indirect measurement?",
    choices: ["Measure the pole's shadow, then compute shadow × tan(elevation of the sun) ÷ eye height", "Stand a measured distance from the pole, measure the angle of elevation to the top with the clinometer, compute height above eye = distance × tan(angle), then add eye height", "Measure the angle of elevation, then pace out the height in metres equal to the angle in degrees", "Compute height = distance ÷ tan(angle), with no eye-height adjustment"], answer: "Stand a measured distance from the pole, measure the angle of elevation to the top with the clinometer, compute height above eye = distance × tan(angle), then add eye height",
    hints: [
      "The height leg is opposite, the ground distance is adjacent — the operation between them is a multiplication by tan, and the triangle floats at eye level.",
      "Cross out any option that divides by tan (D) or mixes units of degrees and metres (C).",
      "B has the right operation and the eye-height finish — the shadow option A also misbuilds the ratio (shadow problems divide: shadow = height ÷ tan).",
    ],
  },
  {
    n: 5, type: "short",
    question: "From the top of a 30 m pole, two guy wires run to anchors on opposite sides of the pole. The wire on the left makes a 64° angle with the ground; the wire on the right makes 47°. How far apart are the two anchors?",
    answer: "42.6 m",
    accept: ["42.6 m (left anchor distance = 30 ÷ tan 64° ≈ 14.6 m; right = 30 ÷ tan 47° ≈ 28.0 m; total = 14.6 + 28.0)", "42.6"],
    hints: [
      "Two triangles, one shared pole. The anchors are on opposite sides, so the two ground distances add.",
      "Each distance comes from tan = 30 ÷ d — a division, twice.",
      "30 ÷ tan 64° ≈ 14.63 and 30 ÷ tan 47° ≈ 27.97 — add the unrounded values, then round.",
    ],
  },
  {
    n: 6, type: "short",
    question: "A 1 m vertical stick casts a 0.8 m shadow. At the same moment, a tree casts a 14 m shadow. (a) Find the tree's height using similar triangles. (b) Find the sun's angle of elevation.",
    answer: "(a) 17.5 m; (b) 51°",
    accept: ["(a) 17.5 m (14 × 1/0.8 = 14 ÷ 0.8). (b) 51° (tan⁻¹(1/0.8) = tan⁻¹(1.25) ≈ 51.3°).", "17.5 m; 51°", "17.5 m; 51 degrees"],
    hints: [
      "Part (a) is a proportion, not a ratio key: heights and shadows scale together.",
      "Tree height = 14 × (1 ÷ 0.8). Part (b): in the stick's own triangle, tan(angle) = 1 ÷ 0.8.",
      "(b) needs the inverse: tan⁻¹(1.25) — the sun is steep here (over 45°), which matches a shadow shorter than the object.",
    ],
  },
  {
    n: 7, type: "short",
    question: "A student sights the top of a school: elevation 35° from a first point, then 55° after walking 40 m closer. With d = her distance from the school at the second point, the height satisfies h = d × tan 55° and h = (d + 40) × tan 35°. Find h.",
    answer: "54.9 m",
    accept: ["≈ 54.9 m", "≈ 54.9 m (d × 1.428 = (d + 40) × 0.700 -> 0.728d = 28.0 -> d ≈ 38.5 m; h = 38.5 × tan 55° ≈ 54.9 m)", "54.9"],
    hints: [
      "The two expressions are equal because both are h. Expand the right side: 0.700d + 28.0.",
      "Collect the d terms on one side: (1.428 - 0.700)d = 28.0.",
      "d = 28.0 ÷ 0.728 ≈ 38.5 — then spend d in the first equation to get h.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Amara's problem: \"Point 1 is 20 m from a building; the angle of elevation to the roof is 48°, so the roof height is h = 20 × tan 48° ≈ 22.2 m. Point 2 is on the opposite side of the building. From the roof, the angle of depression to Point 2 is 30°. Find the distance from Point 2 to the building.\" Amara writes: distance = 22.2 × tan 30° = 12.8 m. Find Amara's mistake and write the correct distance.",
    answer: "38.5 m",
    accept: ["At Point 2's mirrored angle, tan 30° = h ÷ d — the distance is in the denominator, so d = h ÷ tan 30° = 22.2 ÷ 0.577 ≈ 38.5 m. Amara multiplied, shrinking a distance that a shallow 30° sighting should make longer than the height.", "d = h ÷ tan 30° = 22.2 ÷ 0.577 ≈ 38.5 m", "38.5"],
    hints: [
      "Sanity: 30° depression from a 22.2 m roof — is Point 2 nearer than 22 m or farther?",
      "Write the ratio at the ground angle: tan 30° = opposite (22.2) ÷ adjacent (d).",
      "d = 22.2 ÷ tan 30°, carrying the unrounded h (22.21) if your calculator holds it — about 38.5 m either way.",
    ],
  },
  {
    n: 9, type: "short",
    question: "Wires run from the top of a 40 m cell tower to anchors on opposite sides. The wires make ground angles of 58° and 43°. Find the distance between the anchors.",
    answer: "67.9 m",
    accept: ["67.9 m (40 ÷ tan 58° ≈ 25.0 m; 40 ÷ tan 43° ≈ 42.9 m; sum with unrounded values ≈ 67.9 m)", "67.9"],
    hints: [
      "Shared side is the tower; the span is the sum of two ground distances (opposite sides).",
      "Each distance: tan = 40 ÷ d -> d = 40 ÷ tan(angle). The steeper wire (58°) lands closer.",
      "Compute both (25.0 and 42.9), add, round once at the end.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Using a clinometer, a student stands 26 m from a tree and reads an angle of elevation of 47° to the top. Her eye height is 1.6 m. (a) Find the tree's height. (b) A teammate now stands at the top of the tree (in a lift) and sights the student: state the angle of depression and why it must be that value.",
    answer: "(a) 29.5 m; (b) 47°",
    accept: ["(a) 29.5 m (height above eye = 26 × tan 47° ≈ 27.9 m; total = 27.9 + 1.6). (b) 47° — the angle of depression from the top equals the angle of elevation from the ground between the same two points: parallel horizontals, same line of sight, alternate interior angles.", "29.5 m; 47°", "29.5 m; 47 degrees"],
    hints: [
      "Part (a): opposite = 26 × tan 47° gives the height above eye level only — the eye-height finish is part of the answer.",
      "26 × 1.072 ≈ 27.88; add 1.6 and round once.",
      "Part (b) needs no calculation: name the angle and the parallel-lines reason from L5.",
    ],
  },
];
