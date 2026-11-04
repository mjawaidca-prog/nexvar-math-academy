// Lesson T3U07 L3 - transcribed from curriculum/content/T3U07-trigonometry.md
import type { PracticeItem } from "../u04";

export const T3U07L3_GOAL =
  "I can work the ratios backwards - compute a ratio from two known sides and read off the angle it belongs to - and I can solve complete job-site problems (angles of elevation and depression, heights by indirect measurement), judging whether the answer is reasonable.";

export const T3U07L3_VOCAB = [
  { term: "Angle of elevation", def: "the angle between the horizontal and the line of sight when looking UP at an object." },
  { term: "Angle of depression", def: "the angle between the horizontal and the line of sight when looking DOWN at an object; it equals the angle of elevation from the object looking up (alternate interior angles)." },
  { term: "Line of sight", def: "the straight line from the observer's eye to the object; it is the hypotenuse of the working triangle." },
  { term: "Inverse operation (for angles)", def: "undoing a ratio to recover the angle: given sin = 0.8, the inverse step (the calculator's inverse sine key) returns the angle, about 53°." },
];

export const T3U07L3_TEACHING = {
  workedExample:
    "In a right triangle, the side opposite angle θ is 8 m and the hypotenuse is 10 m. Find θ. (Given: the angle whose sine is 0.8 is about 53°.) Step 1 (choose): opposite + hypotenuse = SINE. Step 2 (compute the ratio from the sides): sin θ = 8/10 = 0.8. Step 3 (invert): θ is the angle whose sine is 0.8, so θ is about 53°. Say it plainly: finding an angle is two moves - divide the sides to get the ratio, then run the ratio backwards (the calculator's inverse key) to get the angle. The ratio you compute must be < 1 for sine and cosine; if it isn't, the fraction is upside down. Landmark values worth knowing cold: sin 30° = 0.5; cos 60° = 0.5; tan 45° = 1 (opposite = adjacent).",
  selfExplanation: {
    prompt: "You know the opposite and adjacent sides and want the angle. Your first move is...",
    choices: [
      "Compute tan = opp/adj, then invert with the inverse tangent key",
      "Add the sides and halve the result",
    ],
    answer: "Compute tan = opp/adj, then invert with the inverse tangent key",
  },
  paired: "Adjacent 6 m, hypotenuse 12 m. Find the angle. (The angle whose cosine is 0.5 is 60°.) -> cos = 6/12 = 0.5, so the angle is 60°",
  faded:
    "\"Opposite 3 m, hypotenuse 6 m: sin = 3/6 = ___, so the angle = ___°.\" -> 0.5; 30°",
};

export const T3U07L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "In a right triangle, the side opposite angle θ is 8 m and the hypotenuse is 10 m. Given that the angle whose sine is 0.8 is about 53°, find θ.",
    answer: "About 53°", accept: ["53°", "53", "θ ≈ 53°"],
    hints: [
      "Which ratio pairs opposite with hypotenuse?",
      "Compute the ratio from the sides first.",
      "sin = 0.8, so the angle is about 53°.",
    ],
  },
  {
    n: 2, type: "short",
    question: "In a right triangle, the side adjacent to angle θ is 6 m and the hypotenuse is 12 m. Given that the angle whose cosine is 0.5 is exactly 60°, find θ.",
    answer: "60°", accept: ["60", "θ = 60°"],
    hints: [
      "Adjacent + hypotenuse - which ratio?",
      "Divide the sides.",
      "cos = 0.5, so the angle is 60°.",
    ],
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
  },
  {
    n: 7, type: "short",
    question: "A spotter stands on a 20 m platform and sights a marker on the ground 15 m from the base of the platform. The angle of depression from the spotter to the marker satisfies tan = 15/20 (the horizontal leg is opposite this angle, the platform height adjacent). Given tan 37° ≈ 0.754, find the angle of depression.",
    answer: "About 37°", accept: ["37°", "37", "θ ≈ 37°"],
    hints: [
      "Draw it in words: at the top, the angle opens between the horizontal and the line of sight down. Which leg faces it?",
      "The horizontal distance (15) is opposite; the height (20) is adjacent. Compute the ratio.",
      "15/20 = 0.75, so the angle is about 37°.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A student finds an angle: opposite side 3 m, hypotenuse 6 m. The student writes: \"sin = 6/3 = 2, so I need the angle whose sine is 2.\" Find the error and the correct angle (the angle whose sine is 0.5 is 30°).",
    answer: "30°", accept: ["The ratio is upside down - sine is opposite/hypotenuse, not hypotenuse/opposite. A sine of 2 is impossible (a leg over the hypotenuse is always ≤ 1), which is the giveaway. Correct: sin = 3/6 = 0.5, so the angle is 30°.", "The ratio was flipped; correct angle 30°"],
    hints: [
      "Before any inversion: what values can a sine possibly take?",
      "Which side belongs in the numerator of sine?",
      "3/6 = 0.5, so the angle is 30°.",
    ],
    wrongFeedback:
      "Sine and cosine live between 0 and 1 - a leg over the hypotenuse. If your ratio came out above 1, you divided the wrong way. Flip it and try again; the size of the number is your built-in alarm.",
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
  },
];
