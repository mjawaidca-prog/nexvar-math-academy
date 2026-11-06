// Lesson T3U07 L3 - transcribed from curriculum/content/T3U07-trigonometry.md
import type { PracticeItem } from "../u04";
import type { T3U07LessonData } from "./index";

export const T3U07L3_GOAL =
  "I can work the ratios backwards - compute a ratio from two known sides and read off the angle it belongs to - and I can solve complete job-site problems (angles of elevation and depression, heights by indirect measurement), judging whether the answer is reasonable.";

export const T3U07L3_VOCAB = [
  { term: "Angle of elevation", def: "the angle between the horizontal and the line of sight when looking UP at an object." },
  { term: "Angle of depression", def: "the angle between the horizontal and the line of sight when looking DOWN at an object; it equals the angle of elevation from the object looking up (alternate interior angles)." },
  { term: "Line of sight", def: "the straight line from the observer's eye to the object; it is the hypotenuse of the working triangle." },
  { term: "Inverse operation (for angles)", def: "undoing a ratio to recover the angle: given sin = 0.8, the inverse step (the calculator's inverse sine key) returns the angle, about 53°." },
];

export const T3U07L3_TEACHING: T3U07LessonData["teaching"] = {
  workedExample:
    "In a right triangle, the side opposite angle θ is 8 m and the hypotenuse is 10 m. Find θ. (Given: the angle whose sine is 0.8 is about 53°.) Step 1 (choose): opposite + hypotenuse = SINE. Step 2 (compute the ratio from the sides): sin θ = 8/10 = 0.8. Step 3 (invert): θ is the angle whose sine is 0.8, so θ is about 53°. Say it plainly: finding an angle is two moves - divide the sides to get the ratio, then run the ratio backwards (the calculator's inverse key) to get the angle. The ratio you compute must be < 1 for sine and cosine; if it isn't, the fraction is upside down. Landmark values worth knowing cold: sin 30° = 0.5; cos 60° = 0.5; tan 45° = 1 (opposite = adjacent).",
  selfExplanation: {
    prompt: "You know the opposite and adjacent sides and want the angle. Your first move is...",
    choices: [
      "Compute tan = opp/adj, then invert with the inverse tangent key",
      "Add the sides and halve the result",
      "Divide the hypotenuse by the adjacent side",
    ],
    answer: "Compute tan = opp/adj, then invert with the inverse tangent key",
  },
  paired: "Adjacent 6 m, hypotenuse 12 m. Find the angle. (The angle whose cosine is 0.5 is 60°.) -> cos = 6/12 = 0.5, so the angle is 60°",
  faded:
    "\"Opposite 3 m, hypotenuse 6 m: sin = 3/6 = ___, so the angle = ___°.\" -> 0.5; 30°",
  visuals: {
    workedExample: {
      kind: "triangle", legs: [6, 8],
      sideLabels: ["adjacent", "hypotenuse = 10 m", "opposite = 8 m"],
      angleLabels: [null, "?", null],
      caption:
        "A right triangle with opposite side 8 metres and hypotenuse 10 metres. The angle at the ground is marked with a question mark in the picture; the worked example computes the sine ratio from the two sides, 8 over 10, which is 0.8, and then runs it backwards to find that the angle is about 53 degrees.",
    },
    paired: {
      kind: "triangle", legs: [6, 10.39],
      sideLabels: ["adjacent = 6 m", "hypotenuse = 12 m", "opposite"],
      angleLabels: [null, "?", null],
      caption:
        "A right triangle with adjacent side 6 metres and hypotenuse 12 metres; the angle at the ground is marked with a question mark in the picture. The paired example divides the sides to get a cosine of 0.5, and the angle whose cosine is 0.5 is 60 degrees. The opposite side is labelled by its role only; it is never needed.",
    },
  },
};

