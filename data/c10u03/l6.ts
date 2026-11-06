// Lesson C10U03 L6 - transcribed from curriculum/content/C10U03-trigonometry.md
import type { PracticeItem } from "../u04";
import type { C10U03LessonData } from "./index";

export const C10U03L6_GOAL =
  "I can solve problems built from two right triangles that share a side: I find the shared side first, carry its unrounded value into the second triangle, and finish — including indirect measurement with a clinometer, and two-observation problems where I set up an equation from both sightings.";

export const C10U03L6_VOCAB = [
  { term: "Shared side", def: "the side belonging to both triangles in a two-triangle problem (often a height). It is the bridge: find it in one triangle, spend it in the other." },
  { term: "Indirect measurement", def: "finding a length you cannot measure directly (a height, a width) by measuring something else and computing with ratios." },
  { term: "Clinometer", def: "a handheld instrument that measures an angle of elevation or depression from the horizontal; the field tool behind two-observation problems." },
];

export const C10U03L6_TEACHING: C10U03LessonData["teaching"] = {
  workedExample:
    "A vertical pole stands on level ground. From a point 8 m from the pole's base, on one side, a guy wire runs from the ground point to the top of the pole at an angle of 50°. On the opposite side, a second wire runs from the top to a point 11 m from the base. (a) Find the pole's height. (b) Find the angle the second wire makes with the ground. Step 1: Triangle 1 (wire 1, pole, ground): tan 50° = h/8 -> h = 8 × tan 50° ≈ 9.534 m. Keep 9.534 in the calculator — do not round yet. Step 2: Triangle 2 shares the pole: tan θ = h/11 = 9.534/11 ≈ 0.867. Step 3: θ = tan⁻¹(0.867) ≈ 41°. Height to report: 9.5 m. Say it plainly: the shared side is found once and spent twice. Rounding it in the middle taxes both answers.",
  selfExplanation: {
    prompt: "Why do the two parts of this problem have to be done in this order?",
    choices: [
      "Part (b) needs h, which only exists after part (a) — the shared side is the bridge between the triangles",
      "Word problems must always be answered top to bottom",
      "Because part (b)'s triangle is bigger, so it must be solved first",
    ],
    answer: "Part (b) needs h, which only exists after part (a) — the shared side is the bridge between the triangles",
  },
  paired: "A tree is sighted from 18 m away at an elevation of 42°. Find its height; later that day the sun's elevation is 65°, find the tree's shadow. -> Height: h = 18 × tan 42° ≈ 16.2 m. The tree's shadow is h ÷ tan 65° = 16.21 ÷ 2.145 ≈ 7.6 m.",
  faded:
    "\"Rectangle 3.6 m by 2.4 m. Diagonal: √(3.6² + 2.4²) = ___ m. Angle between the diagonal and the long side: tan⁻¹(2.4 ÷ 3.6) = ___°.\" -> 4.3 m; 34°",
  visuals: {
    workedExample: {
      kind: "triangle",
      legs: [8, 9.5],
      rightAngleAt: 1,
      sideLabels: ["8 m", "9.5 m", null],
      angleLabels: ["50°", null, null],
      caption:
        "Triangle 1 of the worked example: ground point 8 m from the pole, wire at 50°, pole height 8 × tan 50° ≈ 9.5 m. The pole is the SHARED side — triangle 2 (the second wire, 11 m out on the other side) spends this same 9.5 m: tan θ = 9.534/11, so θ ≈ 41°. The height was found once, kept unrounded, and spent twice.",
    },
    paired: {
      kind: "triangle",
      legs: [18, 16.2],
      rightAngleAt: 1,
      sideLabels: ["18 m", "16.2 m", null],
      angleLabels: ["42°", null, null],
      caption:
        "The tree from 18 m at an elevation of 42°: height 18 × tan 42° ≈ 16.2 m. That height is the shared side for the second act — the shadow, when the sun climbs to 65°, is 16.21 ÷ tan 65° ≈ 7.6 m.",
    },
  },
};