export const T3U07L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "In a right triangle, the side opposite angle θ is 9 m and the hypotenuse is 15 m. Given that the angle whose sine is 0.6 is about 37°, find θ.",
    answer: "About 37°", accept: ["37°", "37", "θ ≈ 37°"],
    hints: ["Which ratio pairs opposite with hypotenuse?", "Compute the ratio from the sides first.", "sin = 9/15 = 0.6, so the angle is about 37°."],
    wrongFeedback:
      "Sine pairs opposite with hypotenuse: sin = 9/15 = 0.6, and the angle whose sine is 0.6 is about 37°. Compute the ratio first, then use the given lookup.",
    visual: {
      kind: "triangle", legs: [12, 9],
      sideLabels: ["adjacent", "hypotenuse = 15 m", "opposite = 9 m"],
      angleLabels: [null, "?", null],
      caption:
        "A right triangle with opposite side 9 metres and hypotenuse 15 metres, and the angle at the ground marked with a question mark. Divide the two labelled sides to get the sine ratio first — the angle is the one whose sine equals that ratio, and the question tells you which angle has a sine of 0.6.",
    },
  },
  {
    n: 2, type: "short",
    question: "In a right triangle, the side adjacent to angle θ is 8 m and the hypotenuse is 10 m. Given that the angle whose cosine is 0.8 is about 37°, find θ.",
    answer: "About 37°", accept: ["37°", "37", "θ ≈ 37°"],
    hints: ["Adjacent + hypotenuse - which ratio?", "Divide the sides.", "cos = 8/10 = 0.8, so the angle is about 37°."],
    wrongFeedback:
      "Cosine pairs adjacent with hypotenuse: cos = 8/10 = 0.8, and the angle whose cosine is 0.8 is about 37°.",
    visual: {
      kind: "triangle", legs: [8, 6],
      sideLabels: ["adjacent = 8 m", "hypotenuse = 10 m", "opposite"],
      angleLabels: [null, "?", null],
      caption:
        "A right triangle with adjacent side 8 metres and hypotenuse 10 metres, and the angle at the ground marked with a question mark. Adjacent over hypotenuse is the cosine ratio — divide the sides, then use the angle the question gives you for that cosine value.",
    },
  },
  {
    n: 3, type: "mc",
    question: "A ramp rises 1 m over a horizontal run of 4 m. Given tan 14° ≈ 0.249 and tan 76° ≈ 4.01, the ramp's angle with the ground is about:",
    choices: ["14°", "45°", "76°", "4°"], answer: "14°",
    hints: [
      "Rise over run is which ratio?",
      "Compute it: 1 / 4 = 0.25. Match it to the given values.",
      "0.25 ≈ tan 14° (76° belongs to the flipped ratio 4/1).",
    ],
    wrongFeedback:
      "Tangent = rise/run = 1/4 = 0.25, matching tan 14° ≈ 0.249. The value 4.01 belongs to the flipped ratio 4/1 - that is the distractor's angle, 76°.",
    visual: {
      kind: "triangle", legs: [4, 1],
      sideLabels: ["adjacent = 4 m", "hypotenuse", "opposite = 1 m"],
      angleLabels: [null, "?", null],
      caption:
        "The ramp as a right triangle: it rises 1 metre, the opposite side, over a horizontal run of 4 metres, the adjacent side. The ramp's angle with the ground is marked with a question mark. Rise over run is the tangent ratio — compute it and match it against the two tangent values the question gives you.",
    },
  },
  {
    n: 4, type: "short",
    question: "From a point 40 m from a building, the angle of elevation to the top is θ, and the top is 30 m above the observer's eye level. Given tan 37° ≈ 0.754, find θ (to the nearest degree the data supports).",
    answer: "About 37°", accept: ["37°", "37", "θ ≈ 37°"],
    hints: [
      "Height is opposite, distance is adjacent - ratio?",
      "Compute 30/40 before reaching for an angle.",
      "tan = 0.75, so the angle is about 37°.",
    ],
    wrongFeedback:
      "Tangent = opposite/adjacent = 30/40 = 0.75, and tan 37° ≈ 0.754, so the elevation angle is about 37°. The 30 m is already measured above eye level, so nothing is added back.",
    visual: {
      kind: "triangle", legs: [40, 30],
      sideLabels: ["adjacent = 40 m", "hypotenuse", "opposite = 30 m"],
      angleLabels: [null, "?", null],
      caption:
        "The sighting triangle for the building: the observer stands 40 metres away, the adjacent side, and the top of the building is 30 metres above eye level, the opposite side. The angle of elevation at the observer's position is marked with a question mark. Height over distance is the tangent ratio; compute it before choosing an angle.",
    },
  },
  {
    n: 5, type: "short",
    question: "A cable makes a 40° angle with the ground and is attached to a pole 12 m above the ground (the cable's top end). sin 40° ≈ 0.643. How long is the cable? (A1)",
    answer: "About 18.7 m", accept: ["18.7 m", "18.66 m", "≈ 18.7 m"],
    hints: [
      "The cable is which side of the triangle?",
      "It sits in the denominator of sin = opp/hyp - multiply or divide to isolate it?",
      "12 / 0.643 = about 18.7 m.",
    ],
    wrongFeedback:
      "The cable is the hypotenuse, sitting in the denominator of sine, so divide: 12 / 0.643 = 18.66, about 18.7 m. The cable must be longer than the 12 m height it reaches.",
    visual: {
      kind: "triangle", legs: [14.3, 12],
      sideLabels: ["adjacent", "hypotenuse = ?", "opposite = 12 m"],
      angleLabels: [null, "40°", null],
      caption:
        "The cable, pole and ground as a right triangle. The cable makes a 40 degree angle with the ground and its top end is attached 12 metres up the pole — that height is the opposite side. The cable itself, the hypotenuse, is marked with a question mark: in the sine ratio it sits in the denominator, so isolating it means dividing.",
    },
  },
  {
    n: 6, type: "mc",
    question: "You know the opposite and adjacent sides of a right triangle and want the angle. Which ratio do you compute first?",
    choices: ["Sine", "Cosine", "Tangent", "The Pythagorean theorem"], answer: "Tangent",
    hints: [
      "Match the known pair to a ratio's two sides.",
      "Opposite + adjacent is tangent's pair.",
      "Tangent (the Pythagorean theorem finds a side, never an angle).",
    ],
    wrongFeedback:
      "Opposite and adjacent are exactly the two sides tangent pairs. Sine and cosine both need the hypotenuse, which is not in play here.",
  },
  {
    n: 7, type: "short",
    question: "A spotter stands on a 20 m platform and sights a marker on the ground 15 m from the base of the platform. For the angle of depression from the spotter, the platform height (20 m) is the opposite side and the horizontal distance (15 m) is the adjacent side. Given tan 53° ≈ 1.327, find the angle of depression.",
    answer: "About 53°", accept: ["53°", "53", "θ ≈ 53°"],
    hints: [
      "The angle of depression opens between the HORIZONTAL and the line of sight. It also equals the angle of elevation from the marker looking up.",
      "Opposite the angle is the vertical drop - the platform height, 20. Adjacent is the horizontal distance, 15. Compute the ratio first.",
      "tan = 20/15 = 1.33..., which matches tan 53°, so the angle is about 53°.",
    ],
    wrongFeedback:
      "The angle of depression is measured from the horizontal, so the opposite side is the vertical drop (20 m) and the adjacent side is the horizontal distance (15 m): tan = 20/15 = 1.33..., matching tan 53° ≈ 1.327. Swapping the legs measures the angle from the vertical instead.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "A student finds an angle: opposite side 6 m, hypotenuse 10 m. The student writes: \"sin = 10/6, about 1.67, so I need the angle whose sine is 1.67.\" Find the error and the correct angle (the angle whose sine is 0.6 is about 37°).",
    answer: "About 37°", accept: ["The ratio is upside down - sine is opposite/hypotenuse, not hypotenuse/opposite. A sine above 1 is impossible (a leg over the hypotenuse is always ≤ 1), which is the giveaway. Correct: sin = 6/10 = 0.6, so the angle is about 37°.", "The ratio was flipped; correct angle about 37°"],
    hints: ["Before any inversion: what values can a sine possibly take?", "Which side belongs in the numerator of sine?", "6/10 = 0.6, so the angle is about 37°."],
    wrongFeedback:
      "Sine and cosine live between 0 and 1 - a leg over the hypotenuse. If your ratio came out above 1, you divided the wrong way. Flip it and try again; the size of the number is your built-in alarm.",
    visual: {
      kind: "triangle", legs: [8, 6],
      sideLabels: ["adjacent", "hypotenuse = 10 m", "opposite = 6 m"],
      angleLabels: [null, "?", null],
      caption:
        "The student's triangle drawn correctly: opposite side 6 metres, hypotenuse 10 metres, and the angle at the ground marked with a question mark. The student's own fraction, 10 over 6, is not drawn — check it against these labels: in a sine ratio the opposite side belongs in the numerator, and a leg over the hypotenuse can never exceed 1.",
    },
  },
  {
    n: 9, type: "short",
    question: "A student uses trig on a right triangle with legs 9 m and 12 m and reports the hypotenuse as 10.5 m. Without computing the true value, explain why 10.5 m cannot be correct - then state the true value.",
    answer: "15 m", accept: ["The hypotenuse is the longest side of a right triangle, so it must exceed the longest leg (12 m); 10.5 < 12 is impossible on sight. True value: sqrt(81 + 144) = sqrt(225) = 15 m.", "Impossible - 10.5 is less than the 12 m leg; true hypotenuse 15 m"],
    hints: [
      "Compare the claimed hypotenuse with the legs you already know.",
      "\"Longest side\" is a property, not a calculation.",
      "10.5 < 12, so reject it; the actual hypotenuse is sqrt(9^2 + 12^2) = 15 m.",
    ],
    wrongFeedback:
      "A hypotenuse must be the LONGEST side: 10.5 m is shorter than the 12 m leg, so the report fails before any calculation. The true hypotenuse is √(9² + 12²) = √225 = 15 m.",
    visual: {
      kind: "triangle", legs: [9, 12], sideLabels: ["9 m", "?", "12 m"],
      caption:
        "The student's triangle with its two legs labelled, 9 metres along the base and 12 metres upright, and the hypotenuse marked with a question mark. The student's reported value for the hypotenuse is not printed — compare any claimed hypotenuse against the longer of the two legs before you compute anything.",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "You stand 18 m from a tree. The angle of elevation to the top is 32°, with tan 32° ≈ 0.625. Your eye level is 1.6 m. (a) How high is the top of the tree above your eye level? (b) How tall is the tree?",
    answer: "(a) 11.25 m (b) About 12.9 m",
    accept: ["(a) 11.25 m (18 x 0.625). (b) 12.85 m, about 12.9 m (11.25 + 1.6)", "(a) 11.25 m (b) 12.85 m"],
    hints: [
      "Part (a): distance is adjacent, above-eye height is opposite - tangent, unknown in the numerator.",
      "Part (b): what part of the tree was never inside the working triangle?",
      "(a) 11.25 m. (b) Add the 1.6 m eye level: 12.85, about 12.9 m.",
    ],
    wrongFeedback:
      "(a) Height above eye level = 18 x tan 32° = 18 x 0.625 = 11.25 m. (b) Add your eye level back: 11.25 + 1.6 = 12.85 ≈ 12.9 m. The tangent triangle starts at your eyes, not at the ground.",
    visual: {
      kind: "triangle", legs: [18, 11.25],
      sideLabels: ["adjacent = 18 m", "hypotenuse", "opposite = ?"],
      angleLabels: [null, "32°", null],
      caption:
        "The tree sighting triangle: you stand 18 metres from the tree, the adjacent side, and the angle of elevation to the top is 32 degrees. The side opposite the angle — the height of the treetop above your eye level — is marked with a question mark. Your 1.6 metres of eye level is not part of this triangle; it is added only in part (b), after the triangle's height is found.",
    },
  },
];