export const C10U03L6_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "From a point 22 m from a tree, the angle of elevation to the top is 42°. Find the tree's height; then find the length of the tree's shadow when the sun's angle of elevation is 65°.",
    answer: "Height = 19.8 m; shadow = 9.2 m",
    accept: ["Height = 19.8 m (22 × tan 42°); shadow = 9.2 m (19.81 ÷ tan 65°, using the unrounded height).", "19.8 m; 9.2 m"],
    hints: [
      "Two triangles, one bridge: the height belongs to both. Find it first.",
      "h = 22 × tan 42° ≈ 19.81 — hold all the digits. Shadow: tan 65° = h ÷ shadow, so divide.",
      "Finish both divisions/multiplications; the shadow must come out much shorter than the height at a steep 65° sun.",
    ],
    wrongFeedback: "Two triangles, one bridge: the height belongs to both. h = 22 × tan 42° ≈ 19.8 m first, carrying the unrounded 19.81; then the shadow divides: 19.81 ÷ tan 65° ≈ 9.2 m. At a steep 65° sun the shadow must come out much shorter than the height.",
    visual: {
      kind: "triangle",
      legs: [22, 19.8],
      rightAngleAt: 1,
      sideLabels: ["22 m", "?", null],
      angleLabels: ["42°", null, null],
      caption:
        "Act one: 22 m from the tree, elevation 42°, height the ?. Act two spends that height in a second triangle (not drawn): with the sun at 65°, the shadow is the height divided by tan 65°. Find the height first — nothing else can start until you do.",
    },
  },
  {
    n: 2, type: "short",
    question: "A vertical pole has a guy wire on one side reaching the ground 10 m from the base at an angle of 50°. A second wire on the opposite side reaches the ground 13 m from the base. Find the angle the second wire makes with the ground.",
    answer: "43°",
    accept: ["43° (h = 10 × tan 50° ≈ 11.92 m; tan θ = 11.92/13 ≈ 0.917; θ = tan⁻¹(0.917) ≈ 42.5°)", "43 degrees", "43"],
    hints: [
      "The pole is the shared side; the second triangle cannot start until the pole exists.",
      "h = 10 × tan 50°. Then, in triangle 2, h is opposite and 13 is adjacent to the unknown angle.",
      "θ = tan⁻¹(11.92 ÷ 13) — carry the unrounded h into the division.",
    ],
    wrongFeedback: "The pole is the shared side and must exist first: h = 10 × tan 50° ≈ 11.92 m. Only then can the second triangle start: θ = tan⁻¹(11.92 ÷ 13) ≈ 43°. Carry the unrounded h into the division — rounding it first taxes the angle.",
    visual: {
      kind: "triangle",
      legs: [10, 11.9],
      rightAngleAt: 1,
      sideLabels: ["10 m", null, null],
      angleLabels: ["50°", null, null],
      caption:
        "The first wire's triangle: anchor 10 m from the base, wire at 50°. The vertical side is the pole itself — shared with the second wire's triangle (not drawn), whose anchor sits 13 m out on the other side. Find the pole's height from THIS triangle first; it is the known side the second triangle spends.",
    },
  },
  {
    n: 3, type: "short",
    question: "A rectangular door frame is 4.8 m wide and 2.4 m tall. A diagonal brace runs corner to corner. Find the brace's length and the angle it makes with the bottom of the frame.",
    answer: "Brace = 5.4 m; angle = 27°",
    accept: ["Brace = 5.4 m (√(4.8² + 2.4²) = √28.8 ≈ 5.37); angle = 27° (tan⁻¹(2.4/4.8) = tan⁻¹(0.5) ≈ 26.6°).", "5.4 m; 27°", "5.4 m; 27 degrees"],
    hints: [
      "The brace is a hypotenuse with no angle given — which theorem finds it?",
      "Pythagoras for the length; then the brace, the bottom and the side form the triangle, and the angle at the bottom corner has opposite 2.4 and adjacent 4.8.",
      "Angle = tan⁻¹(2.4 ÷ 4.8) — finish.",
    ],
    wrongFeedback: "The brace is a hypotenuse with no angle given, so Pythagoras finds it: √(4.8² + 2.4²) = √28.8 ≈ 5.4 m. The angle at the bottom corner has opposite 2.4 and adjacent 4.8: tan⁻¹(2.4 ÷ 4.8) = tan⁻¹(0.5) ≈ 27°.",
    visual: {
      kind: "triangle",
      legs: [4.8, 2.4],
      rightAngleAt: 1,
      sideLabels: ["4.8 m", "2.4 m", "?"],
      angleLabels: ["?", null, null],
      caption:
        "Half of the door frame: width 4.8 m along the bottom, height 2.4 m up the side, and the diagonal brace as the hypotenuse — the ?. Pythagoras finds the brace; then the angle it makes with the bottom, also a ?, comes from tan⁻¹ of height over width.",
    },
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
    wrongFeedback: "The working sequence multiplies: height above eye = distance × tan(angle), then add eye height. Dividing by tan inverts the ratio, and any option trading degrees for metres mixes units — neither can measure a pole.",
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
    wrongFeedback: "The 30 m pole is shared by both triangles and the anchors sit on opposite sides, so the distances add: 30 ÷ tan 64° ≈ 14.6 m plus 30 ÷ tan 47° ≈ 28.0 m gives 42.6 m. Each distance divides — the pole height is opposite each ground angle.",
    visual: {
      kind: "triangle",
      legs: [14.6, 30],
      rightAngleAt: 1,
      sideLabels: ["?", "30 m", null],
      angleLabels: ["64°", null, null],
      caption:
        "The LEFT wire's triangle: pole 30 m (the shared side), wire at 64°, its anchor distance the first ?. The right wire's triangle (not drawn) shares the same 30 m pole with a 47° wire. The anchors' separation is the SUM of the two ground distances — find this one with tan (distance in the denominator), then the other.",
    },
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
    wrongFeedback: "Part (a) is a proportion: the tree's height = 14 × (1 ÷ 0.8) = 17.5 m. Part (b) works in the stick's own triangle: angle = tan⁻¹(1 ÷ 0.8) = tan⁻¹(1.25) ≈ 51°. A shadow shorter than the object means a sun over 45° — an angle under 45° signals a flipped ratio.",
    visual: {
      kind: "triangle",
      legs: [0.8, 1],
      rightAngleAt: 1,
      sideLabels: ["0.8 m", "1 m", null],
      angleLabels: ["?", null, null],
      second: {
        legs: [14, 17.5],
        rightAngleAt: 1,
        sideLabels: ["14 m", "?", null],
        angleLabels: ["?", null, null],
        label: "the tree and its shadow",
      },
      caption:
        "The similar pair at true relative scale: the stick (1 m tall, 0.8 m shadow) and the tree (shadow 14 m, height the ?). Part (a): the height scale is the shadow scale — 14 ÷ 0.8 copies of the stick. Part (b): the sun's angle of elevation, a ?, is the SAME in both triangles — build it from the stick, whose sides are all known.",
    },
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
    wrongFeedback: "Set the two height expressions equal: d × tan 55° = (d + 40) × tan 35°, giving 0.728d = 28.0, so d ≈ 38.5 m and h = 38.5 × tan 55° ≈ 54.9 m. Carry the unrounded d into the height — rounding d early taxes h.",
    visual: {
      kind: "triangle",
      legs: [38.4, 54.9],
      rightAngleAt: 1,
      sideLabels: ["d = ?", "?", null],
      angleLabels: ["55°", null, null],
      caption:
        "The SECOND sighting's triangle: distance d (the ? along the ground), elevation 55°, school height (the tall ?). The first sighting's triangle (not drawn) shares that same height: from 40 m farther back at 35°, h = (d + 40) × tan 35°. Two expressions for one height — set them equal and solve for d, then for h.",
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Amara's problem: \"Point 1 is 20 m from a building; the angle of elevation to the roof is 48°, so the roof height is h = 20 × tan 48° ≈ 22.2 m. Point 2 is on the opposite side of the building. From the roof, the angle of depression to Point 2 is 30°. Find the distance from Point 2 to the building.\" Amara writes: distance = 22.2 × tan 30° = 12.8 m. Find Amara's mistake and write the correct distance.",
    answer: "38.5 m",
    accept: ["At Point 2's mirrored angle, tan 30° = h ÷ d — the distance is in the denominator, so d = h ÷ tan 30° = 22.2 ÷ 0.577 ≈ 38.5 m. Amara multiplied, shrinking a distance that a shallow 30° sighting should make longer than the height.", "d = h ÷ tan 30° = 22.2 ÷ 0.577 ≈ 38.5 m"],
    hints: [
      "Sanity: 30° depression from a 22.2 m roof — is Point 2 nearer than 22 m or farther?",
      "Write the ratio at the ground angle: tan 30° = opposite (22.2) ÷ adjacent (d).",
      "d = 22.2 ÷ tan 30°, carrying the unrounded h (22.21) if your calculator holds it — about 38.5 m either way.",
    ],
    wrongFeedback: "The shared height h ≈ 22.2 m becomes the opposite side at Point 2: tan 30° = h/d, so d = 22.2 ÷ tan 30° ≈ 38.5 m. Multiplying shrinks the distance - a shallow 30° sighting should make it LONGER than the height.",
    visual: {
      kind: "triangle",
      legs: [20, 22.2],
      rightAngleAt: 1,
      sideLabels: ["20 m", "22.2 m", null],
      angleLabels: ["48°", null, null],
      caption:
        "Amara's first triangle, with her own (correct) numbers: 20 m out, elevation 48°, roof height 22.2 m. That height is the shared side for the roof-to-Point-2 triangle (not drawn), where the 30° is an angle of DEPRESSION at the roof. Amara multiplied 22.2 × tan 30° — but from the equal angle at Point 2, the 22.2 m is the OPPOSITE side, so the distance she wants is in the denominator.",
    },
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
    wrongFeedback: "The tower is the shared side and the anchors are on opposite sides, so add two divided distances: 40 ÷ tan 58° ≈ 25.0 m (the steeper wire lands closer) plus 40 ÷ tan 43° ≈ 42.9 m gives 67.9 m.",
    visual: {
      kind: "triangle",
      legs: [25, 40],
      rightAngleAt: 1,
      sideLabels: ["?", "40 m", null],
      angleLabels: ["58°", null, null],
      caption:
        "The first wire's triangle: tower 40 m (the shared side), wire at 58°, its anchor distance the first ?. The second wire (not drawn) shares the 40 m tower at 43° on the other side. The anchors' separation is the sum of the two ground distances — each found with the height as the opposite side.",
    },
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
    wrongFeedback: "(a) Height above eye = 26 x tan 47° ≈ 27.9 m; add her eye height: 27.9 + 1.6 = 29.5 m - the eye height is part (a)'s classic dropped mark. (b) The depression angle equals the elevation angle: 47°.",
    visual: {
      kind: "triangle",
      legs: [26, 27.9],
      rightAngleAt: 1,
      sideLabels: ["26 m", "?", null],
      angleLabels: ["47°", null, null],
      caption:
        "Part (a): the clinometer triangle starts at the student's EYES — 26 m out, elevation 47°, and the ? is the height above eye level. The tree's total height adds her 1.6 m of eye height underneath the triangle. Part (b): the teammate's angle of depression from the treetop equals this 47° — parallel horizontals, one sight line.",
    },
  },
];
